"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion as m } from "motion/react";
import { Film, RefreshCw, Sparkles } from "lucide-react";
import { useStageActive } from "./shared";

/* -------------------------------------------------------------------------- */
/* 1. Cinematic Multi-Mask, Liquid & Displacement Image Transition Studio     */
/* -------------------------------------------------------------------------- */

const MEDIA_SLIDES = [
  {
    title: "Galle Limestone Arch",
    tag: "FRAME 01",
    src: "/images/landing/galle-fort.jpg",
  },
  {
    title: "Highland Tea Canopy",
    tag: "FRAME 02",
    src: "/images/landing/ceylon-tea.jpg",
  },
  {
    title: "Kandy Heritage Loom",
    tag: "FRAME 03",
    src: "/images/landing/kandy-handloom.jpg",
  },
  {
    title: "Galle Kiln Glaze",
    tag: "FRAME 04",
    src: "/images/landing/galle-ceramic.jpg",
  },
] as const;

export function CinematicImageTransitionStudio({
  effect = "shutter",
  playing = true,
}: {
  effect?: "shutter" | "liquid" | "displacement" | "depth3d";
  playing?: boolean;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const active = useStageActive(stageRef, playing);
  const dispId = useId().replace(/:/g, "");
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (!active) return;
    const id = window.setInterval(() => {
      setIdx((i) => (i + 1) % MEDIA_SLIDES.length);
    }, 3100);
    return () => window.clearInterval(id);
  }, [active]);

  const current = MEDIA_SLIDES[idx];

  return (
    <div
      ref={stageRef}
      style={{ perspective: 1200 }}
      className="relative flex min-h-[460px] w-full flex-col justify-between gap-4 p-5 sm:p-8"
    >
      {/* SVG Liquid Displacement Filter */}
      <svg aria-hidden className="pointer-events-none absolute h-0 w-0">
        <defs>
          <filter id={`media-disp-${dispId}`}>
            <feTurbulence
              type="turbulence"
              baseFrequency="0.02 0.05"
              numOctaves="2"
              seed={idx + 3}
              result="turb"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="turb"
              scale="38"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* Main Cinema Stage */}
      <div
        onClick={() => setIdx((i) => (i + 1) % MEDIA_SLIDES.length)}
        className="relative aspect-[16/8.5] min-h-[300px] w-full flex-1 cursor-pointer overflow-hidden border-4 border-ink bg-ink shadow-[8px_8px_0_0_#0a0a0a]"
      >
        <AnimatePresence mode={effect === "depth3d" ? "wait" : "sync"}>
          <m.div
            key={`${effect}-${current.src}`}
            initial={
              effect === "liquid"
                ? { clipPath: "circle(0% at 50% 50%)", scale: 1.16 }
                : effect === "depth3d"
                  ? { opacity: 0, rotateY: 38, z: -220, scale: 0.85 }
                  : effect === "displacement"
                    ? {
                        opacity: 0,
                        scale: 1.18,
                        filter: `url(#media-disp-${dispId})`,
                      }
                    : { clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)", scale: 1.1 }
            }
            animate={
              effect === "liquid"
                ? { clipPath: "circle(125% at 50% 50%)", scale: 1 }
                : effect === "depth3d"
                  ? { opacity: 1, rotateY: 0, z: 0, scale: 1 }
                  : effect === "displacement"
                    ? { opacity: 1, scale: 1, filter: "none" }
                    : {
                        clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
                        scale: 1,
                      }
            }
            exit={
              effect === "depth3d"
                ? { opacity: 0, rotateY: -38, z: -220, scale: 0.85 }
                : undefined
            }
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <img
              src={current.src}
              alt={current.title}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />

            {/* Multi-Slat Staggered Venetian Shutters in "shutter" mode */}
            {effect === "shutter" && (
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 grid grid-cols-6"
              >
                {[0, 1, 2, 3, 4, 5].map((slat) => (
                  <m.div
                    key={slat}
                    initial={{ scaleY: 1 }}
                    animate={{ scaleY: 0 }}
                    transition={{
                      duration: 0.55,
                      delay: slat * 0.055,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    style={{ transformOrigin: slat % 2 === 0 ? "top" : "bottom" }}
                    className="h-full w-full bg-saffron"
                  />
                ))}
              </div>
            )}

            <div className="absolute inset-x-5 bottom-4 flex items-end justify-between gap-3 text-white">
              <div>
                <span className="inline-flex items-center gap-1 border border-ink bg-saffron px-2 py-0.5 font-mono text-[10px] font-black text-ink">
                  <Film className="h-3 w-3" /> {current.tag} · {effect.toUpperCase()}
                </span>
                <h3 className="mt-1.5 text-2xl font-black tracking-tight sm:text-4xl">
                  {current.title}
                </h3>
              </div>
              <span className="hidden font-mono text-xs font-bold text-white/80 sm:inline">
                CLICK FRAME TO ADVANCE →
              </span>
            </div>
          </m.div>
        </AnimatePresence>
      </div>

      {/* Filmstrip Sequence Selector */}
      <div className="grid grid-cols-4 gap-3">
        {MEDIA_SLIDES.map((s, i) => (
          <button
            key={s.tag}
            type="button"
            onClick={() => setIdx(i)}
            className={`relative overflow-hidden border-2 border-ink p-1.5 text-left transition ${
              i === idx
                ? "bg-saffron shadow-[3px_3px_0_0_#0a0a0a]"
                : "bg-white opacity-75 hover:opacity-100"
            }`}
          >
            <p className="truncate font-mono text-[10px] font-black text-ink">
              {s.tag}
            </p>
            <p className="truncate text-xs font-bold text-ink">{s.title}</p>
          </button>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Cinematic Full-Viewport Agency Page Preloader Sequence                  */
/* -------------------------------------------------------------------------- */

function PreloaderSequenceRun({
  active,
  splitAxis = "vertical",
  onRestart,
}: {
  active: boolean;
  splitAxis?: "vertical" | "horizontal";
  onRestart: () => void;
}) {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    if (!active && pct >= 100) return;
    if (pct < 100) {
      const t = window.setTimeout(() => {
        setPct((p) => Math.min(100, p + Math.ceil(3 + Math.random() * 9)));
      }, 65);
      return () => window.clearTimeout(t);
    }
    if (active) {
      const reset = window.setTimeout(onRestart, 2600);
      return () => window.clearTimeout(reset);
    }
  }, [pct, active, onRestart]);

  const unveiled = pct >= 100;

  return (
    <div className="relative flex h-[350px] w-full max-w-4xl flex-col justify-between overflow-hidden border-4 border-ink bg-paper p-6 shadow-[8px_8px_0_0_#0a0a0a] sm:p-10">
      {/* Revealed Page Hero Underneath */}
      <div className="flex items-center justify-between">
        <span className="border-2 border-ink bg-saffron px-2.5 py-0.5 font-mono text-xs font-black text-ink">
          SERO STUDIO
        </span>
        <button
          type="button"
          onClick={onRestart}
          className="inline-flex items-center gap-1 border-2 border-ink bg-white px-2.5 py-1 font-mono text-[10px] font-black uppercase text-ink hover:bg-lime"
        >
          <RefreshCw className="h-3 w-3" /> Run Preloader
        </button>
      </div>

      <div className="space-y-2">
        <span className="inline-flex items-center gap-1 font-mono text-xs font-black uppercase text-ink/60">
          <Sparkles className="h-3.5 w-3.5" /> DESTINATION INTERFACE READY
        </span>
        <h3 className="text-3xl font-black tracking-tight text-ink sm:text-5xl">
          CRAFTED FOR MOTION.
        </h3>
      </div>

      <div className="flex gap-3">
        <span className="border-2 border-ink bg-emerald-300 px-4 py-2 text-xs font-black text-ink shadow-[3px_3px_0_0_#0a0a0a]">
          Explore Components
        </span>
      </div>

      {/* Split-Curtain Agency Preloader Doors */}
      {splitAxis === "vertical" ? (
        <>
          <m.div
            aria-hidden
            animate={{ y: unveiled ? "-102%" : "0%" }}
            transition={{ duration: 0.78, ease: [0.76, 0, 0.24, 1] }}
            className="pointer-events-none absolute inset-x-0 top-0 z-20 flex h-1/2 items-end justify-between border-b-2 border-saffron/40 bg-[#0d0d0d] px-8 pb-3 text-white"
          >
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-amber-300">
              INITIALIZING MOTION ENGINE
            </span>
            <span className="font-mono text-5xl font-black tabular-nums text-saffron sm:text-7xl">
              {String(pct).padStart(3, "0")}%
            </span>
          </m.div>

          <m.div
            aria-hidden
            animate={{ y: unveiled ? "102%" : "0%" }}
            transition={{ duration: 0.78, ease: [0.76, 0, 0.24, 1] }}
            className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex h-1/2 flex-col justify-between bg-[#0d0d0d] px-8 py-4 text-white"
          >
            <div className="h-2 w-full overflow-hidden border border-white/30 bg-white/10">
              <div
                style={{ width: `${pct}%` }}
                className="h-full bg-saffron transition-[width] duration-75"
              />
            </div>
            <div className="flex justify-between font-mono text-[10px] uppercase text-white/55">
              <span>6 THEMES · SPRING 60FPS</span>
              <span>COLOMBO · LK</span>
            </div>
          </m.div>
        </>
      ) : (
        <>
          <m.div
            aria-hidden
            animate={{ x: unveiled ? "-102%" : "0%" }}
            transition={{ duration: 0.78, ease: [0.76, 0, 0.24, 1] }}
            className="pointer-events-none absolute inset-y-0 left-0 z-20 flex w-1/2 flex-col justify-between border-r-2 border-saffron/40 bg-[#0d0d0d] p-6 text-white"
          >
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-amber-300">
              LEFT SHUTTER
            </span>
            <span className="font-mono text-5xl font-black tabular-nums text-saffron sm:text-6xl">
              {String(pct).padStart(3, "0")}%
            </span>
          </m.div>

          <m.div
            aria-hidden
            animate={{ x: unveiled ? "102%" : "0%" }}
            transition={{ duration: 0.78, ease: [0.76, 0, 0.24, 1] }}
            className="pointer-events-none absolute inset-y-0 right-0 z-20 flex w-1/2 flex-col justify-between bg-[#0d0d0d] p-6 text-white"
          >
            <span className="text-right font-mono text-xs font-bold uppercase tracking-widest text-white/60">
              RIGHT SHUTTER
            </span>
            <div className="h-2 w-full overflow-hidden border border-white/30 bg-white/10">
              <div
                style={{ width: `${pct}%` }}
                className="h-full bg-saffron transition-[width] duration-75"
              />
            </div>
          </m.div>
        </>
      )}
    </div>
  );
}

export function CinematicPagePreloaderStage({
  playing = true,
  splitAxis = "vertical",
  replayKey = 0,
}: {
  playing?: boolean;
  splitAxis?: "vertical" | "horizontal";
  replayKey?: number;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const active = useStageActive(stageRef, playing);
  const [cycle, setCycle] = useState(0);

  return (
    <div
      ref={stageRef}
      className="relative flex min-h-[430px] w-full items-center justify-center overflow-hidden p-5 sm:p-8"
    >
      <PreloaderSequenceRun
        key={`${replayKey}-${cycle}-${splitAxis}`}
        active={active}
        splitAxis={splitAxis}
        onRestart={() => setCycle((c) => c + 1)}
      />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Expressive Loader Observatory: Orbital, Morphing, Liquid, Particle, Wave*/
/* -------------------------------------------------------------------------- */

const MORPH_SHAPES = [
  "50% 0%, 100% 50%, 50% 100%, 0% 50%",
  "15% 15%, 85% 15%, 85% 85%, 15% 85%",
  "50% 0%, 95% 35%, 78% 92%, 22% 92%, 5% 35%",
  "25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%",
];

export type LoaderSystemKind =
  | "all"
  | "orbital"
  | "morphing"
  | "liquid"
  | "particles"
  | "waveform";

export function ExpressiveLoadersObservatory({
  playing = true,
  focusSystem = "all",
}: {
  playing?: boolean;
  focusSystem?: LoaderSystemKind;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const active = useStageActive(stageRef, playing);
  const [shapeIdx, setShapeIdx] = useState(0);

  useEffect(() => {
    if (!active) return;
    const id = window.setInterval(() => {
      setShapeIdx((s) => (s + 1) % MORPH_SHAPES.length);
    }, 1100);
    return () => window.clearInterval(id);
  }, [active]);

  const show = (kind: Exclude<LoaderSystemKind, "all">) =>
    focusSystem === "all" || focusSystem === kind;

  return (
    <div
      ref={stageRef}
      className={`grid min-h-[450px] w-full gap-4 p-6 sm:p-8 ${
        focusSystem === "all"
          ? "sm:grid-cols-2 lg:grid-cols-5"
          : "mx-auto max-w-md grid-cols-1"
      }`}
    >
      {/* 1. Orbital Planetary Loader */}
      {show("orbital") && (
      <div className="flex flex-col items-center justify-between border-2 border-ink bg-white p-4 shadow-[4px_4px_0_0_#0a0a0a]">
        <span className="font-mono text-[10px] font-black uppercase text-ink/60">
          01 · ORBITAL
        </span>
        <div className="relative my-6 grid h-28 w-28 place-items-center">
          <span className="h-6 w-6 rounded-full border-2 border-ink bg-saffron shadow-[2px_2px_0_0_#0a0a0a]" />
          <m.div
            animate={active ? { rotate: 360 } : undefined}
            transition={{ repeat: Infinity, duration: 2.4, ease: "linear" }}
            className="absolute inset-1 rounded-full border-2 border-dashed border-ink/45"
          >
            <span className="absolute -top-2 left-1/2 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-ink bg-sky-400" />
          </m.div>
          <m.div
            animate={active ? { rotate: -360 } : undefined}
            transition={{ repeat: Infinity, duration: 3.6, ease: "linear" }}
            className="absolute inset-5 rounded-full border-2 border-ink/30"
          >
            <span className="absolute -bottom-2 left-1/2 h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2 border-ink bg-rose-400" />
          </m.div>
        </div>
        <p className="text-xs font-black text-ink">Planetary System</p>
      </div>
      )}

      {/* 2. Morphing Geometric Loader */}
      {show("morphing") && (
      <div className="flex flex-col items-center justify-between border-2 border-ink bg-white p-4 shadow-[4px_4px_0_0_#0a0a0a]">
        <span className="font-mono text-[10px] font-black uppercase text-ink/60">
          02 · MORPHING
        </span>
        <div className="relative my-6 grid h-28 w-28 place-items-center">
          <m.div
            animate={
              active
                ? {
                    clipPath: `polygon(${MORPH_SHAPES[shapeIdx]})`,
                    rotate: shapeIdx * 90,
                  }
                : undefined
            }
            transition={{ type: "spring", stiffness: 220, damping: 18 }}
            className="h-20 w-20 bg-violet-400 shadow-[4px_4px_0_0_#0a0a0a]"
          />
        </div>
        <p className="text-xs font-black text-ink">Polygon Morph</p>
      </div>
      )}

      {/* 3. Liquid Rising Vessel Loader */}
      {show("liquid") && (
      <div className="flex flex-col items-center justify-between border-2 border-ink bg-white p-4 shadow-[4px_4px_0_0_#0a0a0a]">
        <span className="font-mono text-[10px] font-black uppercase text-ink/60">
          03 · LIQUID FILL
        </span>
        <div className="relative my-6 h-28 w-24 overflow-hidden border-2 border-ink bg-paper">
          <m.div
            animate={active ? { y: ["85%", "12%", "85%"] } : undefined}
            transition={{ repeat: Infinity, duration: 4.2, ease: "easeInOut" }}
            className="absolute inset-0 bg-emerald-400"
          >
            <m.div
              animate={active ? { x: ["-50%", "0%"] } : undefined}
              transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
              className="absolute -top-3 left-0 h-4 w-[200%] rounded-full bg-emerald-300"
            />
          </m.div>
        </div>
        <p className="text-xs font-black text-ink">Sloshing Vessel</p>
      </div>
      )}

      {/* 4. Converging Particle Swarm Loader */}
      {show("particles") && (
      <div className="flex flex-col items-center justify-between border-2 border-ink bg-white p-4 shadow-[4px_4px_0_0_#0a0a0a]">
        <span className="font-mono text-[10px] font-black uppercase text-ink/60">
          04 · PARTICLES
        </span>
        <div className="relative my-6 grid h-28 w-28 place-items-center">
          {Array.from({ length: 8 }, (_, i) => {
            const ang = (i / 8) * Math.PI * 2;
            const tx = Math.cos(ang) * 38;
            const ty = Math.sin(ang) * 38;
            return (
              <m.span
                key={i}
                animate={
                  active
                    ? {
                        x: [0, tx, 0],
                        y: [0, ty, 0],
                        scale: [0.7, 1.2, 0.7],
                        rotate: [0, 180, 360],
                      }
                    : undefined
                }
                transition={{
                  repeat: Infinity,
                  duration: 2.1,
                  delay: i * 0.08,
                  ease: "easeInOut",
                }}
                className="absolute h-4 w-4 border-2 border-ink bg-saffron"
              />
            );
          })}
        </div>
        <p className="text-xs font-black text-ink">Swarm Regroup</p>
      </div>
      )}

      {/* 5. Multi-Layer Waveform Loader */}
      {show("waveform") && (
      <div className="flex flex-col items-center justify-between border-2 border-ink bg-white p-4 shadow-[4px_4px_0_0_#0a0a0a] sm:col-span-2 lg:col-span-1">
        <span className="font-mono text-[10px] font-black uppercase text-ink/60">
          05 · WAVEFORM
        </span>
        <div className="my-6 flex h-28 items-center gap-1.5">
          {[0, 1, 2, 3, 4, 5, 6].map((bar) => (
            <m.span
              key={bar}
              animate={
                active
                  ? {
                      height: ["22%", "92%", "28%", "75%", "22%"],
                    }
                  : undefined
              }
              transition={{
                repeat: Infinity,
                duration: 1.3,
                delay: bar * 0.11,
                ease: "easeInOut",
              }}
              className="w-3 border-2 border-ink bg-rose-400"
            />
          ))}
        </div>
        <p className="text-xs font-black text-ink">Harmonic Bars</p>
      </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Directional Skeleton Shimmer & Choreographed UI Hydration               */
/* -------------------------------------------------------------------------- */

export function AdvancedSkeletonHydrationStage({
  playing = true,
  stateMode: controlledStateMode,
  onStateModeChange,
  shimmerAngle = 105,
}: {
  playing?: boolean;
  stateMode?: "auto" | "skeleton" | "hydrated";
  onStateModeChange?: (next: "auto" | "skeleton" | "hydrated") => void;
  shimmerAngle?: 105 | 90;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const active = useStageActive(stageRef, playing);
  const [autoHydrated, setAutoHydrated] = useState(false);
  const [uncontrolledMode, setUncontrolledMode] = useState<
    "auto" | "skeleton" | "hydrated"
  >("auto");
  const mode = controlledStateMode ?? uncontrolledMode;

  useEffect(() => {
    if (!active || mode !== "auto") return;
    const id = window.setInterval(() => {
      setAutoHydrated((h) => !h);
    }, 3400);
    return () => window.clearInterval(id);
  }, [active, mode]);

  const hydrated =
    mode === "hydrated" ? true : mode === "skeleton" ? false : autoHydrated;

  const toggleManual = () => {
    const next = hydrated ? "skeleton" : "hydrated";
    setUncontrolledMode(next);
    onStateModeChange?.(next);
  };

  return (
    <div
      ref={stageRef}
      className="relative flex min-h-[420px] w-full flex-col justify-between gap-5 p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[10px] font-black uppercase tracking-widest text-ink/60">
          SYNCHRONIZED DIAGONAL SHIMMER WAVE ↔ HYDRATED CONTENT
        </span>
        <button
          type="button"
          onClick={toggleManual}
          className="border-2 border-ink bg-saffron px-3 py-1 font-mono text-[10px] font-black uppercase text-ink shadow-[2px_2px_0_0_#0a0a0a]"
        >
          {hydrated ? "Show Skeleton Shimmer" : "Hydrate Live Content"}
        </button>
      </div>

      <div className="relative overflow-hidden border-2 border-ink bg-white p-6 shadow-[6px_6px_0_0_#0a0a0a]">
        {!hydrated ? (
          <div className="relative space-y-5">
            {/* Synchronized Diagonal Light Wave */}
            <m.div
              aria-hidden
              animate={active ? { x: ["-100%", "200%"] } : undefined}
              transition={{ repeat: Infinity, duration: 1.55, ease: "linear" }}
              style={{
                background:
                  `linear-gradient(${shimmerAngle}deg, transparent 20%, rgba(255, 183, 3, 0.45) 50%, transparent 80%)`,
              }}
              className="pointer-events-none absolute inset-0 z-10 w-2/3"
            />

            <div className="flex items-center gap-4">
              <div className="h-14 w-14 border-2 border-ink/20 bg-paper" />
              <div className="flex-1 space-y-2">
                <div className="h-4 w-48 bg-paper" />
                <div className="h-3 w-32 bg-paper" />
              </div>
              <div className="h-9 w-24 border-2 border-ink/20 bg-paper" />
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="h-28 border-2 border-ink/15 bg-paper" />
              <div className="h-28 border-2 border-ink/15 bg-paper" />
              <div className="h-28 border-2 border-ink/15 bg-paper" />
            </div>
          </div>
        ) : (
          <m.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="space-y-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="grid h-14 w-14 place-items-center border-2 border-ink bg-saffron text-lg font-black text-ink">
                  LK
                </div>
                <div>
                  <h4 className="text-lg font-black text-ink">
                    Ceylon Commerce Workspace
                  </h4>
                  <p className="text-xs font-semibold text-ink/65">
                    Colombo Region · Synced 12ms ago
                  </p>
                </div>
              </div>
              <span className="border-2 border-ink bg-emerald-300 px-3 py-1.5 font-mono text-xs font-black text-ink">
                LIVE · 99.98%
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { k: "Daily Revenue", v: "රු. 1,420,000", bg: "bg-sky-200" },
                { k: "Orders Shipped", v: "384 Parcels", bg: "bg-amber-200" },
                { k: "Active Carts", v: "92 Sessions", bg: "bg-emerald-200" },
              ].map((stat, i) => (
                <m.div
                  key={stat.k}
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.06 }}
                  className={`border-2 border-ink ${stat.bg} p-4 shadow-[3px_3px_0_0_#0a0a0a]`}
                >
                  <p className="font-mono text-[10px] font-black uppercase text-ink/70">
                    {stat.k}
                  </p>
                  <p className="mt-2 text-2xl font-black text-ink">{stat.v}</p>
                </m.div>
              ))}
            </div>
          </m.div>
        )}
      </div>
    </div>
  );
}
