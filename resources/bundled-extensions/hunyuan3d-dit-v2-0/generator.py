"""
Hunyuan3D 2.0 Full Generator — PhreeDee bundled extension
Full 1.1B param shape model. Requires ~10 GB VRAM.
"""
import os, base64, tempfile, json, sys
from pathlib import Path

class Hunyuan3DFullGenerator:
    """Image-to-3D mesh generator using Hunyuan3D 2.0 full model."""

    def __init__(self, workspace_dir: str):
        self.workspace_dir = Path(workspace_dir)
        self.device = "cuda"
        self.pipe = None

    def load(self):
        import torch
        from huggingface_hub import snapshot_download

        model_path = self.workspace_dir / "models" / "hunyuan3d-dit-v2-0"
        model_path.mkdir(parents=True, exist_ok=True)

        if not (model_path / "hunyuan3d-dit-v2-0").exists():
            snapshot_download(
                repo_id="tencent/Hunyuan3D-2",
                local_dir=str(model_path),
                allow_patterns=["hunyuan3d-dit-v2-0/**"],
                ignore_patterns=["hunyuan3d-dit-v2-0-turbo/**", "hunyuan3d-dit-v2-0-fast/**",
                                 "hunyuan3d-paint-v2-0/**", "hunyuan3d-delight-v2-0/**"],
            )

        from hy3dgen.shapegen import Hunyuan3DDiTFlowMatchingPipeline
        self.pipe = Hunyuan3DDiTFlowMatchingPipeline.from_pretrained(
            str(model_path / "hunyuan3d-dit-v2-0"),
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

        num_steps = params.get("num_inference_steps", 30)
        octree = params.get("octree_resolution", 512)
        guidance = params.get("guidance_scale", 5.5)
        seed = params.get("seed", -1)

        if seed >= 0:
            torch.manual_seed(seed)

        mesh = self.pipe(
            image=image,
            num_inference_steps=num_steps,
            octree_resolution=octree,
            guidance_scale=guidance,
        )[0]

        output_path = self.workspace_dir / "outputs" / f"mesh_full_{params.get('id', 'output')}.obj"
        output_path.parent.mkdir(parents=True, exist_ok=True)
        mesh.export(str(output_path))

        return {"output_path": str(output_path)}


if __name__ == "__main__":
    import sys, json
    workspace = os.environ.get("WORKSPACE_DIR", tempfile.mkdtemp())
    gen = Hunyuan3DFullGenerator(workspace)

    for line in sys.stdin:
        msg = json.loads(line)
        action = msg.get("action", "")
        if action == "load":
            print(json.dumps({"type": "loaded", **gen.load()}))
        elif action == "generate":
            print(json.dumps({"type": "done", **gen.generate(msg.get("image_b64", ""), msg.get("params", {}))}))
        elif action == "unload":
            print(json.dumps({"type": "unloaded", **gen.unload()}))
        elif action == "ready":
            print(json.dumps({"type": "ready", "params_schema": []}))
        sys.stdout.flush()
