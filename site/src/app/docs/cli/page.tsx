export default function CLIPage() {
  return (
    <div className="prose">
      <h1>CLI & MCP</h1>
      <p>Automate PhreeDee from the terminal or integrate with AI agents using the CLI tool and MCP server.</p>

      <h2>Python CLI</h2>
      <p>The CLI is a thin helper over PhreeDee&apos;s canonical automation contract. It communicates with the running PhreeDee desktop app via the local API at <code>http://127.0.0.1:8765</code>.</p>

      <h3>Prerequisites</h3>
      <ol>
        <li>Launch the PhreeDee desktop app</li>
        <li>Ensure Python is installed</li>
      </ol>

      <h3>Health Check</h3>
      <pre><code>python tools/modly-cli/agent.py health</code></pre>
      <p>Returns <code>ok: true</code> if the app is running and ready.</p>

      <h3>List Models</h3>
      <pre><code>python tools/modly-cli/agent.py model list</code></pre>
      <p>Returns all installed and available models.</p>

      <h3>Generate from Image</h3>
      <pre><code>python tools/modly-cli/agent.py generate \
  --image ./input.png \
  --output ./export.glb \
  --progress</code></pre>
      <p>Starts a workflow-run, polls for completion, and exports the final mesh. Includes recovery metadata in the JSON output.</p>

      <h3>Workflow Management</h3>
      <pre><code># Start a workflow
python tools/modly-cli/agent.py workflow-run start --image ./input.png --wait

# Check status
python tools/modly-cli/agent.py workflow-run status &lt;run_id&gt;

# Cancel a running workflow
python tools/modly-cli/agent.py workflow-run cancel &lt;run_id&gt;</code></pre>

      <h3>Batch Processing</h3>
      <pre><code>python tools/modly-cli/agent.py batch \
  --input-dir ./images \
  --output-dir ./meshes \
  --continue-on-error</code></pre>
      <p>Generate meshes sequentially from a directory of images.</p>

      <h2>Canonical Commands</h2>
      <table>
        <thead>
          <tr><th>Command</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><code>health</code></td><td>Check if PhreeDee is running</td></tr>
          <tr><td><code>model list</code></td><td>List installed models</td></tr>
          <tr><td><code>model status</code></td><td>Show active model info</td></tr>
          <tr><td><code>generate</code></td><td>Image-to-3D generation with export</td></tr>
          <tr><td><code>workflow-run</code></td><td>Start/status/cancel workflow runs</td></tr>
          <tr><td><code>capability list</code></td><td>List available capabilities</td></tr>
          <tr><td><code>batch</code></td><td>Batch process images</td></tr>
        </tbody>
      </table>

      <h2>MCP Server</h2>
      <p>The MCP (Model Context Protocol) server allows AI agents like Claude Desktop, Codex, and OpenCode to control PhreeDee.</p>

      <h3>Installation</h3>
      <pre><code>npm install -g phreedee-cli-mcp</code></pre>

      <h3>Supported Agents</h3>
      <table>
        <thead>
          <tr><th>Agent</th><th>Configuration</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>OpenCode</strong></td><td>JSON config in <code>opencode.json</code></td></tr>
          <tr><td><strong>Claude Desktop</strong></td><td>JSON config in Claude settings</td></tr>
          <tr><td><strong>Codex</strong></td><td>TOML config in <code>codex.toml</code></td></tr>
        </tbody>
      </table>

      <h3>Example: Generate via Chat</h3>
      <p>Once configured, you can ask your AI agent:</p>
      <blockquote>
        &quot;Generate a 3D model from this image and export it as GLB&quot;
      </blockquote>
      <p>The agent will use the MCP server to call PhreeDee&apos;s API, run the workflow, and return the result.</p>

      <h2>JSON Output</h2>
      <p>All CLI commands return machine-readable JSON to stdout. Example:</p>
      <pre><code>{`{
  "ok": true,
  "run": {"kind": "workflowRun", "id": "..."},
  "workspace_path": "Default/model.glb",
  "export_path": "/absolute/path/to/export.glb",
  "meta": {
    "status_command": "python tools/modly-cli/agent.py workflow-run status ...",
    "cancel_command": "python tools/modly-cli/agent.py workflow-run cancel ..."
  }
}`}</code></pre>
    </div>
  );
}
