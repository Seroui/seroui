"use client";

import { useState, type ReactNode } from "react";
import { MotionConfig } from "motion/react";
import { Toc } from "./toc";
import {
  PreviewThemeCanvas,
  PreviewThemeSwitcher,
  applyPreviewThemeToCode,
} from "./preview-theme";
import type { SeroTheme } from "@/components/sero/l10n";

export type NavPropRow = {
  name: string;
  type: string;
  defaultVal: string;
  description: string;
};

export function NavDocTemplate({
  title,
  description,
  fileName,
  mdName,
  tsxCode,
  mdCode,
  propsList,
  renderPreview,
  category = "Navigation",
}: {
  title: string;
  description: string;
  fileName: string;
  mdName: string;
  tsxCode: (motion: boolean) => string;
  mdCode: (motion: boolean) => string;
  propsList: NavPropRow[];
  renderPreview: (motion: boolean) => ReactNode;
  category?: string;
}) {
  const [motion, setMotion] = useState(true);
  const [theme, setTheme] = useState<SeroTheme>("bold");
  const [tab, setTab] = useState<"tsx" | "md">("tsx");
  const [copied, setCopied] = useState(false);

  const activeContent = applyPreviewThemeToCode(
    tab === "tsx" ? tsxCode(motion) : mdCode(motion),
    theme,
    tab,
  );

  const handleCopy = async () => {
    await navigator.clipboard.writeText(activeContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const tocItems = [
    { id: "preview", label: "Preview" },
    { id: "usage", label: "Usage" },
    { id: "props", label: "Props" },
  ];

  return (
    <div className="flex flex-col gap-10 xl:flex-row xl:items-start">
      <article className="min-w-0 flex-1 space-y-12">
        <header className="space-y-4 border-b-2 border-ink/15 pb-8">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-ink/60">
            Components / {category}
          </p>
          <h1 className="text-4xl font-black tracking-tight text-ink sm:text-5xl">
            {title}
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-ink/75 sm:text-lg">
            {description}
          </p>
        </header>

        <section id="preview" className="scroll-mt-24 space-y-4">
          <h2 className="text-2xl font-black tracking-tight text-ink">
            Preview
          </h2>
          <div className="border-2 border-ink bg-white shadow-[4px_4px_0_0_#0a0a0a]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-ink/15 bg-paper px-4 py-3">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-ink/70">
                Interactive Preview
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <PreviewThemeSwitcher theme={theme} onChange={setTheme} />
                <div
                  role="group"
                  aria-label="Preview motion"
                  className="flex border-2 border-ink bg-white"
                >
                  {[
                    { label: "Motion On", value: true },
                    { label: "Off", value: false },
                  ].map((opt) => (
                    <button
                      key={opt.label}
                      type="button"
                      aria-pressed={motion === opt.value}
                      onClick={() => setMotion(opt.value)}
                      className={`px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider transition ${
                        motion === opt.value
                          ? "bg-saffron text-ink"
                          : "text-ink/70 hover:text-ink"
                      } ${!opt.value ? "border-l-2 border-ink" : ""}`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <MotionConfig reducedMotion={motion ? "user" : "always"}>
              <PreviewThemeCanvas theme={theme} className="p-6">
                {renderPreview(motion)}
              </PreviewThemeCanvas>
            </MotionConfig>
          </div>
        </section>

        <section id="usage" className="scroll-mt-24 space-y-4">
          <h2 className="text-2xl font-black tracking-tight text-ink">Usage</h2>
          <div className="border-2 border-ink bg-white shadow-[4px_4px_0_0_#0a0a0a]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-ink/15 bg-paper px-4 py-2.5">
              <div className="flex items-center gap-2">
                <div className="flex border-2 border-ink bg-white">
                  {(
                    [
                      { id: "tsx", label: "TSX" },
                      { id: "md", label: "AI (.md)" },
                    ] as const
                  ).map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTab(t.id)}
                      className={`px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase transition ${
                        tab === t.id
                          ? "bg-ink text-white"
                          : "text-ink/70 hover:text-ink"
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
                <span className="font-mono text-xs font-bold text-ink/60">
                  {tab === "tsx" ? fileName : mdName}
                </span>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="border-2 border-ink bg-saffron px-2.5 py-1 font-mono text-[11px] font-bold uppercase transition hover:brightness-95"
              >
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
            <pre className="overflow-x-auto bg-ink p-4 font-mono text-xs leading-relaxed text-paper">
              <code>{activeContent}</code>
            </pre>
          </div>
        </section>

        <section id="props" className="scroll-mt-24 space-y-4">
          <h2 className="text-2xl font-black tracking-tight text-ink">Props</h2>
          <div className="overflow-x-auto border-2 border-ink bg-white shadow-[4px_4px_0_0_#0a0a0a]">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b-2 border-ink bg-paper font-mono text-xs uppercase tracking-wider">
                  <th className="px-4 py-3 font-bold">Prop</th>
                  <th className="px-4 py-3 font-bold">Type</th>
                  <th className="px-4 py-3 font-bold">Default</th>
                  <th className="px-4 py-3 font-bold">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/15">
                {propsList.map((prop) => (
                  <tr key={prop.name}>
                    <td className="px-4 py-3 font-mono font-bold text-ink">
                      {prop.name}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-ink/80">
                      {prop.type}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-ink/60">
                      {prop.defaultVal}
                    </td>
                    <td className="px-4 py-3 text-ink/80">
                      {prop.description}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </article>
      <Toc items={tocItems} />
    </div>
  );
}
