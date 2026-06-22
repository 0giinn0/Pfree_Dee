"""
Hunyuan3D 2 Mini Fast Generator — PhreeDee bundled extension
Distilled fast variant: same quality at 5-10 steps. Requires ~4-6 GB VRAM.
"""
import os, base64, tempfile, json, sys
from pathlib import Path

class Hunyuan3DMiniFastGenerator:
    """Image-to-3D mesh generator using Hunyuan3D 2 Mini Fast."""

    def __init__(self, workspace_dir: str):
        self.workspace_dir = Path(workspace_dir)
        self.device = "cuda"
        self.pipe = None

    def load(self):
        import torch
        from huggingface_hub import snapshot_download

        model_path = self.workspace_dir / "models" / "hunyuan3d-mini-fast"
        model_path.mkdir(parents=True, exist_ok=True)

        if not (model_path / "hunyuan3d-dit-v2-mini-fast").exists():
            snapshot_download(
                repo_id="tencent/Hunyuan3D-2mini",
                local_dir=str(model_path),
                allow_patterns=["hunyuan3d-dit-v2-mini-fast/**"],
            )

        from hy3dgen.shapegen import Hunyuan3DDiTFlowMatchingPipeline
        self.pipe = Hunyuan3DDiTFlowMatchingPipeline.from_pretrained(
            str(model_path / "hunyuan3d-dit-v2-mini-fast"),
            torch_dtype=torch.float16,
        )
        self.pipe = self.pipe.to(self.device)
        return {"status": "loaded"}

    def unload(self):
        import torch, gc
        self.pipe = None
        if torch.cuda.is_available():
            torch.cuda.empty_cache()
        gc.collect()
        return {"status": "unloaded"}

    def generate(self, image_b64: str, params: dict = None):
        import torch
        from PIL import Image
        import io

        if params is None:
            params = {}

        image_data = base64.b64decode(image_b64)
        image = Image.open(io.BytesIO(image_data)).convert("RGB")

        num_inference_steps = params.get("num_inference_steps", 10)
        octree_resolution = params.get("octree_resolution", 380)
        guidance_scale = params.get("guidance_scale", 5.5)
        seed = params.get("seed", -1)

        if seed >= 0:
            torch.manual_seed(seed)

        mesh = self.pipe(
            image=image,
            num_inference_steps=num_inference_steps,
            octree_resolution=octree_resolution,
            guidance_scale=guidance_scale,
        )[0]

        output_path = self.workspace_dir / "outputs" / f"mesh_{params.get('id', 'output')}.obj"
        output_path.parent.mkdir(parents=True, exist_ok=True)
        mesh.export(str(output_path))

        return {"output_path": str(output_path)}


if __name__ == "__main__":
    workspace = os.environ.get("WORKSPACE_DIR", tempfile.mkdtemp())
    gen = Hunyuan3DMiniFastGenerator(workspace)
    
    for line in sys.stdin:
        msg = json.loads(line)
        action = msg.get("action", "")
        
        if action == "load":
            result = gen.load()
            print(json.dumps({"type": "loaded", **result}))
            sys.stdout.flush()
        elif action == "generate":
            result = gen.generate(msg.get("image_b64", ""), msg.get("params", {}))
            print(json.dumps({"type": "done", **result}))
            sys.stdout.flush()
        elif action == "unload":
            result = gen.unload()
            print(json.dumps({"type": "unloaded", **result}))
            sys.stdout.flush()
        elif action == "ready":
            print(json.dumps({"type": "ready", "params_schema": []}))
            sys.stdout.flush()
