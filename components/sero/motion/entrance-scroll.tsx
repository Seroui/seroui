"use client";

import { useEffect, useRef, useState } from "react";
import { motion as m } from "motion/react";
import { Compass, Layers, MoveHorizontal, Sparkles } from "lucide-react";
import { useStageActive } from "./shared";

/**
 * Shared scroll-progress driver: users can wheel/drag the timeline OR let the
 * stage cruise smoothly back and forth automatically so motion is immediately
 * alive on page open.
 */
function useScrollSimulator(
  stageRef: React.RefObject<HTMLElement | null>,
  playing: boolean,
  speed = 1,
) {
  const active = useStageActive(stageRef, playing);
  const [progress, setProgress] = useState(0.18);
  const dirRef = useRef<1 | -1>(1);
  const manualPauseUntil = useRef(0);

  useEffect(() => {
    if (!active) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (now > manualPauseUntil.current) {
        setProgress((prev) => {
          let next = prev + dirRef.current * dt * 0.22 * speed;
          if (next >= 1) {
            next = 1;
            dirRef.current = -1;
          } else if (next <= 0) {
            next = 0;
            dirRef.current = 1;
          }
          return next;
        });
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, speed]);

  const scrub = (next: number) => {
    manualPauseUntil.current = performance.now() + 2600;
    setProgress(Math.min(1, Math.max(0, next)));
  };

  const onWheel = (e: React.WheelEvent) => {
    if (Math.abs(e.deltaY) < 2) return;
    const next = progress + e.deltaY * 0.0012;
    if ((e.deltaY > 0 && progress < 0.99) || (e.deltaY < 0 && progress > 0.01)) {
      e.preventDefault();
      scrub(next);
    }
  };

  return { progress, scrub, onWheel };
}

/* -------------------------------------------------------------------------- */
/* 1. Pinned Scroll Sequence + Depth Zoom + Multi-Speed Parallax Storytelling */
/* -------------------------------------------------------------------------- */

export function PinnedDepthStoryStage({
  playing = true,
  speed = 1,
  parallaxDepth = "balanced",
}: {
  playing?: boolean;
  speed?: number;
  parallaxDepth?: "subtle" | "balanced" | "dramatic";
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const { progress, scrub, onWheel } = useScrollSimulator(stageRef, playing, speed);
  const depthMult =
    parallaxDepth === "subtle" ? 0.6 : parallaxDepth === "dramatic" ? 1.45 : 1;

  // Depth zoom & scroll typography curves
  const portalScale = 0.58 + progress * 0.92 * (0.75 + depthMult * 0.25);
  const portalRotate = (0.5 - progress) * 14 * depthMult;
  const headlineScale = 0.85 + Math.sin(progress * Math.PI) * 0.35 * depthMult;
  const headlineTracking = `${(-0.03 + progress * 0.14).toFixed(3)}em`;
  const bgParallaxY = (0.5 - progress) * 90 * depthMult;
  const fgLeftY = (0.5 - progress) * -140 * depthMult;
  const fgRightY = (0.5 - progress) * 155 * depthMult;

  const chapter =
    progress < 0.34
      ? "01 · ESTABLISH HORIZON"
      : progress < 0.68
        ? "02 · DEPTH PORTAL ZOOM"
        : "03 · FULL IMMERSION";

  return (
    <div
      ref={stageRef}
      onWheel={onWheel}
      style={{ perspective: 1100 }}
      className="relative flex min-h-[470px] w-full flex-col justify-between overflow-hidden p-5 sm:p-8"
    >
      {/* Parallax Background Grid Layer (Slow) */}
      <div
        aria-hidden
        style={{
          transform: `translate3d(0, ${bgParallaxY.toFixed(1)}px, 0) scale(1.15)`,
        }}
        className="pointer-events-none absolute inset-0 sero-grid opacity-35"
      />

      {/* Top Pinned HUD */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 border-2 border-ink bg-saffron px-3 py-1 font-mono text-[10px] font-black uppercase tracking-wider text-ink shadow-[2px_2px_0_0_#0a0a0a]">
          <Compass className="h-3.5 w-3.5" /> {chapter}
        </span>
        <span className="border-2 border-ink bg-white px-2.5 py-1 font-mono text-[11px] font-black tabular-nums text-ink">
          SCROLL {(progress * 100).toFixed(0)}%
        </span>
      </div>

      {/* Central Depth Zoom Portal + Parallax Floating Cards */}
      <div className="relative z-10 my-4 grid flex-1 place-items-center">
        {/* Left Fast Parallax Story Card */}
        <div
          style={{
            transform: `translate3d(${(-20 - progress * 28).toFixed(1)}px, ${fgLeftY.toFixed(1)}px, 60px) rotate(-5deg)`,
          }}
          className=" absolute left-2 top-8 z-20 hidden w-44 border-2 border-ink bg-emerald-300 p-3 text-ink shadow-[4px_4px_0_0_#0a0a0a] sm:block"
        >
          <p className="font-mono text-[10px] font-black uppercase">Layer +60Z</p>
          <p className="mt-1 text-sm font-black leading-tight">
            Foreground moves 2.4× faster than horizon
          </p>
        </div>

        {/* Right Counter-Parallax Card */}
        <div
          style={{
            transform: `translate3d(${(18 + progress * 24).toFixed(1)}px, ${fgRightY.toFixed(1)}px, 80px) rotate(4deg)`,
          }}
          className="absolute bottom-6 right-2 z-20 hidden w-48 border-2 border-ink bg-rose-300 p-3 text-ink shadow-[4px_4px_0_0_#0a0a0a] sm:block"
        >
          <p className="font-mono text-[10px] font-black uppercase">Layer +80Z</p>
          <p className="mt-1 text-sm font-black leading-tight">
            Pinned sequence transforms across 3 chapters
          </p>
        </div>

        {/* Main Depth-Zoom Frame */}
        <div
          style={{
            transform: `scale(${portalScale.toFixed(3)}) rotateX(${portalRotate.toFixed(2)}deg)`,
          }}
          className="relative aspect-[16/9] w-full max-w-xl overflow-hidden border-4 border-ink bg-ink shadow-[8px_8px_0_0_#0a0a0a] will-change-transform"
        >
          <img
            src="/images/landing/galle-fort.jpg"
            alt="Sunlit Galle Fort courtyard zooming in 3D depth"
            style={{
              transform: `scale(${(1.28 - progress * 0.24).toFixed(3)})`,
            }}
            className="absolute inset-0 h-full w-full object-cover opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-white">
            <p className="font-mono text-[10px] font-black uppercase tracking-widest text-amber-300">
              SCROLL TYPOGRAPHY + DEPTH ZOOM
            </p>
            <h3
              style={{
                transform: `scale(${headlineScale.toFixed(3)})`,
                letterSpacing: headlineTracking,
              }}
              className="mt-2 text-3xl font-black uppercase sm:text-5xl"
            >
              GALLE CITADEL
            </h3>
          </div>
        </div>
      </div>

      {/* Interactive Timeline Scrubber */}
      <div className="relative z-20 flex items-center gap-3 border-2 border-ink bg-white px-3.5 py-2 shadow-[3px_3px_0_0_#0a0a0a]">
        <span className="font-mono text-[10px] font-black uppercase text-ink/65">
          Wheel or Scrub
        </span>
        <input
          type="range"
          min={0}
          max={100}
          value={Math.round(progress * 100)}
          onChange={(e) => scrub(Number(e.target.value) / 100)}
          aria-label="Scroll sequence timeline"
          className="h-2 flex-1 cursor-pointer accent-ink"
        />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Split-Screen Reveal + Polygonal/Circular Image Mask Transformation      */
/* -------------------------------------------------------------------------- */

export function SplitMaskCurtainStage({
  maskShape = "circle",
  curtainAxis = "horizontal",
  playing = true,
  replayKey = 0,
}: {
  maskShape?: "circle" | "diamond" | "diagonal";
  curtainAxis?: "horizontal" | "vertical";
  playing?: boolean;
  replayKey?: number;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const { progress, scrub, onWheel } = useScrollSimulator(stageRef, playing, 0.95);

  const splitOffset = Math.min(1, progress * 1.25) * 102;
  const maskPct = 12 + progress * 98;

  const clipPath =
    maskShape === "circle"
      ? `circle(${maskPct.toFixed(1)}% at 50% 50%)`
      : maskShape === "diamond"
        ? `polygon(50% ${(50 - maskPct * 0.65).toFixed(1)}%, ${(50 + maskPct * 0.75).toFixed(1)}% 50%, 50% ${(50 + maskPct * 0.65).toFixed(1)}%, ${(50 - maskPct * 0.75).toFixed(1)}% 50%)`
        : `polygon(0% 0%, ${Math.min(140, maskPct * 1.35).toFixed(1)}% 0%, ${Math.max(0, maskPct * 1.15 - 20).toFixed(1)}% 100%, 0% 100%)`;

  return (
    <div
      key={replayKey}
      ref={stageRef}
      onWheel={onWheel}
      className="relative flex min-h-[470px] w-full flex-col justify-end overflow-hidden"
    >
      {/* Underlying Masked Photography Scene */}
      <div className="absolute inset-0 bg-ink">
        <div
          style={{ clipPath }}
          className="relative h-full w-full will-change-[clip-path]"
        >
          <img
            src="/images/landing/ceylon-tea.jpg"
            alt="Highland tea terraces revealed through dynamic mask"
            style={{
              transform: `scale(${(1.22 - progress * 0.22).toFixed(3)})`,
            }}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/30" />

          {/* Secondary Overlapping Image Reveal Card */}
          <div
            style={{
              transform: `translate3d(${((1 - progress) * 90).toFixed(1)}px, ${((1 - progress) * 45).toFixed(1)}px, 0)`,
              opacity: Math.min(1, Math.max(0, (progress - 0.25) * 1.8)),
            }}
            className="absolute right-6 top-6 hidden w-56 overflow-hidden border-2 border-white bg-white p-2 shadow-[6px_6px_0_0_#ffb703] md:block"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden border border-ink">
              <img
                src="/images/landing/kandy-handloom.jpg"
                alt="Kandy handloom detail layer"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
            <p className="mt-1.5 font-mono text-[10px] font-black uppercase text-ink">
              Overlapping Layer 02 · Handloom
            </p>
          </div>

          <div className="absolute inset-x-6 bottom-16 max-w-xl text-white">
            <span className="border border-white/60 bg-saffron px-2.5 py-0.5 font-mono text-[10px] font-black uppercase text-ink">
              {maskShape.toUpperCase()} MASK REVEAL
            </span>
            <h3 className="mt-2 text-3xl font-black tracking-tight sm:text-5xl">
              HIGHLAND CANOPY
            </h3>
            <p className="mt-1.5 text-xs font-medium text-white/85 sm:text-sm">
              Monumental split-screen shutters part in tandem with a{" "}
              {maskShape} geometric aperture.
            </p>
          </div>
        </div>
      </div>

      {/* Split-Screen Shutter Doors (Horizontal or Vertical) */}
      {curtainAxis === "horizontal" ? (
        <>
          <div
            aria-hidden
            style={{ transform: `translate3d(-${splitOffset.toFixed(2)}%, 0, 0)` }}
            className="pointer-events-none absolute inset-y-0 left-0 z-10 flex w-1/2 items-center justify-end border-r-4 border-ink bg-saffron pr-4 will-change-transform"
          >
            <span className="text-3xl font-black tracking-tighter text-ink sm:text-6xl">
              SPLIT
            </span>
          </div>
          <div
            aria-hidden
            style={{ transform: `translate3d(${splitOffset.toFixed(2)}%, 0, 0)` }}
            className="pointer-events-none absolute inset-y-0 right-0 z-10 flex w-1/2 items-center justify-start border-l-4 border-ink bg-sky-300 pl-4 will-change-transform"
          >
            <span className="text-3xl font-black tracking-tighter text-ink sm:text-6xl">
              REVEAL
            </span>
          </div>
        </>
      ) : (
        <>
          <div
            aria-hidden
            style={{ transform: `translate3d(0, -${splitOffset.toFixed(2)}%, 0)` }}
            className="pointer-events-none absolute inset-x-0 top-0 z-10 flex h-1/2 items-end justify-center border-b-4 border-ink bg-saffron pb-3 will-change-transform"
          >
            <span className="text-3xl font-black tracking-tighter text-ink sm:text-6xl">
              SPLIT
            </span>
          </div>
          <div
            aria-hidden
            style={{ transform: `translate3d(0, ${splitOffset.toFixed(2)}%, 0)` }}
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex h-1/2 items-start justify-center border-t-4 border-ink bg-sky-300 pt-3 will-change-transform"
          >
            <span className="text-3xl font-black tracking-tighter text-ink sm:text-6xl">
              REVEAL
            </span>
          </div>
        </>
      )}

      {/* Bottom Scrubber */}
      <div className="relative z-20 m-4 flex items-center gap-3 border-2 border-ink bg-white px-3.5 py-2 shadow-[3px_3px_0_0_#0a0a0a]">
        <Layers className="h-3.5 w-3.5 shrink-0 text-ink" />
        <span className="font-mono text-[10px] font-black uppercase text-ink/70">
          Curtain + Mask Aperture
        </span>
        <input
          type="range"
          min={0}
          max={100}
          value={Math.round(progress * 100)}
          onChange={(e) => scrub(Number(e.target.value) / 100)}
          aria-label="Split screen reveal progress"
          className="h-2 flex-1 cursor-pointer accent-ink"
        />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Horizontal Content Journey + Staggered Scene Entrance                   */
/* -------------------------------------------------------------------------- */

const JOURNEY_PANELS = [
  {
    num: "01",
    title: "Galle Limestone",
    subtitle: "Architectural geometry & hard shadows",
    image: "/images/landing/galle-fort.jpg",
    bg: "bg-saffron",
  },
  {
    num: "02",
    title: "Nuwara Mist",
    subtitle: "Layered parallax & organic easing curves",
    image: "/images/landing/ceylon-tea.jpg",
    bg: "bg-emerald-300",
  },
  {
    num: "03",
    title: "Kandy Weave",
    subtitle: "Rhythmic stagger & tactile spring grid",
    image: "/images/landing/kandy-handloom.jpg",
    bg: "bg-rose-300",
  },
  {
    num: "04",
    title: "Southern Kiln",
    subtitle: "Glazed specular highlights & 3D depth",
    image: "/images/landing/galle-ceramic.jpg",
    bg: "bg-sky-300",
  },
] as const;

export function HorizontalJourneyStage({
  playing = true,
  speed = 0.85,
  cardStyle = "flat",
  replayKey = 0,
}: {
  playing?: boolean;
  speed?: number;
  cardStyle?: "flat" | "tilted";
  replayKey?: number;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const { progress, scrub, onWheel } = useScrollSimulator(stageRef, playing, speed);

  // Translate 4 wide panels across the stage
  const trackShiftPct = progress * 62;

  return (
    <div
      key={replayKey}
      ref={stageRef}
      onWheel={onWheel}
      className="relative flex min-h-[460px] w-full flex-col justify-between overflow-hidden p-5 sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 border-2 border-ink bg-lime px-3 py-1 font-mono text-[10px] font-black uppercase tracking-wider text-ink shadow-[2px_2px_0_0_#0a0a0a]">
          <MoveHorizontal className="h-3.5 w-3.5" /> VERTICAL SCROLL → HORIZONTAL EXHIBITION
        </span>
        <div className="flex gap-1.5">
          {JOURNEY_PANELS.map((p, idx) => {
            const activeIdx = Math.min(
              JOURNEY_PANELS.length - 1,
              Math.floor(progress * JOURNEY_PANELS.length),
            );
            return (
              <button
                key={p.num}
                type="button"
                onClick={() => scrub(idx / (JOURNEY_PANELS.length - 1))}
                className={`border-2 border-ink px-2 py-0.5 font-mono text-[10px] font-black transition ${
                  idx === activeIdx ? "bg-saffron text-ink" : "bg-white text-ink/60"
                }`}
              >
                {p.num}
              </button>
            );
          })}
        </div>
      </div>

      {/* Horizontal Exhibition Reel */}
      <div className="my-5 overflow-visible">
        <div
          style={{
            transform: `translate3d(-${trackShiftPct.toFixed(2)}%, 0, 0)`,
          }}
          className="flex w-[235%] gap-5 will-change-transform sm:w-[195%]"
        >
          {JOURNEY_PANELS.map((panel, i) => {
            const imgShift = (progress - i * 0.28) * 36;
            return (
              <m.article
                key={panel.num}
                initial={{ opacity: 0, y: 36, rotate: 2 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  rotate: cardStyle === "tilted" ? (i % 2 === 0 ? -1.8 : 1.8) : 0,
                }}
                transition={{
                  type: "spring",
                  stiffness: 280,
                  damping: 22,
                  delay: i * 0.08,
                }}
                className="flex w-1/4 shrink-0 flex-col justify-between border-2 border-ink bg-white p-3.5 shadow-[6px_6px_0_0_#0a0a0a]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden border-2 border-ink">
                  <img
                    src={panel.image}
                    alt={panel.title}
                    style={{
                      transform: `scale(1.18) translate3d(${imgShift.toFixed(1)}px, 0, 0)`,
                    }}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <span
                    className={`absolute left-2.5 top-2.5 border-2 border-ink ${panel.bg} px-2 py-0.5 font-mono text-xs font-black text-ink`}
                  >
                    {panel.num}
                  </span>
                </div>
                <div className="mt-3 space-y-1">
                  <h3 className="text-lg font-black tracking-tight text-ink sm:text-xl">
                    {panel.title}
                  </h3>
                  <p className="text-xs font-medium text-ink/70">
                    {panel.subtitle}
                  </p>
                </div>
              </m.article>
            );
          })}
        </div>
      </div>

      {/* Scrubber Bar */}
      <div className="flex items-center gap-3 border-2 border-ink bg-white px-3.5 py-2 shadow-[3px_3px_0_0_#0a0a0a]">
        <Sparkles className="h-3.5 w-3.5 shrink-0 text-ink" />
        <span className="font-mono text-[10px] font-black uppercase text-ink/70">
          Horizontal Track
        </span>
        <input
          type="range"
          min={0}
          max={100}
          value={Math.round(progress * 100)}
          onChange={(e) => scrub(Number(e.target.value) / 100)}
          aria-label="Horizontal journey timeline"
          className="h-2 flex-1 cursor-pointer accent-ink"
        />
      </div>
    </div>
  );
}
