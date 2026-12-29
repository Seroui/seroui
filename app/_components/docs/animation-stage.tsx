"use client";

import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, MotionConfig, motion as m } from "motion/react";
import {
  Check,
  Code2,
  Copy,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import type { SeroTheme } from "@/components/sero/l10n";
import {
  PreviewThemeCanvas,
  PreviewThemeSwitcher,
  applyPreviewThemeToCode,
} from "./preview-theme";
import type { NavPropRow } from "./nav-doc-template";

export type StageRenderArgs = {
  replayKey: number;
  playing: boolean;
  theme: SeroTheme;
  fullscreen: boolean;
};

export type StageCodeArgs = {
  playing: boolean;
  theme: SeroTheme;
};

export type AnimationStageSpec = {
  id: string;
  title: string;
  badge: string;
  subtitle: string;
  interactionHint: string;
  defaultPlaying?: boolean;
  supportsContinuous?: boolean;
  minHeightClass?: string;
  controls?: (args: {
    theme: SeroTheme;
    replay: () => void;
  }) => ReactNode;
  renderStage: (args: StageRenderArgs) => ReactNode;
  tsxCode: string | ((args: StageCodeArgs) => string);
  mdCode: string | ((args: StageCodeArgs) => string);
  fileName: string;
};

export type AnimationCategoryConfig = {
  slug: string;
  title: string;
  eyebrow: string;
  description: string;
  highlights: string[];
  stages: AnimationStageSpec[];
  propsList: NavPropRow[];
};

function StageCard({
  spec,
  globalTheme,
}: {
  spec: AnimationStageSpec;
  globalTheme: SeroTheme;
}) {
  const [themeOverride, setThemeOverride] = useState<{
    base: SeroTheme;
    value: SeroTheme;
  } | null>(null);
  const theme =
    themeOverride?.base === globalTheme ? themeOverride.value : globalTheme;
  const setLocalTheme = (next: SeroTheme) =>
    setThemeOverride({ base: globalTheme, value: next });

  const [replayKey, setReplayKey] = useState(0);
  const [playing, setPlaying] = useState(spec.defaultPlaying ?? true);
  const [showCode, setShowCode] = useState(false);
  const [codeTab, setCodeTab] = useState<"tsx" | "md">("tsx");
  const [copied, setCopied] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);

  useEffect(() => {
    if (!fullscreen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFullscreen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [fullscreen]);

  const replay = () => setReplayKey((k) => k + 1);

  const resolvedTsx =
    typeof spec.tsxCode === "function"
      ? spec.tsxCode({ playing, theme })
      : spec.tsxCode;
  const resolvedMd =
    typeof spec.mdCode === "function"
      ? spec.mdCode({ playing, theme })
      : spec.mdCode;

  const formattedCode = applyPreviewThemeToCode(
    codeTab === "tsx" ? resolvedTsx : resolvedMd,
    theme,
    codeTab,
  );

  const handleCopy = async () => {
    await navigator.clipboard.writeText(formattedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const renderCanvas = (isFull: boolean) => (
    <MotionConfig reducedMotion="user">
      <PreviewThemeCanvas
        theme={theme}
        className={`relative w-full overflow-hidden ${
          isFull
            ? "min-h-[calc(88vh-4.5rem)]"
            : (spec.minHeightClass ?? "min-h-[420px] sm:min-h-[460px]")
        }`}
      >
        {spec.renderStage({
          replayKey,
          playing,
          theme,
          fullscreen: isFull,
        })}
      </PreviewThemeCanvas>
    </MotionConfig>
  );

  return (
    <section
      id={spec.id}
      className="scroll-mt-24 border-2 border-ink bg-white shadow-[6px_6px_0_0_#0a0a0a]"
    >
      {/* Subordinate Compact Stage Header */}
      <div className="sero-preview-chrome flex flex-wrap items-center justify-between gap-3 border-b-2 border-ink/15 bg-paper px-4 py-2.5">
        <div className="flex min-w-0 flex-wrap items-center gap-2.5">
          <span className="border border-ink bg-saffron px-2 py-0.5 font-mono text-[10px] font-black uppercase tracking-wider text-ink">
            {spec.badge}
          </span>
          <h2 className="truncate text-base font-black tracking-tight text-ink sm:text-lg">
            {spec.title}
          </h2>
          <span className="hidden font-mono text-[11px] font-semibold text-ink/55 md:inline">
            · {spec.interactionHint}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={replay}
            title="Replay animation"
            className="inline-flex h-7 items-center gap-1 border-2 border-ink bg-white px-2.5 font-mono text-[10px] font-black uppercase text-ink transition hover:bg-saffron active:translate-x-[1px] active:translate-y-[1px]"
          >
            <RotateCcw className="h-3 w-3" />
            Replay
          </button>

          {spec.supportsContinuous !== false && (
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-pressed={playing}
              title={playing ? "Pause continuous motion" : "Resume continuous motion"}
              className={`inline-flex h-7 items-center gap-1 border-2 border-ink px-2.5 font-mono text-[10px] font-black uppercase text-ink transition ${
                playing ? "bg-emerald-300" : "bg-white hover:bg-paper"
              }`}
            >
              {playing ? (
                <>
                  <Pause className="h-3 w-3" /> Live
                </>
              ) : (
                <>
                  <Play className="h-3 w-3" /> Paused
                </>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={() => setShowCode((s) => !s)}
            aria-expanded={showCode}
            className={`inline-flex h-7 items-center gap-1 border-2 border-ink px-2.5 font-mono text-[10px] font-black uppercase transition ${
              showCode
                ? "bg-ink text-paper"
                : "bg-white text-ink hover:bg-paper"
            }`}
          >
            <Code2 className="h-3 w-3" />
            Code
          </button>

          <button
            type="button"
            onClick={() => setFullscreen(true)}
            title="Expand full stage preview"
            aria-label={`Open ${spec.title} in full preview`}
            className="grid h-7 w-7 place-items-center border-2 border-ink bg-white text-ink transition hover:bg-saffron"
          >
            <Maximize2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Optional Slim Parameter Strip */}
      {spec.controls && (
        <div className="sero-preview-chrome flex flex-wrap items-center justify-between gap-3 border-b border-ink/15 bg-white px-4 py-2">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-wider text-ink/50">
              <SlidersHorizontal className="h-3 w-3" /> Controls
            </span>
            {spec.controls({ theme, replay })}
          </div>
          <p className="font-mono text-[10px] font-semibold text-ink/55 md:hidden">
            {spec.interactionHint}
          </p>
        </div>
      )}

      {/* Primary Large-Scale Animation Stage */}
      {renderCanvas(false)}

      {/* Subtle Caption + Local Theme Override Footer */}
      <div className="sero-preview-chrome flex flex-wrap items-center justify-between gap-2 border-t border-ink/15 bg-paper/70 px-4 py-2">
        <p className="text-xs font-semibold text-ink/70">{spec.subtitle}</p>
        <PreviewThemeSwitcher
          theme={theme}
          onChange={setLocalTheme}
          ariaLabel={`${spec.title} preview theme`}
        />
      </div>

      {/* Collapsible Synchronized Code & AI Skill Drawer */}
      <AnimatePresence initial={false}>
        {showCode && (
          <m.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t-2 border-ink"
          >
            <div className="sero-preview-chrome flex flex-wrap items-center justify-between gap-2 border-b border-ink/20 bg-paper px-4 py-2">
              <div className="flex items-center gap-2">
                <div className="inline-flex border-2 border-ink bg-white">
                  {(
                    [
                      { id: "tsx", label: "TSX" },
                      { id: "md", label: "AI (.md)" },
                    ] as const
                  ).map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setCodeTab(t.id)}
                      className={`px-2.5 py-0.5 font-mono text-[10px] font-black uppercase transition ${
                        codeTab === t.id
                          ? "bg-ink text-white"
                          : "text-ink/70 hover:text-ink"
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
                <span className="font-mono text-xs font-bold text-ink/60">
                  {codeTab === "tsx"
                    ? spec.fileName
                    : spec.fileName.replace(/\.tsx$/, ".md").toLowerCase()}
                </span>
              </div>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 border-2 border-ink bg-saffron px-2.5 py-1 font-mono text-[10px] font-black uppercase text-ink transition hover:brightness-95"
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3" /> Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" /> Copy
                  </>
                )}
              </button>
            </div>
            <pre className="max-h-96 overflow-auto bg-[#0d0d0d] p-4 font-mono text-xs leading-relaxed text-[#f5f1e8]">
              <code>{formattedCode}</code>
            </pre>
          </m.div>
        )}
      </AnimatePresence>

      {/* Full-Screen Cinema Preview Modal */}
      <AnimatePresence>
        {fullscreen && (
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${spec.title} full preview`}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/80 p-3 backdrop-blur-sm sm:p-6"
          >
            <m.div
              initial={{ scale: 0.95, y: 12 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 8 }}
              transition={{ type: "spring", stiffness: 360, damping: 28 }}
              className="flex max-h-[94vh] w-full max-w-7xl flex-col overflow-hidden border-2 border-ink bg-white shadow-[10px_10px_0_0_#ffb703]"
            >
              <div className="sero-preview-chrome flex flex-wrap items-center justify-between gap-3 border-b-2 border-ink bg-paper px-4 py-2.5">
                <div className="flex items-center gap-2.5">
                  <span className="border border-ink bg-saffron px-2 py-0.5 font-mono text-[10px] font-black uppercase text-ink">
                    Cinema Stage
                  </span>
                  <h3 className="text-base font-black text-ink">{spec.title}</h3>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <PreviewThemeSwitcher theme={theme} onChange={setLocalTheme} />
                  <button
                    type="button"
                    onClick={replay}
                    className="inline-flex h-7 items-center gap-1 border-2 border-ink bg-white px-2.5 font-mono text-[10px] font-black uppercase text-ink hover:bg-saffron"
                  >
                    <RotateCcw className="h-3 w-3" /> Replay
                  </button>
                  {spec.supportsContinuous !== false && (
                    <button
                      type="button"
                      onClick={() => setPlaying((p) => !p)}
                      className={`inline-flex h-7 items-center gap-1 border-2 border-ink px-2.5 font-mono text-[10px] font-black uppercase text-ink ${
                        playing ? "bg-emerald-300" : "bg-white"
                      }`}
                    >
                      {playing ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                      {playing ? "Live" : "Paused"}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setFullscreen(false)}
                    aria-label="Exit full preview"
                    className="inline-flex h-7 items-center gap-1 border-2 border-ink bg-rose-300 px-2.5 font-mono text-[10px] font-black uppercase text-ink hover:bg-rose-400"
                  >
                    <Minimize2 className="h-3 w-3" /> Close
                  </button>
                </div>
              </div>

              {spec.controls && (
                <div className="sero-preview-chrome flex flex-wrap items-center gap-2.5 border-b border-ink/15 bg-white px-4 py-2">
                  {spec.controls({ theme, replay })}
                </div>
              )}

              <div className="flex-1 overflow-auto">{renderCanvas(true)}</div>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export function AnimationCategoryPage({
  config,
}: {
  config: AnimationCategoryConfig;
}) {
  const [globalTheme, setGlobalTheme] = useState<SeroTheme>("bold");

  return (
    <div className="space-y-10">
      {/* Editorial Motion Header — Full Width for Maximum Stage Impact */}
      <header className="space-y-5 border-b-2 border-ink/15 pb-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="inline-flex items-center gap-2 font-mono text-xs font-black uppercase tracking-widest text-ink/65">
            <Sparkles className="h-3.5 w-3.5 text-ink" />
            Components / Animations / {config.eyebrow}
          </p>
        </div>

        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="space-y-3">
            <h1 className="text-4xl font-black tracking-tight text-ink sm:text-5xl">
              {config.title}
            </h1>
            <p className="max-w-3xl text-base leading-relaxed text-ink/75 sm:text-lg">
              {config.description}
            </p>
          </div>

          <div className="space-y-1.5">
            <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-ink/55">
              All Stages Theme
            </p>
            <PreviewThemeSwitcher
              theme={globalTheme}
              onChange={setGlobalTheme}
              ariaLabel="Global animation playground theme"
            />
          </div>
        </div>

        {/* Quick Stage Jump Bar */}
        <nav
          aria-label="Animation stages on this page"
          className="flex flex-wrap items-center gap-2 pt-1"
        >
          {config.stages.map((st, idx) => (
            <a
              key={st.id}
              href={`#${st.id}`}
              className="inline-flex items-center gap-1.5 border-2 border-ink bg-white px-3 py-1 font-mono text-[11px] font-bold text-ink shadow-[2px_2px_0_0_#0a0a0a] transition hover:-translate-y-0.5 hover:bg-saffron"
            >
              <span className="text-ink/50">0{idx + 1}</span>
              <span>{st.title}</span>
            </a>
          ))}
          <a
            href="#props"
            className="inline-flex items-center gap-1 border-2 border-ink/30 bg-paper px-2.5 py-1 font-mono text-[11px] font-bold text-ink/75 transition hover:border-ink hover:text-ink"
          >
            Props API
          </a>
        </nav>
      </header>

      {/* Large-Scale Interactive Stages */}
      <div className="space-y-12">
        {config.stages.map((spec) => (
          <StageCard
            key={spec.id}
            spec={spec}
            globalTheme={globalTheme}
          />
        ))}
      </div>

      {/* Props Reference Table */}
      <section id="props" className="scroll-mt-24 space-y-4 pt-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-2xl font-black tracking-tight text-ink">
            Shared Motion Props
          </h2>
          <span className="font-mono text-xs font-bold text-ink/55">
            import from &quot;sero-ui/motion&quot;
          </span>
        </div>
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
              {config.propsList.map((prop) => (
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
                  <td className="px-4 py-3 text-ink/80">{prop.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
