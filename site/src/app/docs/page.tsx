export default function DocsPage() {
  return (
    <div className="prose">
      <h1>PhreeDee Documentation</h1>
      <p>
        Welcome to the PhreeDee documentation. PhreeDee is a local, open source, AI-powered desktop application that turns any photo into a 3D model using open source AI models running entirely on your GPU.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-8">
        {[
          { href: "/docs/getting-started/", title: "Getting Started", desc: "Install PhreeDee and run your first generation" },
          { href: "/docs/generate/", title: "Generate Page", desc: "3D viewer, mesh export, smoothing, and lighting" },
          { href: "/docs/workflows/", title: "Workflows", desc: "Visual node-based editor for 3D pipelines" },
          { href: "/docs/extensions/", title: "Extensions", desc: "Bundled models and installing from GitHub" },
          { href: "/docs/settings/", title: "Settings", desc: "Configure storage, integrations, and agent" },
          { href: "/docs/cli/", title: "CLI & MCP", desc: "Automate PhreeDee from the terminal or AI agents" },
        ].map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="bento-card p-5 no-underline block"
          >
            <h3 className="text-[14px] font-medium text-[#d0d0d0] mb-1">{item.title}</h3>
            <p className="text-[12px] text-[#999] m-0">{item.desc}</p>
          </a>
        ))}
      </div>

      <h2>System Requirements</h2>
      <table>
        <thead>
          <tr>
            <th>Component</th>
            <th>Minimum</th>
            <th>Recommended</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>OS</td><td>Windows 10</td><td>Windows 11</td></tr>
          <tr><td>GPU VRAM</td><td>4 GB</td><td>6-8 GB</td></tr>
          <tr><td>System RAM</td><td>8 GB</td><td>16 GB</td></tr>
          <tr><td>Disk Space</td><td>2 GB</td><td>10 GB+ (with models)</td></tr>
          <tr><td>Python</td><td colSpan={2}>Bundled (no install needed)</td></tr>
        </tbody>
      </table>

      <h2>GPU Compatibility</h2>
      <table>
        <thead>
          <tr>
            <th>VRAM</th>
            <th>Compatible Models</th>
            <th>Quality</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>4 GB</td><td>Hunyuan3D Mini variants</td><td>Good</td></tr>
          <tr><td>6 GB</td><td>Hunyuan3D Mini + Full variants</td><td>Great</td></tr>
          <tr><td>8 GB</td><td>All models + SDXL</td><td>Excellent</td></tr>
          <tr><td>12 GB+</td><td>All models + FLUX.1-schnell</td><td>Maximum</td></tr>
        </tbody>
      </table>
    </div>
  );
}
