export default function BentoGrid() {
  return (
    <section className="max-w-[1100px] mx-auto px-8 pb-20">
      <div className="text-center mb-12">
        <div className="text-[11px] text-[#666] uppercase tracking-[0.15em] mb-2">Features</div>
        <h2 className="text-[clamp(20px,2.5vw,28px)] font-medium tracking-tight text-[#d0d0d0]">
          Everything you need for local 3D generation
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {/* 3D Generation - spans 2 columns */}
        <div className="bento-card md:col-span-2 p-6 min-h-[200px]">
          <div className="w-10 h-10 rounded bg-[#1a1a1a] border border-[#222] flex items-center justify-center mb-4">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[#b0b0b0]">
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
              <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
              <line x1="12" y1="22.08" x2="12" y2="12" />
            </svg>
          </div>
          <h3 className="text-[15px] font-medium text-[#d0d0d0] mb-2">AI-Powered 3D Generation</h3>
          <p className="text-[13px] text-[#999] leading-[1.7]">
            Convert any image into a 3D mesh using Hunyuan3D models. Full PBR texture support, configurable quality and resolution. Export as GLB, OBJ, STL, or PLY.
          </p>
          <div className="mt-4 flex gap-2">
            <span className="px-2 py-1 rounded bg-[#1a1a1a] border border-[#222] text-[10px] text-[#666] uppercase tracking-wider">Hunyuan3D</span>
            <span className="px-2 py-1 rounded bg-[#1a1a1a] border border-[#222] text-[10px] text-[#666] uppercase tracking-wider">PBR Textures</span>
            <span className="px-2 py-1 rounded bg-[#1a1a1a] border border-[#222] text-[10px] text-[#666] uppercase tracking-wider">Multi-format</span>
          </div>
        </div>

        {/* GPU Info */}
        <div className="bento-card p-6 min-h-[200px]">
          <div className="w-10 h-10 rounded bg-[#1a1a1a] border border-[#222] flex items-center justify-center mb-4">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[#b0b0b0]">
              <rect x="4" y="4" width="16" height="16" rx="2" />
              <rect x="9" y="9" width="6" height="6" />
              <line x1="9" y1="1" x2="9" y2="4" />
              <line x1="15" y1="1" x2="15" y2="4" />
              <line x1="9" y1="20" x2="9" y2="23" />
              <line x1="15" y1="20" x2="15" y2="23" />
              <line x1="20" y1="9" x2="23" y2="9" />
              <line x1="20" y1="14" x2="23" y2="14" />
              <line x1="1" y1="9" x2="4" y2="9" />
              <line x1="1" y1="14" x2="4" y2="14" />
            </svg>
          </div>
          <h3 className="text-[15px] font-medium text-[#d0d0d0] mb-2">GPU Accelerated</h3>
          <p className="text-[13px] text-[#999] leading-[1.7]">
            Runs entirely on your local GPU. No cloud processing, no data sent anywhere. VRAM-aware with live memory monitoring.
          </p>
          <div className="mt-4 px-2 py-1 rounded bg-[#1a1a1a] border border-[#222] text-[10px] text-[#666] inline-block uppercase tracking-wider">
            4-12 GB VRAM
          </div>
        </div>

        {/* Workflow Editor - spans 2 columns, taller */}
        <div className="bento-card md:col-span-2 p-6 min-h-[240px]">
          <div className="w-10 h-10 rounded bg-[#1a1a1a] border border-[#222] flex items-center justify-center mb-4">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[#b0b0b0]">
              <circle cx="18" cy="18" r="3" />
              <circle cx="6" cy="6" r="3" />
              <path d="M13 6h3a2 2 0 0 1 2 2v7" />
              <line x1="6" y1="9" x2="6" y2="21" />
            </svg>
          </div>
          <h3 className="text-[15px] font-medium text-[#d0d0d0] mb-2">Visual Workflow Editor</h3>
          <p className="text-[13px] text-[#999] leading-[1.7]">
            Build complex 3D generation pipelines with a drag-and-drop node editor. Connect text prompts, images, AI models, and mesh processing nodes. Chain FLUX.1-schnell for text-to-image with Hunyuan3D for image-to-3D.
          </p>
          <div className="mt-4 flex gap-2 flex-wrap">
            <span className="px-2 py-1 rounded bg-[#1a1a1a] border border-[#222] text-[10px] text-[#666] uppercase tracking-wider">Node-based</span>
            <span className="px-2 py-1 rounded bg-[#1a1a1a] border border-[#222] text-[10px] text-[#666] uppercase tracking-wider">Drag & Drop</span>
            <span className="px-2 py-1 rounded bg-[#1a1a1a] border border-[#222] text-[10px] text-[#666] uppercase tracking-wider">Chainable</span>
            <span className="px-2 py-1 rounded bg-[#1a1a1a] border border-[#222] text-[10px] text-[#666] uppercase tracking-wider">Undo/Redo</span>
          </div>
        </div>

        {/* Text to Image */}
        <div className="bento-card p-6 min-h-[240px]">
          <div className="w-10 h-10 rounded bg-[#1a1a1a] border border-[#222] flex items-center justify-center mb-4">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[#b0b0b0]">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <polyline points="21 15 16 10 5 21" />
            </svg>
          </div>
          <h3 className="text-[15px] font-medium text-[#d0d0d0] mb-2">Text to Image</h3>
          <p className="text-[13px] text-[#999] leading-[1.7]">
            Generate images from text prompts using FLUX.1-schnell. Feed them directly into 3D generation workflows.
          </p>
          <div className="mt-4 px-2 py-1 rounded bg-[#1a1a1a] border border-[#222] text-[10px] text-[#666] inline-block uppercase tracking-wider">
            FLUX.1-schnell &bull; SDXL
          </div>
        </div>

        {/* Extension System */}
        <div className="bento-card p-6 min-h-[200px]">
          <div className="w-10 h-10 rounded bg-[#1a1a1a] border border-[#222] flex items-center justify-center mb-4">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[#b0b0b0]">
              <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
            </svg>
          </div>
          <h3 className="text-[15px] font-medium text-[#d0d0d0] mb-2">Extension System</h3>
          <p className="text-[13px] text-[#999] leading-[1.7]">
            Install new AI models from GitHub. Community-driven ecosystem with bundled Hunyuan3D Mini variants.
          </p>
          <div className="mt-4 px-2 py-1 rounded bg-[#1a1a1a] border border-[#222] text-[10px] text-[#666] inline-block uppercase tracking-wider">
            GitHub Install
          </div>
        </div>

        {/* Mesh Processing - spans 2 columns */}
        <div className="bento-card md:col-span-2 p-6 min-h-[200px]">
          <div className="w-10 h-10 rounded bg-[#1a1a1a] border border-[#222] flex items-center justify-center mb-4">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[#b0b0b0]">
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
            </svg>
          </div>
          <h3 className="text-[15px] font-medium text-[#d0d0d0] mb-2">Mesh Processing Pipeline</h3>
          <p className="text-[13px] text-[#999] leading-[1.7]">
            Built-in mesh tools for post-processing: smooth with Taubin/Laplacian, decimate polygon count, repair topology (fix non-manifold edges, fill holes), remesh for uniform topology, and export to multiple formats.
          </p>
          <div className="mt-4 flex gap-2 flex-wrap">
            <span className="px-2 py-1 rounded bg-[#1a1a1a] border border-[#222] text-[10px] text-[#666] uppercase tracking-wider">Smooth</span>
            <span className="px-2 py-1 rounded bg-[#1a1a1a] border border-[#222] text-[10px] text-[#666] uppercase tracking-wider">Decimate</span>
            <span className="px-2 py-1 rounded bg-[#1a1a1a] border border-[#222] text-[10px] text-[#666] uppercase tracking-wider">Repair</span>
            <span className="px-2 py-1 rounded bg-[#1a1a1a] border border-[#222] text-[10px] text-[#666] uppercase tracking-wider">Remesh</span>
          </div>
        </div>

        {/* Open Source */}
        <div className="bento-card p-6 min-h-[200px]">
          <div className="w-10 h-10 rounded bg-[#1a1a1a] border border-[#222] flex items-center justify-center mb-4">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[#b0b0b0]">
              <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
            </svg>
          </div>
          <h3 className="text-[15px] font-medium text-[#d0d0d0] mb-2">Open Source</h3>
          <p className="text-[13px] text-[#999] leading-[1.7]">
            MIT licensed. Community driven. Based on Modly by Lightning Pixel. Fork it, build on it, make it yours.
          </p>
          <div className="mt-4 px-2 py-1 rounded bg-[#1a1a1a] border border-[#222] text-[10px] text-[#666] inline-block uppercase tracking-wider">
            MIT License
          </div>
        </div>

        {/* CLI & MCP - spans 2 columns */}
        <div className="bento-card md:col-span-2 p-6 min-h-[200px]">
          <div className="w-10 h-10 rounded bg-[#1a1a1a] border border-[#222] flex items-center justify-center mb-4">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[#b0b0b0]">
              <polyline points="4 17 10 11 4 5" />
              <line x1="12" y1="19" x2="20" y2="19" />
            </svg>
          </div>
          <h3 className="text-[15px] font-medium text-[#d0d0d0] mb-2">CLI & MCP Integration</h3>
          <p className="text-[13px] text-[#999] leading-[1.7]">
            Automate PhreeDee from the terminal or AI agents. The Python CLI supports health checks, model management, and workflow execution. MCP server integration for Claude Desktop, Codex, and OpenCode.
          </p>
          <div className="mt-4 flex gap-2">
            <span className="px-2 py-1 rounded bg-[#1a1a1a] border border-[#222] text-[10px] text-[#666] uppercase tracking-wider">CLI</span>
            <span className="px-2 py-1 rounded bg-[#1a1a1a] border border-[#222] text-[10px] text-[#666] uppercase tracking-wider">MCP Server</span>
            <span className="px-2 py-1 rounded bg-[#1a1a1a] border border-[#222] text-[10px] text-[#666] uppercase tracking-wider">Automation</span>
          </div>
        </div>

        {/* Requirements Card */}
        <div className="bento-card p-6 min-h-[200px]">
          <div className="w-10 h-10 rounded bg-[#1a1a1a] border border-[#222] flex items-center justify-center mb-4">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[#b0b0b0]">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="16" x2="12" y2="12" />
              <line x1="12" y1="8" x2="12.01" y2="8" />
            </svg>
          </div>
          <h3 className="text-[15px] font-medium text-[#d0d0d0] mb-2">System Requirements</h3>
          <div className="mt-2 space-y-2">
            <div className="flex justify-between text-[12px]">
              <span className="text-[#666]">OS</span>
              <span className="text-[#999]">Windows 10+</span>
            </div>
            <div className="flex justify-between text-[12px]">
              <span className="text-[#666]">GPU</span>
              <span className="text-[#999]">4-12 GB VRAM</span>
            </div>
            <div className="flex justify-between text-[12px]">
              <span className="text-[#666]">RAM</span>
              <span className="text-[#999]">8 GB+</span>
            </div>
            <div className="flex justify-between text-[12px]">
              <span className="text-[#666]">Python</span>
              <span className="text-[#999]">Bundled</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
