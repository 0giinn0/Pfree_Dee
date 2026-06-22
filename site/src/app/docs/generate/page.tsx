export default function GeneratePage() {
  return (
    <div className="prose">
      <h1>Generate Page</h1>
      <p>The Generate page is the primary workspace for creating and viewing 3D meshes. It features a two-panel layout: the workflow runner on the left and the 3D viewer on the right.</p>

      <div className="rounded-lg border border-[#222] bg-[#111] p-8 text-center text-[#666] text-[12px] mb-6">
        <div className="text-[#444] mb-2">Screenshot: Generate page with 3D viewer and workflow panel</div>
        <div className="text-[10px]">public/screenshots/generate.png</div>
      </div>

      <h2>3D Viewer</h2>
      <p>The right panel displays your 3D mesh with a full-featured viewer built on Three.js.</p>

      <h3>View Modes</h3>
      <table>
        <thead>
          <tr><th>Mode</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Solid</strong></td><td>Standard textured/PBR rendering (default)</td></tr>
          <tr><td><strong>Wireframe</strong></td><td>Wireframe overlay showing mesh topology</td></tr>
          <tr><td><strong>Normals</strong></td><td>Normal visualization for checking surface orientation</td></tr>
          <tr><td><strong>MatCap</strong></td><td>Material capture shading for quick preview</td></tr>
          <tr><td><strong>UV</strong></td><td>UV checker pattern for texture coordinate inspection</td></tr>
        </tbody>
      </table>

      <h3>Gizmo Tools</h3>
      <p>Select a mesh in the viewer to access transform tools:</p>
      <ul>
        <li><strong>Move (W)</strong> — Translate the mesh along X, Y, Z axes</li>
        <li><strong>Rotate (R)</strong> — Rotate the mesh with axis handles</li>
        <li><strong>Scale (S)</strong> — Scale the mesh uniformly or per-axis</li>
      </ul>

      <h2>Toolbar Actions</h2>
      <table>
        <thead>
          <tr><th>Action</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Import</strong></td><td>Import mesh files (.glb, .obj, .stl, .ply, .splat)</td></tr>
          <tr><td><strong>Export</strong></td><td>Download the current mesh as GLB, OBJ, STL, or PLY</td></tr>
          <tr><td><strong>Smooth</strong></td><td>Apply Taubin or Laplacian mesh smoothing (configurable iterations)</td></tr>
          <tr><td><strong>Decimate</strong></td><td>Reduce polygon count to target face count</td></tr>
          <tr><td><strong>Library</strong></td><td>Browse workspace-generated assets</td></tr>
          <tr><td><strong>Lighting</strong></td><td>Adjust sun, fill, ambient, and environment lighting</td></tr>
          <tr><td><strong>Free Memory</strong></td><td>Unload the current model from GPU/RAM</td></tr>
          <tr><td><strong>Undo/Redo</strong></td><td>Ctrl+Z / Ctrl+Y for mesh history</td></tr>
        </tbody>
      </table>

      <h2>Workflow Panel</h2>
      <p>The left panel has two modes:</p>
      <ul>
        <li><strong>Basic Mode</strong> — Edit workflow parameters inline and run the generation</li>
        <li><strong>Chat Mode</strong> — AI chat interface powered by a local LLM (Ollama) for conversational 3D generation</li>
      </ul>

      <h3>Running a Generation</h3>
      <ol>
        <li>Select a workflow from the dropdown</li>
        <li>Adjust parameters in the embedded canvas</li>
        <li>Click <strong>Generate</strong> to start the process</li>
        <li>Monitor progress in the Generation HUD overlay</li>
        <li>View the result in the 3D viewer when complete</li>
      </ol>

      <h2>Generation HUD</h2>
      <p>During generation, a floating overlay shows:</p>
      <ul>
        <li>Elapsed time</li>
        <li>Progress bar with percentage</li>
        <li>Phase information (parsed from tqdm output)</li>
        <li>Error messages with copy-to-clipboard</li>
      </ul>

      <div className="rounded-lg border border-[#222] bg-[#111] p-8 text-center text-[#666] text-[12px] mt-6">
        <div className="text-[#444] mb-2">Screenshot: 3D viewer with mesh loaded and gizmo tools</div>
        <div className="text-[10px]">public/screenshots/3d-viewer.png</div>
      </div>
    </div>
  );
}
