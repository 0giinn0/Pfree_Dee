import os, base64, tempfile, json, sys
from pathlib import Path

class Hunyuan3DFullTurboGenerator:
    def __init__(self, workspace_dir: str):
        self.workspace_dir = Path(workspace_dir)
        self.device = "cuda"
        self.pipe = None

    def load(self):
        import torch
        from huggingface_hub import snapshot_download

        model_path = self.workspace_dir / "models" / "hunyuan3d-dit-v2-0-turbo"
        model_path.mkdir(parents=True, exist_ok=True)

        if not (model_path / "hunyuan3d-dit-v2-0-turbo").exists():
            snapshot_download(
                repo_id="tencent/Hunyuan3D-2",
                local_dir=str(model_path),
                allow_patterns=["hunyuan3d-dit-v2-0-turbo/**"],
                ignore_patterns=["hunyuan3d-dit-v2-0/**", "hunyuan3d-dit-v2-0-fast/**",
                                 "hunyuan3d-paint-v2-0/**", "hunyuan3d-delight-v2-0/**"],
            )

        from hy3dgen.shapegen import Hunyuan3DDiTFlowMatchingPipeline
        self.pipe = Hunyuan3DDiTFlowMatchingPipeline.from_pretrained(
            str(model_path / "hunyuan3d-dit-v2-0-turbo"),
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

        if params is None: params = {}
        image_data = base64.b64decode(image_b64)
        image = Image.open(io.BytesIO(image_data)).convert("RGB")
        num_steps = params.get("num_inference_steps", 20)
        octree = params.get("octree_resolution", 256)
        guidance = params.get("guidance_scale", 5.5)
        seed = params.get("seed", -1)
        if seed >= 0: torch.manual_seed(seed)

        mesh = self.pipe(image=image, num_inference_steps=num_steps,
                         octree_resolution=octree, guidance_scale=guidance)[0]
        output_path = self.workspace_dir / "outputs" / f"mesh_turbo_{params.get('id', 'output')}.obj"
        output_path.parent.mkdir(parents=True, exist_ok=True)
        mesh.export(str(output_path))
        return {"output_path": str(output_path)}


if __name__ == "__main__":
    workspace = os.environ.get("WORKSPACE_DIR", tempfile.mkdtemp())
    gen = Hunyuan3DFullTurboGenerator(workspace)
    for line in sys.stdin:
        msg = json.loads(line); a = msg.get("action","")
        if a == "load": print(json.dumps({"type":"loaded",**gen.load()}))
        elif a == "generate": print(json.dumps({"type":"done",**gen.generate(msg.get("image_b64",""),msg.get("params",{}))}))
        elif a == "unload": print(json.dumps({"type":"unloaded",**gen.unload()}))
        elif a == "ready": print(json.dumps({"type":"ready","params_schema":[]}))
        sys.stdout.flush()
