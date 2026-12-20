"use client";

import { useRef, useState } from "react";
import { MotionConfig, motion as fm } from "motion/react";
import { Check, Copy } from "lucide-react";
import type { SeroTheme } from "@/components/sero/l10n";
import { useDoodleContainer } from "@/components/sero/sketch/use-drawably";
import { PREVIEW_THEME_META, PREVIEW_THEME_OPTIONS } from "./preview-theme";

const noFlashScript = `// app/layout.tsx — place inside <head>
<script
  dangerouslySetInnerHTML={{
    __html: \`
      (function() {
        var saved = localStorage.getItem("sero-theme");
        var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        document.documentElement.dataset.theme = saved || (prefersDark ? "bold-dark" : "bold");
      })();
    \`,
  }}
/>`;

const reactToggleCode = `"use client";
import { useState } from "react";
import type { SeroTheme } from "@sero-ui/react";

export function useThemeToggle(initial: SeroTheme = "bold") {
  const [theme, setTheme] = useState<SeroTheme>(initial);

  const update = (next: SeroTheme) => {
    setTheme(next);
    document.documentElement.dataset.theme = next;
    localStorage.setItem("sero-theme", next);
  };

  return { theme, setTheme: update };
}`;

function CopyBlock({ title, code }: { title: string; code: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="border-2 border-ink bg-white shadow-[4px_4px_0_0_#0a0a0a]">
      <div className="flex items-center justify-between border-b-2 border-ink/15 bg-paper px-4 py-2">
        <span className="font-mono text-xs font-bold text-ink/70">{title}</span>
        <button
          type="button"
          onClick={async () => {
            await navigator.clipboard.writeText(code);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
          }}
          className="inline-flex items-center gap-1 border-2 border-ink bg-saffron px-2.5 py-0.5 font-mono text-[10px] font-black uppercase"
        >
          {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="overflow-x-auto bg-ink p-4 font-mono text-xs leading-relaxed text-paper">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export function DarkModeSandbox() {
  const [outerTheme, setOuterTheme] = useState<SeroTheme>("bold");
  const [innerTheme, setInnerTheme] = useState<SeroTheme>("doodle-dark");
  const innerCardRef = useRef<HTMLDivElement>(null);

  const outerMeta = PREVIEW_THEME_META[outerTheme];
  const innerMeta = PREVIEW_THEME_META[innerTheme];
  const innerIsDoodle =
    innerTheme === "doodle" || innerTheme === "doodle-dark";
  useDoodleContainer(innerCardRef, innerIsDoodle, innerTheme, { auto: true });

  return (
    <MotionConfig reducedMotion="user">
      <div className="space-y-12">
        {/* 1. Interactive Nested-Scope Sandbox */}
        <section id="sandbox" className="scroll-mt-24 space-y-4">
          <h2 className="text-2xl font-black tracking-tight text-ink">
            1. Interactive Nested-Scope Sandbox
          </h2>
          <p className="text-sm font-medium text-ink/75">
            Themes cascade purely via CSS variables on{" "}
            <code className="font-mono text-xs">data-theme</code>. Change the
            outer section and inner card independently:
          </p>

          <div className="flex flex-wrap gap-6 border-2 border-ink bg-paper p-4 shadow-[4px_4px_0_0_#0a0a0a]">
            <div className="space-y-1.5">
              <p className="font-mono text-[10px] font-black uppercase text-ink/60">
                Outer Section
              </p>
              <div className="flex flex-wrap border-2 border-ink bg-white">
                {PREVIEW_THEME_OPTIONS.map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => setOuterTheme(opt.key)}
                    className={`px-2.5 py-1 font-mono text-[10px] font-bold uppercase ${
                      outerTheme === opt.key ? "bg-ink text-white" : "text-ink/70"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <p className="font-mono text-[10px] font-black uppercase text-ink/60">
                Inner Nested Card
              </p>
              <div className="flex flex-wrap border-2 border-ink bg-white">
                {PREVIEW_THEME_OPTIONS.map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => setInnerTheme(opt.key)}
                    className={`px-2.5 py-1 font-mono text-[10px] font-bold uppercase ${
                      innerTheme === opt.key ? "bg-saffron text-ink" : "text-ink/70"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div
            data-theme={outerTheme}
            style={{ backgroundColor: outerMeta.canvas, color: outerMeta.ink }}
            className="sero-preview-root border-2 border-ink p-6 shadow-[5px_5px_0_0_#0a0a0a] transition-colors duration-200"
          >
            <p className="font-mono text-[10px] font-black uppercase opacity-70">
              Outer: data-theme=&quot;{outerTheme}&quot;
            </p>
            <p className="mt-1 text-base font-black">
              Parent Section ({outerMeta.label})
            </p>

            <fm.div
              ref={innerCardRef}
              key={innerTheme}
              data-doodle="card"
              initial={{ opacity: 0.85, y: 8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 380, damping: 24 }}
              data-theme={innerTheme}
              style={{
                backgroundColor: innerMeta.surface,
                color: innerMeta.ink,
                borderRadius: "var(--sero-radius-card)",
                boxShadow: "var(--sero-shadow-card)",
              }}
              className="mt-4 max-w-md border-2 border-current p-5"
            >
              <p className="font-mono text-[10px] font-black uppercase opacity-70">
                Inner: data-theme=&quot;{innerTheme}&quot;
              </p>
              <p className="mt-1 text-sm font-black">
                Scoped {innerMeta.label} Card
              </p>
              <button
                type="button"
                style={{
                  backgroundColor: "var(--sero-accent)",
                  color: "var(--sero-accent-fg)",
                  borderRadius: "var(--sero-radius-control)",
                }}
                className="mt-3 border-2 border-current px-3.5 py-1.5 text-xs font-black"
              >
                Scoped CTA
              </button>
            </fm.div>
          </div>
        </section>

        {/* 2. All 6 Themes Matrix */}
        <section id="matrix" className="scroll-mt-24 space-y-4">
          <h2 className="text-2xl font-black tracking-tight text-ink">
            2. All 6 Themes Side-by-Side
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PREVIEW_THEME_OPTIONS.map((opt) => {
              const m = PREVIEW_THEME_META[opt.key];
              return (
                <fm.div
                  key={opt.key}
                  whileHover={{ y: -4 }}
                  data-theme={opt.key}
                  style={{ backgroundColor: m.canvas, color: m.ink }}
                  className="border-2 border-ink p-4 shadow-[4px_4px_0_0_#0a0a0a]"
                >
                  <p className="font-mono text-[10px] font-black uppercase opacity-70">
                    {opt.key}
                  </p>
                  <p className="mt-1 text-sm font-black">{m.label}</p>
                  <p className="mt-0.5 text-xs opacity-75">{m.name}</p>
                  <span
                    style={{
                      backgroundColor: "var(--sero-accent)",
                      color: "var(--sero-accent-fg)",
                      borderRadius: "var(--sero-radius-control)",
                    }}
                    className="mt-3 inline-block border-2 border-current px-2.5 py-1 font-mono text-[10px] font-black"
                  >
                    {m.appearance}
                  </span>
                </fm.div>
              );
            })}
          </div>
        </section>

        {/* 3. Zero-Flash Persistence */}
        <section id="persistence" className="scroll-mt-24 space-y-4">
          <h2 className="text-2xl font-black tracking-tight text-ink">
            3. Zero-Flash Persistence &amp; React Hook
          </h2>
          <div className="space-y-4">
            <CopyBlock title="app/layout.tsx (Zero-Flash Script)" code={noFlashScript} />
            <CopyBlock title="useThemeToggle.ts (React State + localStorage)" code={reactToggleCode} />
          </div>
        </section>
      </div>
    </MotionConfig>
  );
}
