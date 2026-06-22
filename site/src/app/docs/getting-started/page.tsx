export default function GettingStarted() {
  return (
    <div className="prose">
      <h1>Getting Started</h1>
      <p>Get PhreeDee up and running in minutes. The app bundles everything you need, including Python — no separate installation required.</p>

      <h2>1. Download</h2>
      <p>Download the latest release from the official download page:</p>
      <a
        href="https://github.com/phreedee/phreedee/releases/download/v1.0.0/PhreeDee-1.0.0-win.zip"
        className="inline-flex items-center gap-2 px-4 py-2 rounded bg-[#1a1a1a] text-[#b0b0b0] border border-[#222] text-[12px] font-medium hover:bg-[#242424] hover:border-[#b0b0b0] transition-all no-underline uppercase tracking-wider mb-4"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="7 10 12 15 17 10" />
          <line x1="12" y1="15" x2="12" y2="3" />
        </svg>
        Download PhreeDee v1.0.0
      </a>

      <h2>2. Extract</h2>
      <p>Extract the ZIP file to any folder. We recommend a simple path like:</p>
      <pre><code>C:\PhreeDee\</code></pre>

      <h2>3. Run</h2>
      <p>Double-click <code>PhreeDee.exe</code> to launch the application. On first run, PhreeDee will:</p>
      <ul>
        <li>Check your system requirements</li>
        <li>Set up the embedded Python environment</li>
        <li>Start the FastAPI backend server</li>
        <li>Load the main interface</li>
      </ul>
      <p>This process takes 10-30 seconds on first launch.</p>

      <h2>4. Install an Extension</h2>
      <p>PhreeDee comes with bundled extensions. To install your first model:</p>
      <ul>
        <li>Go to the <strong>Extensions</strong> page in the left sidebar</li>
        <li>Find <strong>Hunyuan3D Mini</strong> in the bundled extensions list</li>
        <li>Click <strong>Install</strong> and select a model variant</li>
        <li>Wait for the model weights to download (~1-2 GB)</li>
      </ul>

      <h2>5. Generate</h2>
      <p>Go to the <strong>Generate</strong> page:</p>
      <ul>
        <li>Select your installed model from the dropdown</li>
        <li>Click <strong>Generate</strong> to create a 3D mesh</li>
        <li>View the result in the 3D viewer</li>
        <li>Export as GLB, OBJ, STL, or PLY</li>
      </ul>

      <h2>Next Steps</h2>
      <ul>
        <li>Learn about the <a href="/docs/generate/">Generate page</a> and 3D viewer controls</li>
        <li>Build complex pipelines with the <a href="/docs/workflows/">Workflow editor</a></li>
        <li>Install more <a href="/docs/extensions/">Extensions</a> for additional models</li>
        <li>Automate with the <a href="/docs/cli/">CLI tool</a></li>
      </ul>
    </div>
  );
}
