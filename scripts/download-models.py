"""
Download Hunyuan3D model weights using huggingface_hub Python package.
"""
import os
import json
import sys
from huggingface_hub import snapshot_download

# Root directory
root = "D:\\Modly Clone"
models_dir = os.path.join(root, "resources", "bundled-models")

# Models to download (only Hunyuan3D variants)
MODELS = [
    {
        "id": "hunyuan3d-mini",
        "repo": "tencent/Hunyuan3D-2mini",
        "subfolder": "hunyuan3d-dit-v2-mini",
    },
    {
        "id": "hunyuan3d-mini-turbo",
        "repo": "tencent/Hunyuan3D-2mini",
        "subfolder": "hunyuan3d-dit-v2-mini-turbo",
    },
    {
        "id": "hunyuan3d-mini-fast",
        "repo": "tencent/Hunyuan3D-2mini",
        "subfolder": "hunyuan3d-dit-v2-mini-fast",
    },
    {
        "id": "hunyuan3d-paint-v2-0",
        "repo": "tencent/Hunyuan3D-2",
        "subfolder": "hunyuan3d-paint-v2-0",
    },
    {
        "id": "hunyuan3d-paint-v2-0-turbo",
        "repo": "tencent/Hunyuan3D-2",
        "subfolder": "hunyuan3d-paint-v2-0-turbo",
    },
    {
        "id": "hunyuan3d-dit-v2-0",
        "repo": "tencent/Hunyuan3D-2",
        "subfolder": "hunyuan3d-dit-v2-0",
    },
    {
        "id": "hunyuan3d-dit-v2-0-turbo",
        "repo": "tencent/Hunyuan3D-2",
        "subfolder": "hunyuan3d-dit-v2-0-turbo",
    },
    {
        "id": "hunyuan3d-dit-v2-0-fast",
        "repo": "tencent/Hunyuan3D-2",
        "subfolder": "hunyuan3d-dit-v2-0-fast",
    },
]


def main():
    print("[download-models] Downloading Hunyuan3D model weights...")
    print("")
    print("  This will download ~2-12 GB per model variant (~36 GB total for all).")
    print("  Make sure you have sufficient disk space and a stable internet connection.")
    print("")

    for model in MODELS:
        dest_dir = os.path.join(models_dir, model["id"])
        subfolder = model["subfolder"]

        # Check if already downloaded
        full_path = os.path.join(dest_dir, subfolder)
        if os.path.exists(full_path):
            print(f"  [{model['id']}] Already downloaded, skipping.")
            continue

        print(f"  [{model['id']}] Downloading from HuggingFace...")

        try:
            snapshot_download(
                repo_id=model["repo"],
                local_dir=dest_dir,
                local_dir_use_symlinks=False,
                cache_dir=None,
                force_download=False,
                ignore_patterns=["*.git", "*.cache", "*.pyc", "__pycache__"],
            )
            print(f"  [{model['id']}] Done.")
        except Exception as e:
            print(f"  [{model['id']}] Error: {e}")
            print(f"  [{model['id']}] Please check your internet connection and try again.")

    print("")
    print("[download-models] Done. Model weights are in resources/bundled-models/")


if __name__ == "__main__":
    main()
