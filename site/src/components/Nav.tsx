export default function Nav() {
  return (
    <nav className="top-nav">
      <div className="max-w-[1100px] mx-auto flex items-center justify-between px-8 py-3.5">
        <a href="/" className="flex items-center gap-2 no-underline text-[#d0d0d0]">
          <div className="w-8 h-8 rounded bg-[#1a1a1a] border border-[#222] flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#b0b0b0]">
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
          </div>
          <span className="text-[13px] font-medium tracking-wide uppercase">PhreeDee</span>
        </a>

        <div className="flex items-center gap-1">
          <a href="/" className="px-3 py-1.5 rounded text-[#999] text-[12px] hover:text-[#d0d0d0] hover:bg-[#1a1a1a] transition-all no-underline">Home</a>
          <a href="/docs/" className="px-3 py-1.5 rounded text-[#999] text-[12px] hover:text-[#d0d0d0] hover:bg-[#1a1a1a] transition-all no-underline">Docs</a>
          <a href="https://github.com/phreedee/phreedee" target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 rounded text-[#999] text-[12px] hover:text-[#d0d0d0] hover:bg-[#1a1a1a] transition-all no-underline">GitHub</a>
        </div>

        <div className="flex items-center gap-2">
          <a
            href="https://github.com/phreedee/phreedee/releases/download/v1.0.0/PhreeDee-1.0.0-win.zip"
            className="px-4 py-2 rounded bg-transparent text-[#b0b0b0] border border-[#222] text-[11px] font-medium hover:bg-[#1a1a1a] hover:border-[#b0b0b0] transition-all no-underline uppercase tracking-wider"
          >
            Download
          </a>
        </div>
      </div>
    </nav>
  );
}
