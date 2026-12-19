import type { Metadata } from "next";
import { Toc } from "../../../_components/docs/toc";

export const metadata: Metadata = {
  title: "CSS Variables",
  description:
    "Complete reference of Sero UI --sero-* CSS custom properties for colors, borders, radii, and shadows.",
};

const tocItems = [
  { id: "tokens", label: "Core tokens" },
  { id: "override", label: "Override example" },
];

const tokens = [
  { name: "--sero-bg-canvas", bold: "#fff8e7", dark: "#141311", drawably: "#fdfbf7", role: "Page background" },
  { name: "--sero-bg-surface", bold: "#ffffff", dark: "#1f1e1b", drawably: "#ffffff", role: "Card / panel surface" },
  { name: "--sero-fg-primary", bold: "#14110f", dark: "#fff8e7", drawably: "#1e1e1e", role: "Primary ink / text" },
  { name: "--sero-accent", bold: "#ffb703", dark: "#f0ad00", drawably: "#ffd166", role: "Brand accent fill" },
  { name: "--sero-border-width", bold: "2px", dark: "2px", drawably: "2px", role: "Control & card border" },
  { name: "--sero-radius-control", bold: "3px", dark: "3px", drawably: "organic hand-drawn", role: "Button / input radius" },
  { name: "--sero-shadow-card", bold: "6px 6px 0 #14110f", dark: "6px 6px 0 #000", drawably: "5px 5px 0 #1e1e1e", role: "Card offset shadow" },
];

const overrideCode = `/* app/globals.css */
[data-theme="bold"] {
  --sero-accent: #38bdf8;       /* Sky accent */
  --sero-shadow-card: 5px 5px 0 0 #0a0a0a;
}`;

export default function CssVariablesPage() {
  return (
    <div className="flex flex-col gap-10 xl:flex-row xl:items-start">
      <article className="min-w-0 flex-1 space-y-12">
        <header className="space-y-4 border-b-2 border-ink/15 pb-8">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-ink/60">
            Customization
          </p>
          <h1 className="text-4xl font-black tracking-tight text-ink sm:text-5xl">
            CSS Variables
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-ink/75 sm:text-lg">
            Every Sero UI theme is powered by CSS custom properties. Override
            any variable globally or inside a specific{" "}
            <code className="font-mono text-sm">[data-theme]</code> selector.
          </p>
        </header>

        <section id="tokens" className="scroll-mt-24 space-y-4">
          <h2 className="text-2xl font-black tracking-tight text-ink">
            Core tokens
          </h2>
          <div className="overflow-x-auto border-2 border-ink bg-white shadow-[4px_4px_0_0_#0a0a0a]">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b-2 border-ink bg-paper font-mono uppercase">
                  <th className="px-4 py-3 font-bold">Variable</th>
                  <th className="px-4 py-3 font-bold">Bold</th>
                  <th className="px-4 py-3 font-bold">Bold Dark</th>
                  <th className="px-4 py-3 font-bold">Drawably</th>
                  <th className="px-4 py-3 font-bold">Role</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/15 font-mono">
                {tokens.map((t) => (
                  <tr key={t.name}>
                    <td className="px-4 py-3 font-bold text-ink">{t.name}</td>
                    <td className="px-4 py-3 text-ink/80">{t.bold}</td>
                    <td className="px-4 py-3 text-ink/80">{t.dark}</td>
                    <td className="px-4 py-3 text-ink/80">{t.drawably}</td>
                    <td className="px-4 py-3 font-sans text-ink/70">{t.role}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section id="override" className="scroll-mt-24 space-y-4">
          <h2 className="text-2xl font-black tracking-tight text-ink">
            Override example
          </h2>
          <pre className="overflow-x-auto border-2 border-ink bg-ink p-4 font-mono text-xs leading-relaxed text-paper shadow-[4px_4px_0_0_#ffb703]">
            <code>{overrideCode}</code>
          </pre>
        </section>
      </article>
      <Toc items={tocItems} />
    </div>
  );
}
