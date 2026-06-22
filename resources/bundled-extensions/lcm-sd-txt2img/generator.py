"""
SD/LCM Text-to-Image Generator — PhreeDee bundled process extension
Dual-mode: Fast (LCM-LoRA, 2-4 steps, ~4 GB) or Quality (SD, 20-50 steps, ~4 GB).
With Fooocus-style prompt auto-enhancement.

Protocol: reads single JSON line from stdin, writes JSON lines to stdout.
"""
import sys, json, gc, os
from pathlib import Path

# ─── Fooocus-style prompt templates ───────────────────────────────────────

QUALITY_TAGS = (
    "masterpiece, best quality, highly detailed, sharp focus, "
    "intricate details, cinematic lighting, professional, 8k, ultra realistic"
)

STYLE_TEMPLATES = {
    "photorealistic": (
        "photorealistic, raw photo, high resolution, professional photography, "
        "soft studio lighting, depth of field, natural skin texture, hyperrealistic"
    ),
    "cinematic": (
        "cinematic, film grain, anamorphic lenses, dramatic lighting, "
        "moody atmosphere, cinematic composition, color graded, movie still"
    ),
    "fantasy": (
        "fantasy art, ethereal, magical atmosphere, glowing elements, "
        "epic composition, mythical, dreamlike, surreal, vibrant colors"
    ),
    "anime": (
        "anime style, cel shading, vibrant, clean lines, manga inspired, "
        "detailed background, expressive, studio ghibli inspired"
    ),
    "default": (
        "detailed, high quality, aesthetically pleasing, well composed"
    ),
}

DEFAULT_NEGATIVE = (
    "nsfw, ugly, blurry, low quality, deformed, disfigured, bad anatomy, "
    "worst quality, low resolution, jpeg artifacts, watermark, text, signature"
)

# ─── Fooocus-style prompt enhancer ────────────────────────────────────────

def auto_enhance_prompt(prompt: str) -> str:
    """Expand short prompts with quality tags, like Fooocus does."""
    prompt = prompt.strip()
    if not prompt:
        return "a beautiful scene, " + QUALITY_TAGS

    word_count = len(prompt.split())
    if word_count <= 3:
        return f"{prompt}, {QUALITY_TAGS}, highly detailed, {STYLE_TEMPLATES['default']}"
    elif word_count <= 8:
        return f"{prompt}, {QUALITY_TAGS}"
    return prompt


def main():
    line = sys.stdin.readline()
    if not line:
        print(json.dumps({"type": "error", "message": "No input received"}))
        sys.stdout.flush()
        return

    try:
        msg = json.loads(line.strip())
    except json.JSONDecodeError as e:
        print(json.dumps({"type": "error", "message": f"Invalid JSON: {e}"}))
        sys.stdout.flush()
        return

    inp = msg.get("input", {})
    params = msg.get("params", {})
    workspace_dir = msg.get("workspaceDir", os.getcwd())
    prompt = inp.get("text", params.get("prompt", ""))
    node_id = msg.get("nodeId", "output")

    try:
        import torch
    except ImportError:
        print(json.dumps({"type": "error", "message": "PyTorch not found. Run setup first."}))
        sys.stdout.flush()
        return

    mode = params.get("mode", "fast")
    num_steps = int(params.get("num_inference_steps", 4 if mode == "fast" else 25))
    guidance = float(params.get("guidance_scale", 2.0 if mode == "fast" else 7.0))
    width = (int(params.get("width", 512)) // 8) * 8
    height = (int(params.get("height", 512)) // 8) * 8
    seed = int(params.get("seed", -1))
    enhance = params.get("enhance_prompt", "auto")

    if enhance == "auto":
        enhanced = auto_enhance_prompt(prompt)
        if enhanced != prompt:
            print(json.dumps({"type": "log", "message": f"Enhanced prompt: {enhanced}"}))
            sys.stdout.flush()
        prompt = enhanced

    print(json.dumps({"type": "progress", "percent": 10, "label": "Loading model..."}))
    sys.stdout.flush()

    try:
        from diffusers import (
            AutoPipelineForText2Image,
            LCMScheduler,
            DDIMScheduler,
            EulerAncestralDiscreteScheduler,
        )
        from transformers import CLIPTextModel, CLIPTokenizer
        import gc

        print(json.dumps({"type": "log", "message": f"Mode: {mode}, Steps: {num_steps}, Size: {width}x{height}"}))
        sys.stdout.flush()

        # Use SD 1.5 base (from HF cache or local)
        model_id = "runwayml/stable-diffusion-v1-5"

        # Check if we should use local cached or download
        from huggingface_hub import snapshot_download
        cache_dir = os.path.join(workspace_dir, "models", "sd15")
        if not os.path.exists(os.path.join(cache_dir, "model_index.json")):
            print(json.dumps({"type": "log", "message": "Downloading SD 1.5 model..."}))
            sys.stdout.flush()
            os.makedirs(cache_dir, exist_ok=True)
            # Diffusers handles caching automatically, just pass model_id

        dtype = torch.float16 if torch.cuda.is_available() else torch.float32

        if mode == "fast":
            pipe = AutoPipelineForText2Image.from_pretrained(
                model_id,
                torch_dtype=dtype,
                safety_checker=None,
                requires_safety_checker=False,
                variant="fp16",
            )
            pipe.scheduler = LCMScheduler.from_config(pipe.scheduler.config)

            print(json.dumps({"type": "progress", "percent": 40, "label": "Applying LCM-LoRA..."}))
            sys.stdout.flush()
            pipe.load_lora_weights("latent-consistency/lcm-lora-sdv1-5")
            pipe.fuse_lora()
        else:
            pipe = AutoPipelineForText2Image.from_pretrained(
                model_id,
                torch_dtype=dtype,
                safety_checker=None,
                requires_safety_checker=False,
                variant="fp16",
            )
            pipe.scheduler = DDIMScheduler.from_config(pipe.scheduler.config)

        pipe = pipe.to("cuda")
        pipe.set_progress_bar_config(disable=True)

        print(json.dumps({"type": "progress", "percent": 60, "label": "Generating..."}))
        sys.stdout.flush()

        generator = None
        if seed >= 0:
            generator = torch.Generator(device="cuda").manual_seed(seed)

        result = pipe(
            prompt=prompt,
            negative_prompt=DEFAULT_NEGATIVE,
            num_inference_steps=num_steps,
            guidance_scale=guidance,
            width=width,
            height=height,
            generator=generator,
        )

        image = result.images[0]

        # Save
        output_dir = Path(workspace_dir) / "outputs"
        output_dir.mkdir(parents=True, exist_ok=True)
        output_path = output_dir / f"txt2img_{node_id}.png"
        image.save(str(output_path))

        # Cleanup
        del pipe
        if torch.cuda.is_available():
            torch.cuda.empty_cache()
        gc.collect()

        print(json.dumps({
            "type": "done",
            "result": {"filePath": str(output_path)},
        }))
        sys.stdout.flush()

    except Exception as e:
        print(json.dumps({"type": "error", "message": str(e)}))
        sys.stdout.flush()


if __name__ == "__main__":
    main()
