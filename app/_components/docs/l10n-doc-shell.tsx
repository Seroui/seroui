"use client";

import { useState, type ReactNode } from "react";
import { MotionConfig } from "motion/react";
import { Check, Copy } from "lucide-react";
import {
  SeroLocaleProvider,
  SeroThemeProvider,
  type SeroTheme,
} from "@/components/sero/l10n";
import type { SeroLocale } from "@/lib/sero/l10n";
import { Toc } from "./toc";

export type L10nPropRow = {
  name: string;
  type: string;
  defaultVal: string;
  description: string;
};

export type L10nPlaygroundState = {
  theme: SeroTheme;
  locale: SeroLocale;
  motion: boolean;
  setLocale: (next: SeroLocale) => void;
};

const THEME_OPTIONS: { key: SeroTheme; label: string }[] = [
  { key: "bold", label: "Bold" },
  { key: "clean", label: "Clean" },
  { key: "bold-dark", label: "Bold Dark" },
  { key: "clean-dark", label: "Clean Dark" },
];

const LOCALE_OPTIONS: { key: SeroLocale; label: string }[] = [
  { key: "en", label: "EN" },
  { key: "si", label: "සිං" },
  { key: "ta", label: "த" },
];

export function L10nDocShell({
  title,
  description,
  badges = [],
  fileName,
  tsxCode,
  aiSkillMd,
  cliCommand,
  propsList,
  renderPreview,
  extraSections,
  defaultLocale = "si",
}: {
  title: string;
  description: string;
  badges?: string[];
  fileName: string;
  tsxCode: (state: { theme: SeroTheme; locale: SeroLocale; motion: boolean }) => string;
  aiSkillMd: string;
  cliCommand: string;
  propsList: L10nPropRow[];
  renderPreview: (state: L10nPlaygroundState) => ReactNode;
  extraSections?: ReactNode;
  defaultLocale?: SeroLocale;
}) {
  const [theme, setTheme] = useState<SeroTheme>("bold");
  const [locale, setLocale] = useState<SeroLocale>(defaultLocale);
  const [motion, setMotion] = useState(true);
  const [codeTab, setCodeTab] = useState<"tsx" | "md" | "cli">("tsx");
  const [copied, setCopied] = useState(false);

  const activeCode =
    codeTab === "tsx"
      ? tsxCode({ theme, locale, motion })
      : codeTab === "md"
        ? aiSkillMd
        : cliCommand;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(activeCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const tocItems = [
    { id: "preview", label: "Interactive Preview" },
    ...(extraSections ? [{ id: "details", label: "Deep Dive" }] : []),
    { id: "usage", label: "Usage & AI Skill" },
    ...(propsList.length > 0 ? [{ id: "props", label: "Props" }] : []),
  ];

  return (
    <div className="flex flex-col gap-10 xl:flex-row xl:items-start">
      <article className="min-w-0 flex-1 space-y-12">
        <header className="space-y-4 border-b-2 border-ink/15 pb-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="border-2 border-ink bg-saffron px-2 py-0.5 font-mono text-[10px] font-black uppercase tracking-widest text-ink">
              Sri Lankan Localization
            </span>
            {badges.map((badge) => (
              <span
                key={badge}
                className="border-2 border-ink bg-white px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest text-ink"
              >
                {badge}
              </span>
            ))}
          </div>
          <h1 className="text-4xl font-black tracking-tight text-ink sm:text-5xl">
            {title}
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {description}
          </p>
        </header>

        {/* Live 4-Theme + Tri-Lingual + Motion Playground */}
        <section id="preview" className="scroll-mt-24 space-y-4">
          <h2 className="text-2xl font-black tracking-tight text-ink">
            Interactive Preview
          </h2>

          <div className="border-2 border-ink bg-white shadow-[6px_6px_0_0_#0a0a0a]">
            {/* Playground Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-ink bg-paper px-4 py-3">
              {/* Theme Switcher */}
              <div
                role="group"
                aria-label="Preview theme"
                className="flex flex-wrap border-2 border-ink bg-white"
              >
                {THEME_OPTIONS.map((opt, idx) => (
                  <button
                    key={opt.key}
                    type="button"
                    aria-pressed={theme === opt.key}
                    onClick={() => setTheme(opt.key)}
                    className={`px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider transition ${
                      theme === opt.key
                        ? "bg-ink text-paper"
                        : "text-ink/75 hover:bg-paper hover:text-ink"
                    } ${idx > 0 ? "border-l-2 border-ink" : ""}`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {/* Script Switcher */}
                <div
                  role="group"
                  aria-label="Preview script"
                  className="flex border-2 border-ink bg-white"
                >
                  {LOCALE_OPTIONS.map((opt, idx) => (
                    <button
                      key={opt.key}
                      type="button"
                      lang={opt.key}
                      aria-pressed={locale === opt.key}
                      onClick={() => setLocale(opt.key)}
                      className={`px-2.5 py-1 text-xs font-bold transition ${
                        locale === opt.key
                          ? "bg-emerald-300 text-ink"
                          : "text-ink/75 hover:bg-paper hover:text-ink"
                      } ${idx > 0 ? "border-l-2 border-ink" : ""}`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                {/* Motion Toggle */}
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
                          : "text-ink/75 hover:bg-paper hover:text-ink"
                      } ${!opt.value ? "border-l-2 border-ink" : ""}`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Live Themed Canvas */}
            <SeroThemeProvider theme={theme}>
              <SeroLocaleProvider locale={locale} onLocaleChange={setLocale}>
                <MotionConfig reducedMotion={motion ? "user" : "always"}>
                  <div
                    data-theme={theme}
                    style={{
                      backgroundColor: "var(--sero-bg-canvas)",
                      color: "var(--sero-fg-primary)",
                    }}
                    className="p-6 transition-colors duration-200"
                  >
                    {renderPreview({ theme, locale, motion, setLocale })}
                  </div>
                </MotionConfig>
              </SeroLocaleProvider>
            </SeroThemeProvider>
          </div>
        </section>

        {extraSections && (
          <section id="details" className="scroll-mt-24 space-y-6">
            {extraSections}
          </section>
        )}

        {/* Usage, AI Skill & CLI */}
        <section id="usage" className="scroll-mt-24 space-y-4">
          <h2 className="text-2xl font-black tracking-tight text-ink">
            Usage &amp; AI Skill
          </h2>
          <div className="border-2 border-ink bg-white shadow-[4px_4px_0_0_#0a0a0a]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-ink/15 bg-paper px-4 py-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <div className="flex border-2 border-ink bg-white">
                  {(
                    [
                      { id: "tsx", label: "TSX" },
                      { id: "md", label: "AI Skill (.md)" },
                      { id: "cli", label: "Install / CLI" },
                    ] as const
                  ).map((t, idx) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setCodeTab(t.id)}
                      className={`px-2.5 py-1 font-mono text-[11px] font-bold uppercase transition ${
                        codeTab === t.id
                          ? "bg-ink text-white"
                          : "text-ink/70 hover:text-ink"
                      } ${idx > 0 ? "border-l-2 border-ink" : ""}`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
                <span className="font-mono text-xs font-bold text-ink/60">
                  {codeTab === "tsx"
                    ? fileName
                    : codeTab === "md"
                      ? "SKILL.md"
                      : "terminal"}
                </span>
              </div>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 border-2 border-ink bg-saffron px-2.5 py-1 font-mono text-[11px] font-bold uppercase transition hover:brightness-95"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>

            <pre className="overflow-x-auto bg-ink p-4 font-mono text-xs leading-relaxed text-paper">
              <code>{activeCode}</code>
            </pre>
          </div>
        </section>

        {/* Props Table */}
        {propsList.length > 0 && (
          <section id="props" className="scroll-mt-24 space-y-4">
            <h2 className="text-2xl font-black tracking-tight text-ink">
              Props
            </h2>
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
        )}
      </article>

      <Toc items={tocItems} />
    </div>
  );
}
