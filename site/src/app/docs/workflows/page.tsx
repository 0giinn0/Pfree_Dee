export default function WorkflowsPage() {
  return (
    <div className="prose">
      <h1>Workflows</h1>
      <p>The Workflows page is a visual node-based editor for building complex 3D generation pipelines. Connect nodes together to create workflows that chain AI models, image inputs, text prompts, and mesh processing.</p>

      <div className="rounded-lg border border-[#222] bg-[#111] p-8 text-center text-[#666] text-[12px] mb-6">
        <div className="text-[#444] mb-2">Screenshot: Workflow editor with connected nodes</div>
        <div className="text-[10px]">public/screenshots/workflows.png</div>
      </div>

      <h2>Node Types</h2>

      <h3>Input Nodes</h3>
      <table>
        <thead>
          <tr><th>Node</th><th>Color</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Image</strong></td><td>Sky blue</td><td>Browse and select a local image file (PNG, JPEG, WebP)</td></tr>
          <tr><td><strong>Text</strong></td><td>Amber</td><td>Enter a text prompt (auto-resizing textarea)</td></tr>
          <tr><td><strong>Load 3D Mesh</strong></td><td>Violet</td><td>Load a .glb/.obj/.stl/.ply/.splat file, or use the current 3D viewer model</td></tr>
        </tbody>
      </table>

      <h3>Processing Nodes</h3>
      <table>
        <thead>
          <tr><th>Node</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Mesh Optimizer</strong></td><td>Reduces triangle count via quadric simplification</td></tr>
          <tr><td><strong>Mesh Smoother</strong></td><td>Taubin/Laplacian smoothing to reduce artifacts</td></tr>
          <tr><td><strong>Mesh Repair</strong></td><td>Fixes topology: duplicates, degenerate faces, non-manifold edges, holes</td></tr>
          <tr><td><strong>Mesh Remesher</strong></td><td>Isotropic remeshing (triangle or quad-dominant)</td></tr>
          <tr><td><strong>Mesh Exporter</strong></td><td>Exports mesh to file (GLB/STL/OBJ/PLY)</td></tr>
          <tr><td><strong>Wait</strong></td><td>Pauses workflow until user clicks &quot;Continue&quot;</td></tr>
        </tbody>
      </table>

      <h3>Output Nodes</h3>
      <table>
        <thead>
          <tr><th>Node</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Add to Scene</strong></td><td>Terminal node — loads the final mesh into the 3D viewer when workflow completes</td></tr>
          <tr><td><strong>Preview Views</strong></td><td>Displays multi-view image outputs in a 2x3 grid</td></tr>
        </tbody>
      </table>

      <h3>Extension Nodes</h3>
      <p>Extension nodes are dynamically created from installed extensions. They appear in the node palette grouped by extension name. Each extension node has configurable parameters and I/O badges.</p>

      <h2>Keyboard Shortcuts</h2>
      <table>
        <thead>
          <tr><th>Key</th><th>Action</th></tr>
        </thead>
        <tbody>
          <tr><td><code>Space</code></td><td>Open node palette (searchable)</td></tr>
          <tr><td><code>Ctrl+Z</code></td><td>Undo (50-step history)</td></tr>
          <tr><td><code>Ctrl+Y</code></td><td>Redo</td></tr>
          <tr><td><code>Escape</code></td><td>Exit gizmo / close palette</td></tr>
        </tbody>
      </table>

      <h2>Building a Workflow</h2>
      <h3>Simple Image-to-3D Pipeline</h3>
      <ol>
        <li>Click <strong>New Workflow</strong> in the sidebar</li>
        <li>Add an <strong>Image</strong> node from the palette</li>
        <li>Add a <strong>Hunyuan3D Mini</strong> extension node</li>
        <li>Add an <strong>Add to Scene</strong> output node</li>
        <li>Connect: Image → Hunyuan3D Mini (image input)</li>
        <li>Connect: Hunyuan3D Mini (mesh output) → Add to Scene</li>
        <li>Click <strong>Run</strong></li>
      </ol>

      <h3>Text-to-Image-to-3D Pipeline</h3>
      <ol>
        <li>Add a <strong>Text</strong> node with your prompt</li>
        <li>Add a <strong>FLUX.1-schnell</strong> node</li>
        <li>Add a <strong>Hunyuan3D Mini</strong> node</li>
        <li>Add an <strong>Add to Scene</strong> node</li>
        <li>Connect: Text → FLUX.1-schnell (text input)</li>
        <li>Connect: FLUX.1-schnell (image output) → Hunyuan3D Mini (image input)</li>
        <li>Connect: Hunyuan3D Mini (mesh output) → Add to Scene</li>
        <li>Click <strong>Run</strong></li>
      </ol>

      <h2>Workflow Management</h2>
      <ul>
        <li><strong>Auto-save</strong> — Workflows save automatically every 500ms</li>
        <li><strong>Import/Export</strong> — Save/load workflow JSON files</li>
        <li><strong>Preflight validation</strong> — Real-time warnings for invalid configurations</li>
        <li><strong>Cycle detection</strong> — Prevents circular connections</li>
        <li><strong>Type safety</strong> — Validates I/O types when connecting handles</li>
      </ul>

      <div className="rounded-lg border border-[#222] bg-[#111] p-8 text-center text-[#666] text-[12px] mt-6">
        <div className="text-[#444] mb-2">Screenshot: Node palette showing available nodes</div>
        <div className="text-[10px]">public/screenshots/node-palette.png</div>
      </div>
    </div>
  );
}
