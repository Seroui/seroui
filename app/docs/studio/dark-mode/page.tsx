import type { Metadata } from "next";
import { Toc } from "../../../_components/docs/toc";

export const metadata: Metadata = {
  title: "Dark Mode & Scoping",
  description:
    "Switch Sero UI themes globally on <html> or scope individual sections to Bold Dark, Clean Dark, or Drawably.",
};

const tocItems = [
  { id: "global", label: "Global theme" },
  { id: "scoping", label: "Section scoping" },
];

const globalCode = `// app/layout.tsx
<html lang="en" data-theme="bold-dark">
  <body>{children}</body>
</html>`;

const scopingCode = `// Mix themes on the same page
<section data-theme="bold">...</section>
<section data-theme="bold-dark">...</section>
<section data-theme="drawably">...</section>`;

export default function DarkModeScopingPage() {
  return (
    <div className="flex flex-col gap-10 xl:flex-row xl:items-start">
      <article className="min-w-0 flex-1 space-y-12">
        <header className="space-y-4 border-b-2 border-ink/15 pb-8">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-ink/60">
            Customization
          </p>
          <h1 className="text-4xl font-black tracking-tight text-ink sm:text-5xl">
            Dark Mode &amp; Scoping
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-ink/75 sm:text-lg">
            Apply any of the 5 themes globally on{" "}
            <code className="font-mono text-sm">&lt;html&gt;</code>, or scope a
            single section without extra imports.
          </p>
        </header>

        <section id="global" className="scroll-mt-24 space-y-4">
          <h2 className="text-2xl font-black tracking-tight text-ink">
            1. Global theme
          </h2>
          <pre className="overflow-x-auto border-2 border-ink bg-ink p-4 font-mono text-xs leading-relaxed text-paper shadow-[4px_4px_0_0_#ffb703]">
            <code>{globalCode}</code>
          </pre>
        </section>

        <section id="scoping" className="scroll-mt-24 space-y-4">
          <h2 className="text-2xl font-black tracking-tight text-ink">
            2. Section scoping (Live)
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {(
              [
                { key: "bold", label: "Bold", bg: "#fff8e7", fg: "#14110f" },
                { key: "bold-dark", label: "Bold Dark", bg: "#141311", fg: "#fff8e7" },
                { key: "drawably", label: "Drawably", bg: "#fdfbf7", fg: "#1e1e1e" },
              ] as const
            ).map((s) => (
              <div
                key={s.key}
                data-theme={s.key}
                style={{ backgroundColor: s.bg, color: s.fg }}
                className="border-2 border-ink p-4 shadow-[4px_4px_0_0_#0a0a0a]"
              >
                <p className="font-mono text-[10px] font-black uppercase opacity-70">
                  data-theme=&quot;{s.key}&quot;
                </p>
                <p className="mt-1 text-sm font-black">{s.label} Section</p>
                <button
                  type="button"
                  style={{
                    backgroundColor: "var(--sero-accent)",
                    color: "var(--sero-accent-fg)",
                    borderRadius: "var(--sero-radius-control)",
                  }}
                  className="mt-3 border-2 border-ink px-3 py-1 text-xs font-black"
                >
                  Action
                </button>
              </div>
            ))}
          </div>
          <pre className="overflow-x-auto border-2 border-ink bg-ink p-4 font-mono text-xs leading-relaxed text-paper shadow-[4px_4px_0_0_#ffb703]">
            <code>{scopingCode}</code>
          </pre>
        </section>
      </article>
      <Toc items={tocItems} />
    </div>
  );
}
