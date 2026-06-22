"""
FLUX.1-schnell Generator — PhreeDee bundled process extension
High-quality text-to-image using FLUX.1-schnell (Apache 2.0).
Requires ~8-12 GB VRAM.

Protocol: reads single JSON line from stdin, writes JSON lines to stdout.
"""
import sys, json, gc, os, subprocess
from pathlib import Path


def log(msg):
    print(json.dumps({"type": "log", "message": str(msg)}))
    sys.stdout.flush()

def progress(pct, label):
    print(json.dumps({"type": "progress", "percent": pct, "label": label}))
    sys.stdout.flush()

def fail(msg):
    print(json.dumps({"type": "error", "message": str(msg)}))
    sys.stdout.flush()
    sys.exit(1)


def main():
    line = sys.stdin.readline()
    if not line:
        return fail("No input received")

    try:
        msg = json.loads(line.strip())
    except json.JSONDecodeError as e:
        return fail(f"Invalid JSON: {e}")

    inp = msg.get("input", {})
    params = msg.get("params", {})
    workspace_dir = msg.get("workspaceDir", os.getcwd())
    node_id = msg.get("nodeId", "output")

    prompt = inp.get("text", params.get("prompt", ""))
    if not prompt:
        return fail("No prompt provided")

    try:
        import torch
    except ImportError:
        return fail("PyTorch not found. Run setup first.")

    num_steps = int(params.get("num_inference_steps", 4))
    guidance = float(params.get("guidance_scale", 0.0))
    width = (int(params.get("width", 1024)) // 16) * 16
    height = (int(params.get("height", 1024)) // 16) * 16
    seed = int(params.get("seed", -1))

    progress(10, "Loading FLUX.1-schnell...")

    try:
        from diffusers import FluxPipeline

        model_id = "black-forest-labs/FLUX.1-schnell"

        pipe = FluxPipeline.from_pretrained(
            model_id,
            torch_dtype=torch.bfloat16 if torch.cuda.is_bf16_supported() else torch.float16,
        )
        pipe.enable_model_cpu_offload()
        log("CPU offloading enabled for lower VRAM")

    except Exception as e:
        return fail(f"Failed to load FLUX: {e}")

    progress(50, "Generating...")

    try:
        gen = None
        if seed >= 0:
            gen = torch.Generator(device="cpu").manual_seed(seed)

        result = pipe(
            prompt=prompt,
            num_inference_steps=num_steps,
            guidance_scale=guidance,
            width=width,
            height=height,
            generator=gen,
        )

        image = result.images[0]

        output_dir = Path(workspace_dir) / "outputs"
        output_dir.mkdir(parents=True, exist_ok=True)
        output_path = output_dir / f"flux_{node_id}.png"
        image.save(str(output_path))

        del pipe
        if torch.cuda.is_available():
            torch.cuda.empty_cache()
        gc.collect()

        progress(100, "Done")
        print(json.dumps({"type": "done", "result": {"filePath": str(output_path)}}))
        sys.stdout.flush()

    except torch.cuda.OutOfMemoryError:
        return fail("CUDA OOM! FLUX needs ~8-12 GB VRAM. Try smaller dimensions or fewer steps.")
    except Exception as e:
        return fail(f"Generation failed: {e}")


if __name__ == "__main__":
    main()
