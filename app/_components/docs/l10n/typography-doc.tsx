"use client";

import { useState } from "react";
import { RotateCcw } from "lucide-react";
import {
  IndicTextReveal,
  type IndicRevealVariant,
} from "@/components/sero/l10n";
import { splitGraphemes } from "@/lib/sero/l10n";
import { L10nDocShell } from "../l10n-doc-shell";
import { SinhalaSpecimen } from "../sinhala-specimen";

const SAMPLE_BY_LOCALE = {
  en: "Sri Lanka–first animated typography.",
  si: "ශ්‍රී ලංකාවේ නවීන වෙබ් අත්දැකීම.",
  ta: "ஸ்ரீ லங்காவின் நவீன இணைய அனுபவம்.",
};

const CONJUNCT_SAMPLE = {
  si: "ශ්‍රී ක්‍රම",
  ta: "ஸ்ரீ தமிழ்",
  en: "Sri Lanka",
};

export function TypographyDoc() {
  const [variant, setVariant] = useState<IndicRevealVariant>("rise");
  const [replay, setReplay] = useState(0);

  return (
    <L10nDocShell
      title="Sinhala, English & Tamil Type"
      description="Grapheme-safe Sinhala, English & Tamil text reveals powered by Intl.Segmenter + ZWJ conjunct preservation, paired with curated script fonts and safe vertical line-height guards."
      badges={["Intl.Segmenter", "Sinhala · English · Tamil", "WCAG 2.2"]}
      fileName="HeroHeading.tsx"
      defaultLocale="si"
      tsxCode={({ theme, locale, motion }) => `// <html lang="${locale}" data-theme="${theme}">
import { IndicTextReveal } from "@sero-ui/react";

export function HeroHeading() {
  return (
    <h1 className="text-3xl font-bold">
      <IndicTextReveal
        text="${SAMPLE_BY_LOCALE[locale]}"
        locale="${locale}"
        variant="${variant}"${motion ? "" : "\n        staggerMs={0}"}
      />
    </h1>
  );
}`}
      aiSkillMd={`# Sero UI — Sinhala, English & Tamil Typography Skill

## Non-Negotiable Rules
1. NEVER split Sinhala or Tamil strings with \`.split("")\`. Always use \`<IndicTextReveal>\` or \`splitGraphemes(text, locale)\`.
2. Always set \`lang="si"\` or \`lang="ta"\` so CSS applies \`line-height: 1.7\`, \`text-transform: none\`, and \`letter-spacing: normal\`.
3. Never use fixed heights with \`overflow-hidden\` on Sinhala/Tamil text containers.
4. Minimum UI font size for Sinhala & Tamil: \`14px\` (labels), \`16px\` (body).`}
      cliCommand={`npm install @sero-ui/react motion
# or add via registry
npx sero-ui add indic-text-reveal`}
      propsList={[
        {
          name: "text",
          type: "string",
          defaultVal: "—",
          description: "Sinhala, Tamil, or English string to animate safely.",
        },
        {
          name: "locale",
          type: '"en" | "si" | "ta"',
          defaultVal: '"si"',
          description: "Sets lang attribute and Intl.Segmenter locale rules.",
        },
        {
          name: "variant",
          type: '"rise" | "blur" | "word"',
          defaultVal: '"rise"',
          description: "Grapheme cluster rise, blur-fade, or word-level reveal.",
        },
        {
          name: "staggerMs",
          type: "number",
          defaultVal: "22",
          description: "Delay in milliseconds between consecutive grapheme clusters.",
        },
      ]}
      renderPreview={({ locale }) => {
        const sample = CONJUNCT_SAMPLE[locale];
        const brokenPieces = sample.split("");
        const safeClusters = splitGraphemes(sample, locale);

        return (
          <div className="space-y-6">
            {/* Reveal Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div
                role="group"
                aria-label="Reveal animation variant"
                style={{
                  borderWidth: "var(--sero-border-width)",
                  borderColor: "var(--sero-border-color)",
                  borderRadius: "var(--sero-radius-control)",
                  backgroundColor: "var(--sero-bg-surface)",
                }}
                className="inline-flex border p-1"
              >
                {(["rise", "blur", "word"] as const).map((v) => (
                  <button
                    key={v}
                    type="button"
                    aria-pressed={variant === v}
                    onClick={() => {
                      setVariant(v);
                      setReplay((r) => r + 1);
                    }}
                    style={
                      variant === v
                        ? {
                            backgroundColor: "var(--sero-accent)",
                            color: "var(--sero-accent-fg)",
                            borderRadius:
                              "calc(var(--sero-radius-control) * 0.65)",
                          }
                        : { color: "var(--sero-fg-primary)" }
                    }
                    className="px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider"
                  >
                    {v}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setReplay((r) => r + 1)}
                style={{
                  borderWidth: "var(--sero-border-width)",
                  borderColor: "var(--sero-border-color)",
                  borderRadius: "var(--sero-radius-control)",
                  backgroundColor: "var(--sero-bg-surface)",
                  color: "var(--sero-fg-primary)",
                  boxShadow: "var(--sero-shadow-control)",
                }}
                className="inline-flex items-center gap-1.5 border px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Replay
              </button>
            </div>

            {/* Live Reveal Card */}
            <div
              style={{
                borderWidth: "var(--sero-border-width)",
                borderColor: "var(--sero-border-color)",
                borderRadius: "var(--sero-radius-card)",
                backgroundColor: "var(--sero-bg-surface)",
                boxShadow: "var(--sero-shadow-card)",
              }}
              className="border p-6"
            >
              <IndicTextReveal
                key={`${locale}-${variant}-${replay}`}
                text={SAMPLE_BY_LOCALE[locale]}
                locale={locale}
                variant={variant}
                className="text-2xl font-bold sm:text-3xl"
              />
            </div>

            {/* Broken .split("") vs Sero UI Intl.Segmenter */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div
                style={{
                  borderWidth: "var(--sero-border-width)",
                  borderColor: "#dc2626",
                  borderRadius: "var(--sero-radius-card)",
                  backgroundColor: "var(--sero-bg-surface)",
                }}
                className="border p-4"
              >
                <p className="font-mono text-[10px] font-black uppercase tracking-widest text-red-600 dark:text-red-400">
                  ✗ Naive .split(&quot;&quot;) — {brokenPieces.length} broken units
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {brokenPieces.map((ch, i) => (
                    <span
                      key={i}
                      lang={locale}
                      style={{
                        borderColor: "var(--sero-border-color)",
                        backgroundColor: "var(--sero-bg-canvas)",
                      }}
                      className="inline-flex min-w-7 justify-center border px-1.5 py-0.5 text-sm font-bold"
                    >
                      {ch === " " ? "␣" : ch === "\u200D" ? "ZWJ" : ch}
                    </span>
                  ))}
                </div>
              </div>

              <div
                style={{
                  borderWidth: "var(--sero-border-width)",
                  borderColor: "var(--sero-border-color)",
                  borderRadius: "var(--sero-radius-card)",
                  backgroundColor: "var(--sero-bg-surface)",
                }}
                className="border p-4"
              >
                <p className="font-mono text-[10px] font-black uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
                  ✓ Sero UI splitGraphemes() — {safeClusters.length} intact clusters
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {safeClusters.map((cluster, i) => (
                    <span
                      key={i}
                      lang={locale}
                      style={{
                        borderColor: "var(--sero-border-color)",
                        backgroundColor: "var(--sero-accent)",
                        color: "var(--sero-accent-fg)",
                      }}
                      className="inline-flex min-w-7 justify-center border px-2 py-0.5 text-sm font-bold"
                    >
                      {cluster === " " ? "␣" : cluster}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      }}
      extraSections={
        <div className="space-y-4">
          <h2 className="text-2xl font-black tracking-tight text-ink">
            18-Font Sinhala &amp; Tamil Foundry Specimen
          </h2>
          <p className="text-sm leading-relaxed text-muted">
            Test all 10 Sinhala fonts (8 SIL-OFL Google Fonts + 2 local Unicode
            TrueType fonts) and 8 Tamil Google Fonts live, including custom text
            and conjunct rendering.
          </p>
          <SinhalaSpecimen />
        </div>
      }
    />
  );
}
