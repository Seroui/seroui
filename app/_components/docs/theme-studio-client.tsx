"use client";

import { useRef, useState } from "react";
import { MotionConfig, motion as fm } from "motion/react";
import { Check, Copy, RotateCcw, Sparkles, TrendingUp } from "lucide-react";
import type { SeroTheme } from "@/components/sero/l10n";
import { useDoodleContainer } from "@/components/sero/sketch/use-drawably";
import { PREVIEW_THEME_META, PREVIEW_THEME_OPTIONS } from "./preview-theme";

const PALETTES = [
  { name: "Ceylon Saffron", hex: "#ffb703" },
  { name: "Colombo Sky", hex: "#38bdf8" },
  { name: "Tea Estate", hex: "#34d399" },
  { name: "Kandy Rose", hex: "#fb7185" },
  { name: "Violet", hex: "#a78bfa" },
  { name: "Galle Coral", hex: "#fb923c" },
];

export function ThemeStudioClient() {
  const [theme, setTheme] = useState<SeroTheme>("bold");
  const [accent, setAccent] = useState("#ffb703");
  const [borderW, setBorderW] = useState(2);
  const [shadowPx, setShadowPx] = useState(4);
  const [radiusMode, setRadiusMode] = useState<"0px" | "8px" | "16px" | "sketch">("0px");
  const [exportTab, setExportTab] = useState<"css" | "md">("css");
  const [copied, setCopied] = useState(false);
  const [liked, setLiked] = useState(false);
  const playgroundRef = useRef<HTMLDivElement>(null);

  const meta = PREVIEW_THEME_META[theme];
  const isDark = meta.appearance === "Dark";
  const isDoodle = theme === "doodle" || theme === "doodle-dark";
  useDoodleContainer(playgroundRef, isDoodle, `${theme}-${borderW}-${radiusMode}`);

  const resolvedRadius =
    radiusMode === "sketch"
      ? "255px 15px 225px 15px / 15px 225px 15px 255px"
      : radiusMode;

  const shadowVal =
    shadowPx === 0
      ? "none"
      : `${shadowPx}px ${shadowPx}px 0 0 ${isDark ? "#000000" : "#14110f"}`;

  const cssOutput = `/* Add to app/globals.css */
[data-theme="${theme}"] {
  --sero-bg-canvas: ${meta.canvas};
  --sero-bg-surface: ${meta.surface};
  --sero-fg-primary: ${meta.ink};
  --sero-accent: ${accent};
  --sero-border-width: ${borderW}px;
  --sero-radius-control: ${resolvedRadius};
  --sero-shadow-card: ${shadowVal};
}`;

  const mdOutput = `# Custom Sero UI Theme (${meta.label})
- Base: \`data-theme="${theme}"\` (${meta.appearance})
- Accent: \`${accent}\`
- Border: \`${borderW}px\`, Shadow: \`${shadowVal}\`, Radius: \`${resolvedRadius}\``;

  const activeExport = exportTab === "css" ? cssOutput : mdOutput;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(activeExport);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const resetDefaults = () => {
    setTheme("bold");
    setAccent("#ffb703");
    setBorderW(2);
    setShadowPx(4);
    setRadiusMode("0px");
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="space-y-8">
        {/* Control Panel */}
        <div className="space-y-5 border-2 border-ink bg-paper p-5 shadow-[5px_5px_0_0_#0a0a0a]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {PREVIEW_THEME_OPTIONS.map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => {
                    setTheme(opt.key);
                    if (opt.key === "doodle" || opt.key === "doodle-dark") setRadiusMode("sketch");
                    else if (opt.key === "clean" || opt.key === "clean-dark") setRadiusMode("8px");
                    else setRadiusMode("0px");
                  }}
                  className="relative border-2 border-ink px-3 py-1.5 font-mono text-xs font-black uppercase text-ink"
                >
                  {theme === opt.key && (
                    <fm.span
                      layoutId="studio-theme-pill"
                      transition={{ type: "spring", stiffness: 450, damping: 28 }}
                      className="absolute inset-0 bg-saffron"
                    />
                  )}
                  <span className="relative z-10">{opt.label}</span>
                </button>
              ))}
            </div>

            <fm.button
              type="button"
              whileTap={{ scale: 0.94 }}
              onClick={resetDefaults}
              className="inline-flex items-center gap-1.5 border-2 border-ink bg-white px-3 py-1.5 font-mono text-[11px] font-black uppercase shadow-[2px_2px_0_0_#0a0a0a]"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </fm.button>
          </div>

          <div className="grid gap-5 border-t-2 border-ink/15 pt-4 md:grid-cols-3">
            {/* Accent Palette + Picker */}
            <div className="space-y-2">
              <p className="font-mono text-[10px] font-black uppercase tracking-widest text-ink/60">
                Accent Palette ({accent})
              </p>
              <div className="flex flex-wrap items-center gap-2">
                {PALETTES.map((p) => (
                  <fm.button
                    key={p.name}
                    type="button"
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.9 }}
                    title={p.name}
                    aria-label={p.name}
                    onClick={() => setAccent(p.hex)}
                    style={{ backgroundColor: p.hex }}
                    className={`h-7 w-7 border-2 border-ink ${
                      accent === p.hex ? "shadow-[2px_2px_0_0_#0a0a0a] ring-2 ring-ink ring-offset-1" : ""
                    }`}
                  />
                ))}
                <input
                  type="color"
                  aria-label="Custom hex color"
                  value={accent}
                  onChange={(e) => setAccent(e.target.value)}
                  className="h-7 w-8 cursor-pointer border-2 border-ink bg-white p-0.5"
                />
              </div>
            </div>

            {/* Border & Shadow Sliders */}
            <div className="space-y-2">
              <p className="font-mono text-[10px] font-black uppercase tracking-widest text-ink/60">
                Border ({borderW}px) &amp; Shadow ({shadowPx}px)
              </p>
              <div className="flex items-center gap-3">
                <input
                  type="range"
                  min={1}
                  max={4}
                  value={borderW}
                  onChange={(e) => setBorderW(Number(e.target.value))}
                  className="w-full accent-ink"
                />
                <input
                  type="range"
                  min={0}
                  max={8}
                  value={shadowPx}
                  onChange={(e) => setShadowPx(Number(e.target.value))}
                  className="w-full accent-ink"
                />
              </div>
            </div>

            {/* Radius Presets */}
            <div className="space-y-2">
              <p className="font-mono text-[10px] font-black uppercase tracking-widest text-ink/60">
                Corner Geometry
              </p>
              <div className="flex border-2 border-ink bg-white">
                {(
                  [
                    { id: "0px", label: "Sharp" },
                    { id: "8px", label: "Soft" },
                    { id: "16px", label: "Round" },
                    { id: "sketch", label: "Sketch" },
                  ] as const
                ).map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setRadiusMode(r.id)}
                    className={`flex-1 py-1 font-mono text-[10px] font-black uppercase ${
                      radiusMode === r.id ? "bg-ink text-white" : "text-ink/70"
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Live Multi-Component Playground */}
        <div
          ref={playgroundRef}
          data-theme={theme}
          style={{
            backgroundColor: meta.canvas,
            color: meta.ink,
          }}
          className="sero-preview-root border-2 border-ink p-6 shadow-[6px_6px_0_0_#0a0a0a] transition-colors duration-200"
        >
          <div className="grid gap-5 md:grid-cols-2">
            {/* Interactive Action Card */}
            <fm.div
              data-doodle="card"
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 380, damping: 22 }}
              style={{
                backgroundColor: meta.surface,
                borderWidth: `${borderW}px`,
                borderColor: isDark ? "#e8dec8" : "#14110f",
                borderRadius: resolvedRadius,
                boxShadow: shadowVal,
              }}
              className="border p-5"
            >
              <div className="flex items-center justify-between">
                <span
                  style={{
                    backgroundColor: accent,
                    color: "#14110f",
                    borderRadius: resolvedRadius,
                  }}
                  className="inline-flex items-center gap-1 border-2 border-ink px-2 py-0.5 font-mono text-[10px] font-black uppercase"
                >
                  <Sparkles className="h-3 w-3" /> {meta.label}
                </span>
                <span className="font-mono text-[11px] font-bold opacity-60">
                  සිංහල · EN · தமிழ்
                </span>
              </div>
              <h3 className="mt-3 text-lg font-black">
                Build Bold Sri Lankan UI
              </h3>
              <p className="mt-1 text-xs font-bold opacity-75">
                ඔබේ වෙබ් අඩවියට ගැලපෙන වර්ණ සහ චලනයන් මෙතැනින් පරීක්ෂා කරන්න.
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <fm.button
                  type="button"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.94 }}
                  style={{
                    backgroundColor: accent,
                    color: "#14110f",
                    borderWidth: `${borderW}px`,
                    borderRadius: resolvedRadius,
                    boxShadow: shadowVal,
                  }}
                  className="border-ink px-4 py-2 text-xs font-black"
                >
                  Launch App
                </fm.button>
                <fm.button
                  type="button"
                  whileTap={{ scale: 0.94 }}
                  onClick={() => setLiked((l) => !l)}
                  style={{
                    borderWidth: `${borderW}px`,
                    borderRadius: resolvedRadius,
                  }}
                  className="border-current px-3.5 py-2 text-xs font-black"
                >
                  {liked ? "Saved ✓" : "Save"}
                </fm.button>
              </div>
            </fm.div>

            {/* KPI + Input Card */}
            <fm.div
              data-doodle="card"
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 380, damping: 22 }}
              style={{
                backgroundColor: meta.surface,
                borderWidth: `${borderW}px`,
                borderColor: isDark ? "#e8dec8" : "#14110f",
                borderRadius: resolvedRadius,
                boxShadow: shadowVal,
              }}
              className="flex flex-col justify-between border p-5"
            >
              <div>
                <p className="font-mono text-[10px] font-bold uppercase opacity-60">
                  Monthly Volume
                </p>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="text-2xl font-black">LKR 1.85M</span>
                  <span
                    style={{ backgroundColor: accent, color: "#14110f" }}
                    className="inline-flex items-center gap-0.5 border border-ink px-1.5 py-0.5 font-mono text-[10px] font-black"
                  >
                    <TrendingUp className="h-3 w-3" /> +24%
                  </span>
                </div>
              </div>

              <div className="mt-4 space-y-1.5">
                <label className="block font-mono text-[10px] font-bold uppercase opacity-70">
                  Quick Preview Input
                </label>
                <input
                  type="text"
                  defaultValue="Colombo, Sri Lanka"
                  style={{
                    borderWidth: `${borderW}px`,
                    borderRadius: resolvedRadius,
                    backgroundColor: meta.canvas,
                  }}
                  className="w-full border-current px-3 py-2 text-xs font-bold outline-none"
                />
              </div>
            </fm.div>
          </div>
        </div>

        {/* Export Box */}
        <div className="border-2 border-ink bg-white shadow-[4px_4px_0_0_#0a0a0a]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-ink/15 bg-paper px-4 py-2.5">
            <div className="flex border-2 border-ink bg-white">
              {(
                [
                  { id: "css", label: "CSS Tokens" },
                  { id: "md", label: "AI (.md)" },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setExportTab(t.id)}
                  className={`px-3 py-1 font-mono text-[11px] font-bold uppercase ${
                    exportTab === t.id ? "bg-ink text-white" : "text-ink/70"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 border-2 border-ink bg-saffron px-3 py-1 font-mono text-[11px] font-black uppercase"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
          <pre className="overflow-x-auto bg-ink p-4 font-mono text-xs leading-relaxed text-paper">
            <code>{activeExport}</code>
          </pre>
        </div>
      </div>
    </MotionConfig>
  );
}
