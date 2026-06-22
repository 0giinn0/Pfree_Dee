"""
Hunyuan Texture Paint Generator — PhreeDee bundled process extension
Applies AI-generated PBR textures to any 3D mesh via Hunyuan3D-Paint (MIT).

Protocol: reads single JSON line from stdin, writes JSON lines to stdout.
  Input:  { input: { filePath?: string, text?: string }, params, nodeId, workspaceDir, tempDir }
  Output: {"type":"progress",...} / {"type":"log",...} / {"type":"done","result":{"filePath":"..."}} / {"type":"error",...}
"""
import sys, json, gc, os, subprocess, importlib
from pathlib import Path


def log(msg):
    print(json.dumps({"type": "log", "message": str(msg)}))
    sys.stdout.flush()

def progress(pct, label):
    print(json.dumps({"type": "progress", "percent": pct, "label": label}))
    sys.stdout.flush()

def done(result):
    print(json.dumps({"type": "done", "result": result}))
    sys.stdout.flush()

def fail(msg):
    print(json.dumps({"type": "error", "message": str(msg)}))
    sys.stdout.flush()
    sys.exit(1)


def install_hy3dgen():
    """Install hy3dgen package (compiles C++ extensions automatically)."""
    log("Installing hy3dgen (this compiles C++ extensions and may take a minute)...")
    result = subprocess.run(
        [sys.executable, "-m", "pip", "install", "hy3dgen"],
        capture_output=True, text=True, timeout=300,
    )
    if result.returncode != 0:
        fail(
            f"hy3dgen installation failed.\n{result.stderr}\n\n"
            "This usually means a C++ compiler is missing. "
            "Install Visual Studio Build Tools with 'Desktop development with C++' workload:\n"
            "https://visualstudio.microsoft.com/visual-cpp-build-tools/"
        )
    log("hy3dgen installed successfully")


def ensure_hy3dgen():
    try:
        import hy3dgen
        return hy3dgen
    except ImportError:
        install_hy3dgen()
        import hy3dgen
        return hy3dgen


def resolve_model_path(resources_path, subfolder, workspace_dir):
    """Resolve model path: bundled resources first, then HF cache."""
    bundled = os.path.join(resources_path, "bundled-models", subfolder)
    if os.path.isfile(os.path.join(bundled, "model_index.json")):
        log(f"Using bundled model: {bundled}")
        return bundled

    cached = os.path.join(workspace_dir, "models", "hunyuan3d-paint", subfolder)
    if os.path.isfile(os.path.join(cached, "model_index.json")):
        log(f"Using cached model: {cached}")
        return cached

    return None


def main():
    # ── Read input ─────────────────────────────────────────────────────────
    line = sys.stdin.readline()
    if not line:
        return fail("No input received")

    try:
        msg = json.loads(line.strip())
    except json.JSONDecodeError as e:
        return fail(f"Invalid JSON input: {e}")

    inp = msg.get("input", {})
    params = msg.get("params", {})
    workspace_dir = msg.get("workspaceDir", os.getcwd())
    node_id = msg.get("nodeId", "output")
    resources_path = msg.get("resourcesPath", "")

    mesh_path = inp.get("filePath", "")
    prompt = params.get("prompt", "")
    image_path = params.get("image_path", "")
    turbo = params.get("turbo", "on") == "on"
    num_steps = int(params.get("num_inference_steps", 20))
    tex_res = int(params.get("texture_resolution", 512))
    max_views = int(params.get("max_num_views", 4))
    guidance = float(params.get("guidance_scale", 7.5))
    seed = int(params.get("seed", -1))

    if not mesh_path or not os.path.isfile(mesh_path):
        return fail(f"Mesh file not found: {mesh_path}")

    if not prompt and not image_path:
        return fail("Either a texture prompt or reference image path is required")

    # ── Install / import hy3dgen ─────────────────────────────────────────
    progress(5, "Setting up environment...")
    hy3dgen = ensure_hy3dgen()

    # ── Load mesh ────────────────────────────────────────────────────────
    progress(10, "Loading mesh...")
    try:
        import trimesh
    except ImportError:
        log("Installing trimesh...")
        subprocess.run([sys.executable, "-m", "pip", "install", "trimesh"],
                       capture_output=True, timeout=60)
        import trimesh

    input_mesh = trimesh.load(mesh_path)
    log(f"Loaded mesh: {len(input_mesh.vertices)} verts, {len(input_mesh.faces)} faces")

    # ── Load reference image (optional) ──────────────────────────────────
    ref_image = None
    if image_path and os.path.isfile(image_path):
        from PIL import Image
        ref_image = Image.open(image_path).convert("RGB")
        log(f"Loaded reference image: {image_path}")

    # ── Load paint model ─────────────────────────────────────────────────
    progress(25, "Loading Hunyuan3D-Paint model...")

    import torch
    from hy3dgen.texgen import Hunyuan3DPaintPipeline

    subfolder = "hunyuan3d-paint-v2-0-turbo" if turbo else "hunyuan3d-paint-v2-0"

    # Check bundled models first, then HF download
    local_model_path = resolve_model_path(resources_path, subfolder, workspace_dir)

    try:
        if local_model_path:
            pipeline = Hunyuan3DPaintPipeline.from_pretrained(
                local_model_path,
                torch_dtype=torch.float16,
            )
        else:
            model_cache = os.path.join(workspace_dir, "models", "hunyuan3d-paint")
            os.makedirs(model_cache, exist_ok=True)
            log("Downloading Hunyuan3D-Paint from HuggingFace (~2 GB)...")
            pipeline = Hunyuan3DPaintPipeline.from_pretrained(
                "tencent/Hunyuan3D-2",
                subfolder=subfolder,
                cache_dir=model_cache,
                torch_dtype=torch.float16,
            )
    except Exception as e:
        return fail(f"Failed to load paint model: {e}")

    # Enable CPU offloading for lower VRAM
    pipeline.enable_sequential_cpu_offload()
    log("CPU offloading enabled for low VRAM")

    # ── Generate texture ─────────────────────────────────────────────────
    progress(50, "Generating texture (this takes a minute)...")

    try:
        kwargs = dict(
            mesh=input_mesh,
            num_inference_steps=num_steps,
            guidance_scale=guidance,
            texture_resolution=tex_res,
            max_num_views=max_views,
        )

        if ref_image is not None:
            kwargs["image"] = ref_image
        else:
            kwargs["prompt"] = prompt

        if seed >= 0:
            kwargs["seed"] = seed

        textured_mesh = pipeline(**kwargs)

        if isinstance(textured_mesh, (list, tuple)):
            textured_mesh = textured_mesh[0]

    except torch.cuda.OutOfMemoryError:
        return fail(
            "CUDA out of memory! This model needs ~6-8 GB VRAM.\n"
            "Try: lower texture resolution to 512, fewer views (2-3), turbo mode, fewer steps."
        )
    except Exception as e:
        return fail(f"Texture generation failed: {e}")

    # ── Export ───────────────────────────────────────────────────────────
    progress(90, "Exporting textured mesh...")

    output_dir = Path(workspace_dir) / "outputs"
    output_dir.mkdir(parents=True, exist_ok=True)
    output_path = output_dir / f"textured_{node_id}.glb"

    textured_mesh.export(str(output_path))
    log(f"Exported textured mesh: {output_path}")

    # ── Cleanup ──────────────────────────────────────────────────────────
    del pipeline, textured_mesh, input_mesh
    if torch.cuda.is_available():
        torch.cuda.empty_cache()
    gc.collect()

    progress(100, "Done")
    done({"filePath": str(output_path)})


if __name__ == "__main__":
    main()
