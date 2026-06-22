<p align="center">
  <img src="resources/icons/icon.png" width="96" alt="PhreeDee logo" />
</p>

# PhreeDee

**Local, open source, AI-powered 3D mesh generation — PhreeDee**
Turn any photo into a 3D model using open source AI models running entirely on your GPU.
PhreeDee is a desktop application for Windows, Linux, and Apple Silicon macOS.

> Created by [0giinn0](https://github.com/0giinn0)

> Based on [Modly](https://github.com/lightningpixel/modly) by [Lightning Pixel](https://github.com/lightningpixel)

| Link | Description |
|------|-------------|
| [Download](https://github.com/0giinn0/Pfree_Dee/releases/latest) | Latest release |
| [Documentation](https://0giinn0.github.io/Pfree_Dee/) | Guides and API reference |
| [Releases](https://github.com/0giinn0/Pfree_Dee/releases) | All versions |

---

## Download

Head to the [Releases](https://github.com/0giinn0/Pfree_Dee/releases/latest) page to download the latest installer for Windows.

Alternatively, you can clone the repository and run the app directly without installing:

```bash
# Windows
npm run dev

# Linux / macOS
./launcher.sh
```

---

## Getting Started

### 1. Install JS dependencies

```bash
npm install
```

### 2. Set up Python backend

```bash
cd api
python -m venv .venv
.venv\Scripts\activate     # Windows
source .venv/bin/activate  # Linux / macOS
pip install -r requirements.txt
```

### 3. Run in development

```bash
npm run dev
```

### 4. Test

```bash
npm test
./node_modules/.bin/tsc --noEmit -p tsconfig.node.json
npm run build
```

---

## Features

- **AI-Powered 3D Generation** — Convert any image into a 3D mesh using Hunyuan3D models
- **Visual Workflow Editor** — Drag-and-drop node editor for complex 3D generation pipelines
- **GPU Accelerated** — Runs entirely on your local GPU, no cloud processing
- **Extension System** — Install new AI models from GitHub
- **Mesh Processing** — Smooth, decimate, repair, and remesh built-in
- **CLI & MCP** — Automate from terminal or AI agents (Claude Desktop, Codex, OpenCode)
- **Open Source** — MIT licensed, community driven

---

## System Requirements

| Component | Minimum | Recommended |
|-----------|---------|-------------|
| OS | Windows 10 | Windows 11 |
| GPU VRAM | 4 GB | 6-8 GB |
| System RAM | 8 GB | 16 GB |
| Disk Space | 2 GB | 10 GB+ (with models) |
| Python | Bundled | No install needed |

---

## Platform Notes

- macOS support targets Apple Silicon only.
- macOS uses native window controls. Windows and Linux keep the existing custom controls.
- The top bar includes a live RAM indicator sourced from the main process.
- Workflow wiring is validated before run; invalid graphs stay in place and surface inline/toast warnings instead of dropping the current mesh view.
- Imported meshes can be smoothed and decimated in-app; optimized results are written back into the workspace.

---

## Extension System

PhreeDee supports external model and process extensions. Each extension is a GitHub repository containing a `manifest.json` plus the runtime entry files required by its type.

### Bundled Extensions

PhreeDee comes bundled with the following extensions:

| Extension | Model | VRAM |
|-----------|-------|------|
| hunyuan3d-mini | Hunyuan3D 2 Mini | ~6 GB |
| hunyuan3d-mini-turbo | Hunyuan3D 2 Mini Turbo | ~6 GB |
| hunyuan3d-mini-fast | Hunyuan3D 2 Mini Fast | ~6 GB |
| hunyuan3d-dit-v2-0 | Hunyuan3D 2.0 | ~10 GB |
| hunyuan3d-dit-v2-0-turbo | Hunyuan3D 2.0 Turbo | ~10 GB |
| hunyuan3d-dit-v2-0-fast | Hunyuan3D 2.0 Fast | ~10 GB |
| flux-schnell | FLUX.1-schnell | ~12 GB |
| hunyuan-texture-paint | Hunyuan Texture Paint | ~8 GB |

### How to Install an Extension

1. Go to the **Extensions** page and click **Install from GitHub**
2. Enter the HTTPS URL of the extension repository and confirm
3. If the extension exposes model nodes, download the model or one of its variants

---

## PhreeDee CLI

Agents and scripts can call a running PhreeDee desktop app without using the UI via the stdlib-only CLI:

```bash
python tools/modly-cli/agent.py health
python tools/modly-cli/agent.py model list
python tools/modly-cli/agent.py workflow-run status <run_id>
python tools/modly-cli/agent.py generate --image ./input.png --output ./export.glb
```

Canonical commands are `health`, `model`, `workflow-run`, `capability`, and `process-run`. The friendly `generate` command starts `POST /workflow-runs/from-image`, polls the returned run, exports the final mesh when requested, and includes recovery metadata in the JSON response.

See `tools/modly-cli/SKILL.md` for the agent workflow and output contract.

---

## License

MIT License — see [LICENSE](LICENSE) for details.

**If you fork this project and build your own app from it, you must credit the original project and its creator:**

> Based on [Modly](https://github.com/lightningpixel/modly) by [Lightning Pixel](https://github.com/lightningpixel)

This is a requirement of the MIT license attribution clause. Please keep this credit visible in your app's UI or documentation.
