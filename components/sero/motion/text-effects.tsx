"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion as m } from "motion/react";
import { splitGraphemes, type SeroLocale } from "@/lib/sero/l10n";
import type { SeroTheme } from "@/components/sero/l10n";
import { useStageActive } from "./shared";

/* -------------------------------------------------------------------------- */
/* 1. Kinetic Typography + Masked Multi-Layer Reveal + Character Explosion    */
/* -------------------------------------------------------------------------- */

const POSTER_COPY: Record<
  SeroLocale,
  { line1: string; line2: string; tag: string }
> = {
  en: {
    line1: "KINETIC",
    line2: "MOTION LAB",
    tag: "POINTER REPULSION · CLICK TO EXPLODE",
  },
  si: {
    line1: "සෙරෝ චලන",
    line2: "නිර්මාණාගාරය",
    tag: "ග්‍රැෆීම්-සුරක්ෂිත අකුරු චලනය",
  },
  ta: {
    line1: "செரோ இயக்க",
    line2: "வடிவமைப்பு",
    tag: "எழுத்து சிதறல் மற்றும் மீள் வருகை",
  },
};

export function KineticExplosionPoster({
  mode = "kinetic",
  locale = "en",
  playing = true,
  replayKey = 0,
  theme = "bold",
}: {
  mode?: "kinetic" | "explode" | "masked";
  locale?: SeroLocale;
  playing?: boolean;
  replayKey?: number;
  theme?: SeroTheme;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const active = useStageActive(stageRef, playing);
  const [manualExploded, setManualExploded] = useState(false);
  const [autoExploded, setAutoExploded] = useState(false);
  const exploded = mode === "explode" ? autoExploded : manualExploded;
  const [pointer, setPointer] = useState<{ x: number; y: number } | null>(null);
  const [pulseTick, setPulseTick] = useState(0);

  const copy = POSTER_COPY[locale];
  const clusters1 = useMemo(
    () => splitGraphemes(copy.line1, locale),
    [copy.line1, locale],
  );
  const clusters2 = useMemo(
    () => splitGraphemes(copy.line2, locale),
    [copy.line2, locale],
  );

  // Continuous gentle breathing / periodic explosion in explode mode
  useEffect(() => {
    if (!active) return;
    if (mode === "explode") {
      const timer = window.setInterval(() => {
        setAutoExploded((e) => !e);
      }, 2400);
      return () => window.clearInterval(timer);
    }
    const breath = window.setInterval(() => {
      setPulseTick((t) => t + 1);
    }, 3200);
    return () => window.clearInterval(breath);
  }, [active, mode]);

  const isBrutal = theme === "bold" || theme === "bold-dark";
  const isDoodle = theme === "doodle" || theme === "doodle-dark";

  const renderLine = (clusters: string[], rowIndex: number) => (
    <div
      lang={locale}
      className="flex flex-wrap items-center justify-center gap-x-1 gap-y-2 py-2"
    >
      {clusters.map((ch, idx) => {
        if (ch === " ") {
          return <span key={`sp-${rowIndex}-${idx}`} className="w-4 sm:w-7" />;
        }

        const seed = (rowIndex * 13 + idx * 7) % 17;
        const angle = ((idx + rowIndex * 5) / Math.max(1, clusters.length)) * Math.PI * 2 + seed * 0.4;
        const radius = 120 + (seed % 5) * 34;
        const blastX = Math.cos(angle) * radius;
        const blastY = Math.sin(angle) * (radius * 0.72) + (rowIndex === 0 ? -38 : 38);
        const blastRot = (seed - 8) * 18;

        // Pointer magnetic repulsion offset
        let pushX = 0;
        let pushY = 0;
        if (pointer && !exploded) {
          const normX = (idx / Math.max(1, clusters.length - 1) - 0.5) * 480;
          const normY = rowIndex === 0 ? -42 : 46;
          const dx = normX - pointer.x;
          const dy = normY - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 165 && dist > 1) {
            const force = ((165 - dist) / 165) * 34;
            pushX = (dx / dist) * force;
            pushY = (dy / dist) * force;
          }
        }

        const idleWaveY =
          active && mode === "kinetic" && !pointer
            ? Math.sin((pulseTick + idx) * 0.9) * 6
            : 0;

        if (mode === "masked") {
          return (
            <span
              key={`m-${replayKey}-${rowIndex}-${idx}`}
              className="relative inline-block overflow-hidden px-0.5 py-2"
            >
              {/* Leading Echo Color Layer */}
              <m.span
                aria-hidden
                initial={{ y: "115%", rotate: 6 }}
                animate={{
                  y: ["-115%", "0%", "-115%"],
                  opacity: [0.95, 0.85, 0],
                }}
                transition={{
                  duration: 1.05,
                  delay: (rowIndex * 4 + idx) * 0.038,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="pointer-events-none absolute inset-0 select-none text-4xl font-black text-saffron sm:text-6xl lg:text-7xl"
              >
                {ch}
              </m.span>

              {/* Main Ink Glyph Reveal */}
              <m.span
                initial={{ y: "120%", rotate: 8, scaleY: 1.25 }}
                animate={{
                  y: pushY,
                  x: pushX,
                  rotate: 0,
                  scaleY: 1,
                }}
                transition={{
                  type: "spring",
                  stiffness: 290,
                  damping: 22,
                  delay: (rowIndex * 4 + idx) * 0.042 + 0.08,
                }}
                className="relative inline-block text-4xl font-black tracking-tight text-ink sm:text-6xl lg:text-7xl"
              >
                {ch}
              </m.span>
            </span>
          );
        }

        return (
          <m.span
            key={`k-${replayKey}-${rowIndex}-${idx}`}
            initial={{
              opacity: 0,
              y: rowIndex === 0 ? -70 : 70,
              rotateX: -75,
              rotateZ: (idx % 2 === 0 ? 1 : -1) * 22,
              scale: 0.45,
            }}
            animate={
              exploded
                ? {
                    opacity: 0.92,
                    x: blastX,
                    y: blastY,
                    rotateZ: blastRot,
                    rotateX: (seed - 8) * 14,
                    scale: 0.82 + (seed % 4) * 0.14,
                  }
                : {
                    opacity: 1,
                    x: pushX,
                    y: pushY + idleWaveY,
                    rotateZ: isDoodle ? ((idx % 3) - 1) * 2.2 : 0,
                    rotateX: 0,
                    scale: 1,
                  }
            }
            whileHover={{
              scale: 1.24,
              y: -14,
              rotateZ: idx % 2 === 0 ? -8 : 8,
            }}
            transition={{
              type: "spring",
              stiffness: exploded ? 190 : 340,
              damping: exploded ? 15 : 20,
              delay: exploded ? idx * 0.012 : (rowIndex * 4 + idx) * 0.034,
            }}
            style={{
              textShadow: isBrutal
                ? rowIndex === 1
                  ? "4px 4px 0px var(--pv-accent, #ffb703)"
                  : "3px 3px 0px rgba(10,10,10,0.18)"
                : undefined,
            }}
            className={`inline-block cursor-pointer select-none px-0.5 text-4xl font-black tracking-tight sm:text-6xl lg:text-7xl ${
              rowIndex === 1
                ? "rounded-sm border-2 border-ink bg-saffron px-2 py-0.5 text-ink shadow-[4px_4px_0_0_#0a0a0a]"
                : "text-ink"
            }`}
          >
            {ch}
          </m.span>
        );
      })}
    </div>
  );

  return (
    <div
      ref={stageRef}
      onClick={() => {
        if (mode === "explode") setAutoExploded((e) => !e);
        else setManualExploded((e) => !e);
      }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setPointer({
          x: e.clientX - (r.left + r.width / 2),
          y: e.clientY - (r.top + r.height / 2),
        });
      }}
      onMouseLeave={() => setPointer(null)}
      style={{ perspective: 1000 }}
      className="relative flex min-h-[430px] w-full cursor-pointer flex-col items-center justify-center overflow-hidden p-6 sm:p-10"
    >
      {/* Decorative Kinetic Grid & Radial Aura */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 sero-grid opacity-30"
      />
      <m.div
        aria-hidden
        animate={
          active
            ? {
                scale: exploded ? [1, 1.35, 1.1] : [1, 1.12, 1],
                rotate: [0, 180, 360],
              }
            : undefined
        }
        transition={{ repeat: Infinity, duration: 18, ease: "linear" }}
        className="pointer-events-none absolute h-72 w-72 rounded-full border-2 border-dashed border-ink/20"
      />
      <m.div
        aria-hidden
        animate={
          active ? { rotate: [360, 180, 0] } : undefined
        }
        transition={{ repeat: Infinity, duration: 26, ease: "linear" }}
        className="pointer-events-none absolute h-[26rem] w-[26rem] rounded-full border border-ink/15"
      />

      <div className="relative z-10 flex flex-col items-center gap-3 text-center">
        <span className="border-2 border-ink bg-white px-3 py-1 font-mono text-[10px] font-black uppercase tracking-widest text-ink shadow-[2px_2px_0_0_#0a0a0a]">
          {exploded ? "CLICK TO REGROUP MAGNETICALLY" : copy.tag}
        </span>

        <div className="mt-2 space-y-2">
          {renderLine(clusters1, 0)}
          {renderLine(clusters2, 1)}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Typography Wave + Liquid Gooey Morph + Flowing Gradient Typography      */
/* -------------------------------------------------------------------------- */

const LIQUID_WORDS: Record<SeroLocale, string[]> = {
  en: ["LIQUID INK", "SERO MOTION", "SPRING CRAFT", "CEYLON TYPE"],
  si: ["සෙරෝ චලන", "ද්‍රව අකුරු", "ශ්‍රී ලංකා", "නිර්මාණ"],
  ta: ["செரோ இயக்கம்", "திரவ எழுத்து", "இலங்கை", "வடிவமைப்பு"],
};

export function WaveLiquidTypography({
  mode = "wave",
  locale = "en",
  speed = 1,
  playing = true,
}: {
  mode?: "wave" | "liquid" | "gradient";
  locale?: SeroLocale;
  speed?: number;
  playing?: boolean;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const active = useStageActive(stageRef, playing);
  const filterId = useId().replace(/:/g, "");
  const [phase, setPhase] = useState(0);
  const [wordIdx, setWordIdx] = useState(0);
  const [hoverRatio, setHoverRatio] = useState<number | null>(null);

  // Continuous 60fps harmonic wave loop (only when visible & active)
  useEffect(() => {
    if (!active || mode === "liquid") return;
    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setPhase((p) => p + dt * 3.4 * speed);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [active, mode, speed]);

  // Liquid word cycling timer
  useEffect(() => {
    if (!active || mode !== "liquid") return;
    const interval = window.setInterval(() => {
      setWordIdx((i) => (i + 1) % LIQUID_WORDS[locale].length);
    }, 2200 / Math.max(0.5, speed));
    return () => window.clearInterval(interval);
  }, [active, mode, locale, speed]);

  const waveText =
    locale === "si"
      ? "සෙරෝ තරංග අකුරු"
      : locale === "ta"
        ? "செரோ அலை எழுத்து"
        : "HARMONIC WAVE";
  const clusters = useMemo(
    () => splitGraphemes(waveText, locale),
    [waveText, locale],
  );

  const words = LIQUID_WORDS[locale];
  const currentWord = words[wordIdx % words.length];

  return (
    <div
      ref={stageRef}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setHoverRatio((e.clientX - r.left) / r.width);
      }}
      onMouseLeave={() => setHoverRatio(null)}
      onClick={() => {
        if (mode === "liquid") {
          setWordIdx((i) => (i + 1) % words.length);
        }
      }}
      className="relative flex min-h-[430px] w-full flex-col items-center justify-center overflow-hidden p-6 sm:p-10"
    >
      {/* SVG Gooey Threshold Filter for True Liquid Typography */}
      <svg aria-hidden className="pointer-events-none absolute h-0 w-0">
        <defs>
          <filter id={`goo-text-${filterId}`}>
            <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -10"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>

      {/* Flowing Ambient Ribbon */}
      <m.div
        aria-hidden
        animate={
          active
            ? {
                x: ["-10%", "10%", "-10%"],
                rotate: [-3, 3, -3],
              }
            : undefined
        }
        transition={{ repeat: Infinity, duration: 9, ease: "easeInOut" }}
        className="pointer-events-none absolute h-40 w-[115%] rounded-full bg-gradient-to-r from-saffron/30 via-emerald-300/30 to-rose-300/30 blur-2xl"
      />

      {mode === "liquid" && (
        <div className="relative z-10 flex flex-col items-center gap-6 text-center">
          <span className="border-2 border-ink bg-emerald-300 px-3 py-1 font-mono text-[10px] font-black uppercase tracking-widest text-ink shadow-[2px_2px_0_0_#0a0a0a]">
            SVG GOOEY THRESHOLD MORPH · CLICK TO MELT NEXT
          </span>

          <div
            style={{ filter: `url(#goo-text-${filterId})` }}
            className="relative grid min-h-[140px] place-items-center px-4"
          >
            <AnimatePresence mode="popLayout">
              <m.div
                key={`${locale}-${currentWord}`}
                lang={locale}
                initial={{ opacity: 0, filter: "blur(18px)", scale: 0.78, y: 24 }}
                animate={{ opacity: 1, filter: "blur(0px)", scale: 1, y: 0 }}
                exit={{ opacity: 0, filter: "blur(20px)", scale: 1.18, y: -24 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="select-none text-5xl font-black tracking-tight text-ink sm:text-7xl lg:text-8xl"
              >
                {currentWord}
              </m.div>
            </AnimatePresence>
          </div>

          <div className="flex gap-2">
            {words.map((w, i) => (
              <button
                key={w}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setWordIdx(i);
                }}
                className={`h-2.5 rounded-full border border-ink transition-all ${
                  i === wordIdx % words.length
                    ? "w-8 bg-saffron"
                    : "w-2.5 bg-white"
                }`}
                aria-label={`Morph to ${w}`}
              />
            ))}
          </div>
        </div>
      )}

      {mode === "gradient" && (
        <div className="relative z-10 flex flex-col items-center gap-5 text-center">
          <span className="border-2 border-ink bg-violet-300 px-3 py-1 font-mono text-[10px] font-black uppercase tracking-widest text-ink shadow-[2px_2px_0_0_#0a0a0a]">
            CONTINUOUS MULTI-PIGMENT FLOW + DYNAMIC POINTER SHADOW
          </span>

          <div lang={locale} className="space-y-2 py-3">
            <m.h3
              style={{
                backgroundImage:
                  "linear-gradient(110deg, #ffb703 0%, #ff5e5b 22%, #04a3a0 48%, #c9f24a 72%, #ffb703 100%)",
                backgroundSize: "240% 240%",
                backgroundPosition: `${(phase * 28) % 240}% 50%`,
                WebkitBackgroundClip: "text",
                color: "transparent",
                filter: `drop-shadow(${((hoverRatio ?? 0.5) - 0.5) * -18}px 6px 0px var(--pv-ink, #0a0a0a))`,
              }}
              className="select-none text-5xl font-black leading-[1.15] tracking-tight sm:text-7xl lg:text-8xl"
            >
              {locale === "si"
                ? "වර්ණ ප්‍රවාහය"
                : locale === "ta"
                  ? "வண்ண ஓட்டம்"
                  : "PRISM PIGMENT"}
            </m.h3>
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-ink/65">
              Move cursor horizontally to steer directional 3D block shadow
            </p>
          </div>
        </div>
      )}

      {mode === "wave" && (
        <div className="relative z-10 flex flex-col items-center gap-6 text-center">
          <span className="border-2 border-ink bg-sky-300 px-3 py-1 font-mono text-[10px] font-black uppercase tracking-widest text-ink shadow-[2px_2px_0_0_#0a0a0a]">
            CONTINUOUS HARMONIC WAVE · MOVE POINTER TO AMPLIFY CREST
          </span>

          <div
            lang={locale}
            className="flex flex-wrap items-center justify-center gap-x-1 py-8"
          >
            {clusters.map((ch, i) => {
              if (ch === " ") {
                return <span key={`wsp-${i}`} className="w-4 sm:w-6" />;
              }
              const ratio = i / Math.max(1, clusters.length - 1);
              const proximityBoost =
                hoverRatio !== null
                  ? Math.max(0, 1 - Math.abs(ratio - hoverRatio) * 3.5) * 24
                  : 0;
              const amp = 20 + proximityBoost;
              const y = Math.sin(phase - i * 0.48) * amp;
              const rot = Math.cos(phase - i * 0.48) * (10 + proximityBoost * 0.35);
              const scaleY = 1 + Math.sin(phase * 2 - i * 0.48) * 0.14;

              const palette = [
                "bg-saffron",
                "bg-sky-300",
                "bg-rose-300",
                "bg-emerald-300",
                "bg-violet-300",
                "bg-lime",
              ];

              return (
                <span
                  key={`wv-${i}`}
                  style={{
                    transform: `translate3d(0, ${y.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg) scaleY(${scaleY.toFixed(3)})`,
                  }}
                  className={`inline-block select-none border-2 border-ink ${
                    palette[i % palette.length]
                  } px-2 py-1 text-3xl font-black text-ink shadow-[4px_4px_0_0_#0a0a0a] will-change-transform sm:px-3 sm:text-5xl lg:text-6xl`}
                >
                  {ch}
                </span>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Script-Aware Text Scramble + Chromatic Glitch Distortion                */
/* -------------------------------------------------------------------------- */

const CIPHER_POOL: Record<SeroLocale, string[]> = {
  en: ["#", "X", "0", "1", "Ø", "Δ", "§", "¥", "K", "Z", "M", "9", "7", "Ω"],
  si: ["අ", "ක", "ග", "ච", "ට", "ත", "න", "ප", "ම", "ය", "ර", "ල", "ව", "ස"],
  ta: ["அ", "க", "ச", "ட", "த", "ப", "ம", "ய", "ர", "ல", "வ", "ழ", "ள", "ன"],
};

const SCRAMBLE_MESSAGES: Record<SeroLocale, string[]> = {
  en: ["CYPHER ENGINE", "HYPER MOTION", "ZERO LATENCY", "LANKA BRUTAL"],
  si: ["සෙරෝ පද්ධතිය", "වේගවත් චලනය", "නව නිර්මාණ"],
  ta: ["செரோ அமைப்பு", "வேகமான இயக்கம்", "புதிய வடிவம்"],
};

export function ScrambleDistortionHero({
  mode = "scramble",
  locale = "en",
  playing = true,
  replayKey = 0,
}: {
  mode?: "scramble" | "distortion";
  locale?: SeroLocale;
  playing?: boolean;
  replayKey?: number;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const active = useStageActive(stageRef, playing);
  const [msgIndex, setMsgIndex] = useState(0);
  const [displayClusters, setDisplayClusters] = useState<string[]>([]);
  const [resolvedCount, setResolvedCount] = useState(999);
  const [glitchOffset, setGlitchOffset] = useState({ x: 0, skew: 0, slice: 42 });

  const messages = SCRAMBLE_MESSAGES[locale];
  const target = messages[msgIndex % messages.length];
  const targetClusters = useMemo(
    () => splitGraphemes(target, locale),
    [target, locale],
  );

  // Trigger scramble sweep on mount, replay, or periodic cycle
  useEffect(() => {
    const pool = CIPHER_POOL[locale];
    let step = 0;
    const total = targetClusters.length * 3 + 6;
    const id = window.setInterval(() => {
      step += 1;
      const locked = Math.floor(step / 3);
      setResolvedCount(locked);
      setDisplayClusters(
        targetClusters.map((ch, idx) => {
          if (ch === " ") return " ";
          if (idx < locked) return ch;
          return pool[(idx * 7 + step) % pool.length];
        }),
      );
      if (locked >= targetClusters.length || step >= total) {
        setDisplayClusters(targetClusters);
        setResolvedCount(targetClusters.length);
        window.clearInterval(id);
      }
    }, 36);
    return () => window.clearInterval(id);
  }, [targetClusters, locale, replayKey]);

  // Auto-cycle messages in continuous mode
  useEffect(() => {
    if (!active) return;
    const cycle = window.setInterval(() => {
      setMsgIndex((i) => (i + 1) % messages.length);
    }, 3400);
    return () => window.clearInterval(cycle);
  }, [active, messages.length]);

  // Dynamic glitch slice bursts in distortion mode
  useEffect(() => {
    if (!active || mode !== "distortion") return;
    const id = window.setInterval(() => {
      const burst = Math.random() > 0.35;
      setGlitchOffset(
        burst
          ? {
              x: (Math.random() - 0.5) * 26,
              skew: (Math.random() - 0.5) * 14,
              slice: 18 + Math.floor(Math.random() * 62),
            }
          : { x: 0, skew: 0, slice: 50 },
      );
    }, 150);
    return () => window.clearInterval(id);
  }, [active, mode]);

  const activeGlitch =
    mode === "distortion" ? glitchOffset : { x: 0, skew: 0, slice: 45 };

  const rendered =
    displayClusters.length === targetClusters.length
      ? displayClusters
      : targetClusters;

  return (
    <div
      ref={stageRef}
      onClick={() => setMsgIndex((i) => (i + 1) % messages.length)}
      onMouseMove={(e) => {
        if (mode !== "distortion") return;
        const r = e.currentTarget.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height;
        setGlitchOffset({
          x: nx * 32,
          skew: nx * -16,
          slice: Math.round(ny * 85),
        });
      }}
      className="relative flex min-h-[430px] w-full cursor-pointer flex-col items-center justify-center overflow-hidden p-6 sm:p-10"
    >
      {/* Scanline Matrix Backdrop */}
      <div
        aria-hidden
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(10,10,10,0.06) 0px, rgba(10,10,10,0.06) 1px, transparent 1px, transparent 5px)",
        }}
        className="pointer-events-none absolute inset-0"
      />

      <div className="relative z-10 flex flex-col items-center gap-6 text-center">
        <span className="border-2 border-ink bg-rose-300 px-3 py-1 font-mono text-[10px] font-black uppercase tracking-widest text-ink shadow-[2px_2px_0_0_#0a0a0a]">
          {mode === "distortion"
            ? "CHROMATIC SLICE DISPLACEMENT · MOVE POINTER OR CLICK"
            : "GRAPHEME-SAFE CIPHER DECRYPTION · CLICK TO CYCLE"}
        </span>

        <div lang={locale} className="relative select-none px-4 py-4">
          {/* Chromatic Distortion Ghost Layers */}
          {mode === "distortion" && (
            <>
              <div
                aria-hidden
                style={{
                  transform: `translate3d(${activeGlitch.x}px, -3px, 0) skewX(${activeGlitch.skew}deg)`,
                  clipPath: `inset(0 0 ${100 - activeGlitch.slice}% 0)`,
                }}
                className="pointer-events-none absolute inset-0 flex items-center justify-center px-4 py-4 text-4xl font-black tracking-tight text-rose-500/80 sm:text-6xl lg:text-8xl"
              >
                {rendered.join("")}
              </div>
              <div
                aria-hidden
                style={{
                  transform: `translate3d(${-activeGlitch.x * 0.9}px, 3px, 0) skewX(${-activeGlitch.skew}deg)`,
                  clipPath: `inset(${activeGlitch.slice}% 0 0 0)`,
                }}
                className="pointer-events-none absolute inset-0 flex items-center justify-center px-4 py-4 text-4xl font-black tracking-tight text-sky-500/80 sm:text-6xl lg:text-8xl"
              >
                {rendered.join("")}
              </div>
            </>
          )}

          {/* Primary Resolved / Scrambling Headline */}
          <div
            style={
              mode === "distortion"
                ? {
                    transform: `skewX(${(activeGlitch.skew * 0.35).toFixed(2)}deg)`,
                  }
                : undefined
            }
            className="relative flex flex-wrap items-center justify-center gap-1 text-4xl font-black tracking-tight sm:text-6xl lg:text-8xl"
          >
            {rendered.map((ch, idx) => {
              if (ch === " ") {
                return <span key={`sc-sp-${idx}`} className="w-4 sm:w-7" />;
              }
              const isLocked = idx < resolvedCount;
              return (
                <span
                  key={`sc-${idx}`}
                  className={`inline-block px-1 transition-colors duration-75 ${
                    isLocked
                      ? "text-ink"
                      : "border-2 border-ink bg-saffron text-ink shadow-[2px_2px_0_0_#0a0a0a]"
                  }`}
                >
                  {ch}
                </span>
              );
            })}
          </div>
        </div>

        <p className="font-mono text-xs font-bold text-ink/60">
          Phrase {(msgIndex % messages.length) + 1} / {messages.length} ·{" "}
          {targetClusters.length} grapheme clusters
        </p>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. 3D Text Rotation Prism + Dual Circular Orbital Typography               */
/* -------------------------------------------------------------------------- */

const PRISM_FACE_SETS = {
  multi: [
    { text: "3D KINETIC", bg: "bg-saffron", angle: 0, lang: "en" },
    { text: "සෙරෝ චලන", bg: "bg-sky-300", angle: 90, lang: "si" },
    { text: "SPRING 60FPS", bg: "bg-emerald-300", angle: 180, lang: "en" },
    { text: "செரோ இயக்கம்", bg: "bg-rose-300", angle: 270, lang: "ta" },
  ],
  en: [
    { text: "3D KINETIC", bg: "bg-saffron", angle: 0, lang: "en" },
    { text: "SERO MOTION", bg: "bg-sky-300", angle: 90, lang: "en" },
    { text: "SPRING 60FPS", bg: "bg-emerald-300", angle: 180, lang: "en" },
    { text: "SIX THEMES", bg: "bg-rose-300", angle: 270, lang: "en" },
  ],
  si: [
    { text: "සෙරෝ චලන", bg: "bg-saffron", angle: 0, lang: "si" },
    { text: "ත්‍රිමාණ අකුරු", bg: "bg-sky-300", angle: 90, lang: "si" },
    { text: "ශ්‍රී ලංකා", bg: "bg-emerald-300", angle: 180, lang: "si" },
    { text: "නිර්මාණාගාරය", bg: "bg-rose-300", angle: 270, lang: "si" },
  ],
  ta: [
    { text: "செரோ இயக்கம்", bg: "bg-saffron", angle: 0, lang: "ta" },
    { text: "முப்பரிமாணம்", bg: "bg-sky-300", angle: 90, lang: "ta" },
    { text: "ஸ்ரீ லங்கா", bg: "bg-emerald-300", angle: 180, lang: "ta" },
    { text: "வடிவமைப்பு", bg: "bg-rose-300", angle: 270, lang: "ta" },
  ],
} as const;

export function SpatialCircularTypography({
  playing = true,
  ringSpeed = 1,
  scriptMode = "multi",
}: {
  playing?: boolean;
  ringSpeed?: number;
  scriptMode?: "multi" | "en" | "si" | "ta";
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const active = useStageActive(stageRef, playing);
  const ringId = useId().replace(/:/g, "");
  const [rotX, setRotX] = useState(0);
  const [tiltY, setTiltY] = useState(-14);

  useEffect(() => {
    if (!active) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setRotX((r) => (r + dt * 42 * ringSpeed) % 360);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, ringSpeed]);

  return (
    <div
      ref={stageRef}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        setTiltY(nx * 36);
        if (!active) {
          setRotX(-ny * 180);
        }
      }}
      onMouseLeave={() => setTiltY(-14)}
      style={{ perspective: 1100 }}
      className="relative flex min-h-[450px] w-full items-center justify-center overflow-hidden p-6"
    >
      {/* Outer Counter-Rotating Circular Typography Halo */}
      <m.svg
        viewBox="0 0 380 380"
        animate={active ? { rotate: 360 } : undefined}
        transition={{
          repeat: Infinity,
          duration: Math.max(8, 22 / ringSpeed),
          ease: "linear",
        }}
        className="pointer-events-none absolute h-[340px] w-[340px] sm:h-[410px] sm:w-[410px]"
      >
        <defs>
          <path
            id={`outer-circle-${ringId}`}
            d="M 190, 190 m -154, 0 a 154,154 0 1,1 308,0 a 154,154 0 1,1 -308,0"
          />
          <path
            id={`inner-circle-${ringId}`}
            d="M 190, 190 m -114, 0 a 114,114 0 1,0 228,0 a 114,114 0 1,0 -228,0"
          />
        </defs>
        <text className="fill-ink font-mono text-[13.5px] font-black uppercase tracking-[0.26em]">
          <textPath href={`#outer-circle-${ringId}`}>
            SERO UI MOTION ENGINE • SIX EXPRESSIVE THEMES • SPRING PHYSICS •
          </textPath>
        </text>
        <text className="fill-ink/55 font-mono text-[11px] font-bold uppercase tracking-[0.24em]">
          <textPath href={`#inner-circle-${ringId}`}>
            3D PERSPECTIVE • CIRCULAR ORBIT TYPOGRAPHY • INDIC SAFE •
          </textPath>
        </text>
      </m.svg>

      {/* Central 4-Face 3D Rotating Typography Prism */}
      <div
        style={{
          transformStyle: "preserve-3d",
          transform: `rotateY(${tiltY}deg) rotateX(${rotX}deg)`,
        }}
        className="relative h-24 w-[270px] sm:h-28 sm:w-[360px]"
      >
        {PRISM_FACE_SETS[scriptMode].map((face) => (
          <div
            key={`${scriptMode}-${face.angle}`}
            lang={face.lang}
            style={{
              transform: `rotateX(${face.angle}deg) translateZ(52px)`,
              backfaceVisibility: "hidden",
            }}
            className={`absolute inset-0 grid place-items-center border-2 border-ink ${face.bg} px-4 text-center text-2xl font-black tracking-tight text-ink shadow-[5px_5px_0_0_#0a0a0a] sm:text-4xl`}
          >
            {face.text}
          </div>
        ))}
      </div>

      <span className="absolute bottom-4 border-2 border-ink bg-white px-3 py-1 font-mono text-[10px] font-black uppercase tracking-wider text-ink shadow-[2px_2px_0_0_#0a0a0a]">
        3D 4-FACE PRISM + DUAL ORBITAL TEXT RINGS · MOVE POINTER TO STEER Y-AXIS
      </span>
    </div>
  );
}
