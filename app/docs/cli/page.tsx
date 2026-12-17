import type { Metadata } from "next";
import { CopyCommand } from "../../_components/copy-command";
import { Toc } from "../../_components/docs/toc";

export const metadata: Metadata = {
  title: "CLI (init)",
  description:
    "Reference for the Sero UI CLI: commands, flags, generated sero.config.json, and troubleshooting.",
};

const tocItems = [
  { id: "commands", label: "Commands" },
  { id: "flags", label: "Flags" },
  { id: "config", label: "sero.config.json" },
  { id: "troubleshooting", label: "Troubleshooting" },
];

const flags = [
  { flag: "--yes, -y", defaultVal: "false", desc: "Skip prompts and apply Lanka Brutal defaults." },
  { flag: "--script", defaultVal: '"si"', desc: "Pre-select script group: si | en | ta." },
  { flag: "--pm", defaultVal: "auto", desc: "Force package manager: npm | pnpm | yarn | bun." },
  { flag: "--skip-install", defaultVal: "false", desc: "Write config & agent files without installing packages." },
];

const sampleConfig = `{
  "name": "sero-ui",
  "script": "sinhala",
  "font": {
    "id": "noto-serif-sinhala",
    "label": "Noto Serif",
    "fontFamily": "'Noto Serif Sinhala', serif",
    "fontsource": "noto-serif-sinhala"
  },
  "stylePreset": "brutal",
  "starterPack": "core-feedback-motion",
  "agents": ["opencode", "claude-code"],
  "accessibility": {
    "respectReducedMotion": true,
    "minTouchTargetPx": 44,
    "sinhalaLineHeight": 1.65
  }
}`;

export default function CliPage() {
  return (
    <div className="flex flex-col gap-10 xl:flex-row xl:items-start">
      <article className="min-w-0 flex-1 space-y-12">
        <header className="space-y-4 border-b-2 border-ink/15 pb-8">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-ink/60">
            Getting Started
          </p>
          <h1 className="text-4xl font-black tracking-tight text-ink sm:text-5xl">
            CLI (init)
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-ink/75 sm:text-lg">
            Scaffold Sero UI configuration, script fonts, and AI coding agent
            guides from your terminal in under a minute.
          </p>
        </header>

        <section id="commands" className="scroll-mt-24 space-y-4">
          <h2 className="text-2xl font-black tracking-tight text-ink">
            Commands
          </h2>
          <div className="space-y-4">
            <div className="space-y-1.5">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
                Initialize project (Interactive wizard)
              </p>
              <CopyCommand command="npx sero-ui init" />
            </div>
            <div className="space-y-1.5">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
                Add a specific component
              </p>
              <CopyCommand command="npx sero-ui add button" />
            </div>
            <div className="space-y-1.5">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
                Verify Tailwind v4, fonts &amp; config
              </p>
              <CopyCommand command="npx sero-ui doctor" />
            </div>
          </div>
        </section>

        <section id="flags" className="scroll-mt-24 space-y-4">
          <h2 className="text-2xl font-black tracking-tight text-ink">Flags</h2>
          <div className="overflow-x-auto border-2 border-ink bg-white shadow-[4px_4px_0_0_#0a0a0a]">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b-2 border-ink bg-paper font-mono text-xs uppercase tracking-wider">
                  <th className="px-4 py-3 font-bold">Flag</th>
                  <th className="px-4 py-3 font-bold">Default</th>
                  <th className="px-4 py-3 font-bold">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/15">
                {flags.map((f) => (
                  <tr key={f.flag}>
                    <td className="px-4 py-3 font-mono font-bold text-ink">
                      {f.flag}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-ink/60">
                      {f.defaultVal}
                    </td>
                    <td className="px-4 py-3 text-ink/80">{f.desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section id="config" className="scroll-mt-24 space-y-4">
          <h2 className="text-2xl font-black tracking-tight text-ink">
            Generated sero.config.json
          </h2>
          <pre className="overflow-x-auto border-2 border-ink bg-ink p-4 font-mono text-xs leading-relaxed text-paper shadow-[4px_4px_0_0_#ffb703]">
            <code>{sampleConfig}</code>
          </pre>
        </section>

        <section id="troubleshooting" className="scroll-mt-24 space-y-4">
          <h2 className="text-2xl font-black tracking-tight text-ink">
            Troubleshooting
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="border-2 border-ink bg-amber-100 p-4 shadow-[4px_4px_0_0_#0a0a0a]">
              <p className="font-mono text-xs font-black uppercase">
                Node.js Version
              </p>
              <p className="mt-1 text-xs font-bold text-ink/80">
                Requires Node.js 18 or higher. Run{" "}
                <code className="font-mono">node -v</code> to verify.
              </p>
            </div>
            <div className="border-2 border-ink bg-sky-100 p-4 shadow-[4px_4px_0_0_#0a0a0a]">
              <p className="font-mono text-xs font-black uppercase">
                Windows PowerShell
              </p>
              <p className="mt-1 text-xs font-bold text-ink/80">
                Stop <code className="font-mono">npm run dev</code> before
                installing new packages so Windows doesn&apos;t lock{" "}
                <code className="font-mono">node_modules</code>.
              </p>
            </div>
          </div>
        </section>
      </article>

      <Toc items={tocItems} />
    </div>
  );
}
