export default function Hero() {
  return (
    <section className="min-h-[85vh] flex items-center justify-center px-8 pt-24 pb-16">
      <div className="max-w-[800px] text-center">
        <div className="animate-in delay-1">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-[#111] border border-[#222] text-[11px] text-[#666] mb-6 uppercase tracking-[0.1em]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#f59e0b]" style={{ animation: 'pulse 2s infinite' }}></span>
            Open Source &bull; MIT Licensed
          </div>
        </div>

        <h1 className="animate-in delay-2 text-[clamp(36px,6vw,64px)] font-semibold leading-[1.05] tracking-tight mb-4">
          <span className="text-[#d0d0d0]">Phree</span>
          <span className="text-[#b0b0b0] border-b-2 border-[#222] pb-1">Dee</span>
        </h1>

        <p className="animate-in delay-3 text-[clamp(13px,1.5vw,15px)] text-[#999] max-w-[540px] mx-auto mb-8 leading-[1.8] font-normal">
          Turn any photo into a 3D model using open source AI models running entirely on your GPU. No cloud, no subscription, no limits.
        </p>

        <div className="animate-in delay-4 flex gap-3 justify-center flex-wrap">
          <a
            href="https://github.com/phreedee/phreedee/releases/download/v1.0.0/PhreeDee-1.0.0-win.zip"
            className="inline-flex items-center gap-2 px-6 py-3 rounded bg-[#1a1a1a] text-[#b0b0b0] border border-[#222] text-[12px] font-medium hover:bg-[#242424] hover:border-[#b0b0b0] transition-all uppercase tracking-wider no-underline gradient-animate"
            style={{ backgroundImage: 'linear-gradient(135deg, #1a1a1a 0%, #111 50%, #1a1a1a 100%)' }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Download v1.0.0
          </a>
          <a
            href="/docs/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded bg-transparent text-[#666] border border-[#222] text-[12px] font-medium hover:text-[#d0d0d0] hover:border-[#2a2a2a] transition-all uppercase tracking-wider no-underline"
          >
            Read the Docs
          </a>
        </div>

        <div className="animate-in delay-5 mt-8 flex items-center justify-center gap-6 text-[11px] text-[#666]">
          <span>Windows 10+</span>
          <span className="w-1 h-1 rounded-full bg-[#333]"></span>
          <span>4-6 GB VRAM</span>
          <span className="w-1 h-1 rounded-full bg-[#333]"></span>
          <span>Python included</span>
        </div>
      </div>
    </section>
  );
}
