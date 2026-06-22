export default function ExtensionsPage() {
  return (
    <div className="prose">
      <h1>Extensions</h1>
      <p>Extensions add AI models and processing capabilities to PhreeDee. Each extension is a self-contained package with a manifest file and runtime code.</p>

      <div className="rounded-lg border border-[#222] bg-[#111] p-8 text-center text-[#666] text-[12px] mb-6">
        <div className="text-[#444] mb-2">Screenshot: Extensions page with bundled models</div>
        <div className="text-[10px]">public/screenshots/extensions.png</div>
      </div>

      <h2>Bundled Extensions</h2>
      <p>PhreeDee ships with the following extensions pre-installed:</p>

      <h3>3D Generation Models</h3>
      <table>
        <thead>
          <tr><th>Extension</th><th>VRAM</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Hunyuan3D Mini</strong></td><td>~6 GB</td><td>Lightweight 0.6B param variant with optional PBR textures</td></tr>
          <tr><td><strong>Hunyuan3D Mini Fast</strong></td><td>~6 GB</td><td>Distilled fast variant — 5-10 steps instead of 30</td></tr>
          <tr><td><strong>Hunyuan3D Mini Turbo</strong></td><td>~6 GB</td><td>Ultra-fast turbo variant — high quality in 1-5 steps</td></tr>
          <tr><td><strong>Hunyuan3D 2.0</strong></td><td>~10 GB</td><td>Full 1.1B param model with PBR texture support</td></tr>
          <tr><td><strong>Hunyuan3D 2.0 Fast</strong></td><td>~10 GB</td><td>Guidance-distilled full model</td></tr>
          <tr><td><strong>Hunyuan3D 2.0 Turbo</strong></td><td>~10 GB</td><td>Step-distilled full model</td></tr>
        </tbody>
      </table>

      <h3>Text-to-Image Models</h3>
      <table>
        <thead>
          <tr><th>Extension</th><th>VRAM</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>FLUX.1-schnell</strong></td><td>~12 GB</td><td>Best-quality open text-to-image model (Apache 2.0)</td></tr>
          <tr><td><strong>Stable Diffusion XL</strong></td><td>~8 GB</td><td>High-quality text-to-image, native 1024x1024</td></tr>
          <tr><td><strong>Text to Image (SD/LCM)</strong></td><td>~4 GB</td><td>Dual-mode: Fast (LCM, 2-4 steps) or Quality (SD, 20-50 steps)</td></tr>
        </tbody>
      </table>

      <h3>Processing Models</h3>
      <table>
        <thead>
          <tr><th>Extension</th><th>VRAM</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Hunyuan Texture Paint</strong></td><td>~8 GB</td><td>Generates PBR textures for any 3D mesh</td></tr>
        </tbody>
      </table>

      <h2>VRAM Requirements</h2>
      <p>Each model shows a VRAM badge indicating its requirements:</p>
      <ul>
        <li><strong style={{ color: '#22c55e' }}>Green (≤4 GB)</strong> — Runs on low-VRAM GPUs</li>
        <li><strong style={{ color: '#f59e0b' }}>Amber (≤6 GB)</strong> — Runs on mid-range GPUs</li>
        <li><strong style={{ color: '#ef4444' }}>Red (&gt;6 GB)</strong> — Requires high-VRAM GPUs</li>
      </ul>

      <h2>Installing Extensions</h2>

      <h3>From GitHub</h3>
      <ol>
        <li>Go to the <strong>Extensions</strong> page</li>
        <li>Click <strong>Install from GitHub</strong></li>
        <li>Enter the HTTPS URL of the extension repository</li>
        <li>Confirm and wait for installation</li>
      </ol>

      <h3>From Local Folder</h3>
      <ol>
        <li>Go to the <strong>Extensions</strong> page</li>
        <li>Click <strong>Install from Local</strong></li>
        <li>Browse to the extension folder</li>
        <li>Confirm and the extension will be linked</li>
      </ol>

      <h2>Managing Models</h2>
      <p>Model weights are downloaded separately from extensions:</p>
      <ul>
        <li>Click on an installed extension to see its model variants</li>
        <li>Click <strong>Download</strong> to fetch model weights from HuggingFace</li>
        <li>Monitor download progress in real-time</li>
        <li>Models are stored in the configured models directory</li>
      </ul>

      <h2>Extension Types</h2>
      <table>
        <thead>
          <tr><th>Type</th><th>Description</th><th>Example</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Model</strong></td><td>AI models that generate meshes from images</td><td>Hunyuan3D Mini</td></tr>
          <tr><td><strong>Process</strong></td><td>Processing nodes that transform inputs to outputs</td><td>FLUX.1-schnell, Texture Paint</td></tr>
        </tbody>
      </table>
    </div>
  );
}
