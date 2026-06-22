export default function Footer() {
  return (
    <footer className="max-w-[1100px] mx-auto px-8 py-7 border-t border-[#222] flex justify-between items-center flex-wrap gap-3">
      <span className="text-[11px] text-[#666]">
        Based on <a href="https://github.com/lightningpixel/modly" target="_blank" rel="noopener noreferrer" className="text-[#999] hover:text-[#b0b0b0] border-b border-[#222] hover:border-[#b0b0b0] transition-all">Modly</a> by <a href="https://github.com/lightningpixel" target="_blank" rel="noopener noreferrer" className="text-[#999] hover:text-[#b0b0b0] border-b border-[#222] hover:border-[#b0b0b0] transition-all">Lightning Pixel</a>
      </span>
      <div className="flex gap-4">
        <a href="/docs/" className="text-[11px] text-[#666] hover:text-[#b0b0b0] transition-colors no-underline">Docs</a>
        <a href="https://github.com/phreedee/phreedee" target="_blank" rel="noopener noreferrer" className="text-[11px] text-[#666] hover:text-[#b0b0b0] transition-colors no-underline">GitHub</a>
        <a href="https://discord.gg/phreedee" target="_blank" rel="noopener noreferrer" className="text-[11px] text-[#666] hover:text-[#b0b0b0] transition-colors no-underline">Discord</a>
      </div>
    </footer>
  );
}
