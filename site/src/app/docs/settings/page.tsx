export default function SettingsPage() {
  return (
    <div className="prose">
      <h1>Settings</h1>
      <p>Configure PhreeDee through the Settings page. Access it from the left sidebar.</p>

      <div className="rounded-lg border border-[#222] bg-[#111] p-8 text-center text-[#666] text-[12px] mb-6">
        <div className="text-[#444] mb-2">Screenshot: Settings page</div>
        <div className="text-[10px]">public/screenshots/settings.png</div>
      </div>

      <h2>Application</h2>
      <table>
        <thead>
          <tr><th>Setting</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>RAM Indicator</strong></td><td>Toggle live memory usage display in the top bar</td></tr>
        </tbody>
      </table>

      <h2>Storage</h2>
      <table>
        <thead>
          <tr><th>Setting</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Models Directory</strong></td><td>Where AI model weights are stored. Browse or change location.</td></tr>
          <tr><td><strong>Workspace Directory</strong></td><td>Where generated meshes and assets are saved.</td></tr>
          <tr><td><strong>Workflows Directory</strong></td><td>Where workflow JSON files are stored.</td></tr>
          <tr><td><strong>Clear Cache</strong></td><td>Remove temporary files to free disk space.</td></tr>
        </tbody>
      </table>
      <p>When changing directories, you can choose to <strong>move</strong> existing files to the new location or <strong>delete</strong> them.</p>

      <h2>Integrations</h2>
      <table>
        <thead>
          <tr><th>Setting</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>HuggingFace Token</strong></td><td>Access token for gated models (e.g., Stable Fast 3D). Required only for specific models.</td></tr>
        </tbody>
      </table>

      <h2>Accessibility</h2>
      <table>
        <thead>
          <tr><th>Setting</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Atkinson Font</strong></td><td>Switch to Atkinson Hyperlegible font for improved readability.</td></tr>
          <tr><td><strong>Interface Scale</strong></td><td>Adjust UI scale: Small, Medium, or Large.</td></tr>
        </tbody>
      </table>

      <h2>Agent</h2>
      <table>
        <thead>
          <tr><th>Setting</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Ollama URL</strong></td><td>Address of the Ollama server for AI chat. Default: <code>http://localhost:11434</code></td></tr>
          <tr><td><strong>Default Model</strong></td><td>The Ollama model to use for chat and agent features.</td></tr>
          <tr><td><strong>Thinking Mode</strong></td><td>Control LLM reasoning: Auto, Enabled, or Disabled.</td></tr>
          <tr><td><strong>MCP Server</strong></td><td>Configuration snippets for Claude Desktop, Codex, and OpenCode integration.</td></tr>
        </tbody>
      </table>

      <h3>MCP Server Setup</h3>
      <p>To control PhreeDee from AI agents, install the community MCP package:</p>
      <pre><code>npm install -g phreedee-cli-mcp</code></pre>

      <h4>OpenCode Configuration</h4>
      <pre><code>{`{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "phreedee": {
      "type": "local",
      "command": ["phreedee-mcp"]
    }
  }
}`}</code></pre>

      <h4>Claude Desktop Configuration</h4>
      <pre><code>{`{
  "mcpServers": {
    "phreedee": {
      "command": "phreedee-mcp"
    }
  }
}`}</code></pre>

      <h2>Logs</h2>
      <table>
        <thead>
          <tr><th>Log</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Errors</strong></td><td>All errors from Electron and Python</td></tr>
          <tr><td><strong>Runtime</strong></td><td>FastAPI / Python output</td></tr>
          <tr><td><strong>App</strong></td><td>General Electron logs (phreedee.log)</td></tr>
        </tbody>
      </table>
      <p>Logs are organized by session with timestamps. Use <strong>Copy All Logs</strong> to share with support.</p>

      <h2>About</h2>
      <p>View application version, links to documentation, GitHub repository, Discord server, and open-source licenses.</p>
    </div>
  );
}
