"""
SDXL Text-to-Image Generator — PhreeDee bundled process extension
High-quality text-to-image using SDXL base model. Requires ~8 GB VRAM.

Protocol: reads single JSON line from stdin, writes JSON lines to stdout.
"""
import sys, json, gc, os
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

    num_steps = int(params.get("num_inference_steps", 30))
    guidance = float(params.get("guidance_scale", 7.5))
    width = (int(params.get("width", 1024)) // 8) * 8
    height = (int(params.get("height", 1024)) // 8) * 8
    seed = int(params.get("seed", -1))

    progress(10, "Loading SDXL...")

    try:
        from diffusers import AutoPipelineForText2Image, EulerAncestralDiscreteScheduler

        pipe = AutoPipelineForText2Image.from_pretrained(
            "stabilityai/stable-diffusion-xl-base-1.0",
            torch_dtype=torch.float16,
            variant="fp16",
            use_safetensors=True,
        )
        pipe.scheduler = EulerAncestralDiscreteScheduler.from_config(pipe.scheduler.config)
        pipe = pipe.to("cuda")
        pipe.enable_model_cpu_offload()
        log("CPU offloading enabled for lower VRAM")

    except Exception as e:
        return fail(f"Failed to load SDXL: {e}")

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
        output_path = output_dir / f"sdxl_{node_id}.png"
        image.save(str(output_path))

        del pipe
        if torch.cuda.is_available():
            torch.cuda.empty_cache()
        gc.collect()

        progress(100, "Done")
        print(json.dumps({"type": "done", "result": {"filePath": str(output_path)}}))
        sys.stdout.flush()

    except torch.cuda.OutOfMemoryError:
        return fail("CUDA OOM! SDXL needs ~8 GB VRAM. Try 768x768 or fewer steps.")
    except Exception as e:
        return fail(f"Generation failed: {e}")


if __name__ == "__main__":
    main()
