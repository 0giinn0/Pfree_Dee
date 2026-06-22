from setuptools import setup

setup(
    name="lcm-sd-txt2img",
    version="1.0.0",
    install_requires=[
        "torch>=2.0.0",
        "diffusers>=0.24.0",
        "transformers>=4.36.0",
        "accelerate>=0.25.0",
        "huggingface-hub>=0.20.0",
        "pillow>=10.0.0",
    ],
)
