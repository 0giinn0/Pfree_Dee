import Nav from "@/components/Nav";

const docLinks = [
  { href: "/docs/", label: "Overview", slug: "overview" },
  { href: "/docs/getting-started/", label: "Getting Started", slug: "getting-started" },
  { href: "/docs/generate/", label: "Generate Page", slug: "generate" },
  { href: "/docs/workflows/", label: "Workflows", slug: "workflows" },
  { href: "/docs/extensions/", label: "Extensions", slug: "extensions" },
  { href: "/docs/settings/", label: "Settings", slug: "settings" },
  { href: "/docs/cli/", label: "CLI & MCP", slug: "cli" },
];

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <main>
      <Nav />
      <div className="max-w-[1100px] mx-auto px-8 pt-20 flex gap-12 min-h-screen">
        <aside className="docs-sidebar w-[200px] shrink-0 pt-4">
          <div className="text-[11px] text-[#666] uppercase tracking-[0.15em] mb-4">Documentation</div>
          {docLinks.map((link) => (
            <a key={link.href} href={link.href} className="block px-3 py-1.5 rounded text-[#999] text-[13px] hover:text-[#d0d0d0] hover:bg-[#1a1a1a] transition-all no-underline">
              {link.label}
            </a>
          ))}
        </aside>
        <div className="flex-1 min-w-0 pt-4 pb-20">
          {children}
        </div>
      </div>
    </main>
  );
}
