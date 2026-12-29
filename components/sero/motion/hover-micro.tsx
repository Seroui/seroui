"use client";

import { useId, useRef, useState } from "react";
import {
  AnimatePresence,
  motion as m,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import {
  Compass,
  Cpu,
  Flame,
  Layers,
  Sparkles,
  Wand2,
  Zap,
} from "lucide-react";

/* -------------------------------------------------------------------------- */
/* 1. Magnetic Interaction Field + Spring-Chained Cursor Followers            */
/* -------------------------------------------------------------------------- */

function MagneticFieldNode({
  label,
  bg,
  icon,
  strength = 0.52,
}: {
  label: string;
  bg: string;
  icon: React.ReactNode;
  strength?: number;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 320, damping: 18, mass: 0.8 });
  const sy = useSpring(my, { stiffness: 320, damping: 18, mass: 0.8 });
  const innerX = useTransform(sx, (v) => v * 0.45);
  const innerY = useTransform(sy, (v) => v * 0.45);

  return (
    <m.button
      ref={ref}
      type="button"
      style={{ x: sx, y: sy }}
      onMouseMove={(e) => {
        const r = ref.current?.getBoundingClientRect();
        if (!r) return;
        mx.set((e.clientX - (r.left + r.width / 2)) * strength);
        my.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      whileTap={{ scale: 0.92 }}
      className={`group relative inline-flex items-center gap-2.5 border-2 border-ink ${bg} px-6 py-4 text-base font-black text-ink shadow-[6px_6px_0_0_#0a0a0a]`}
    >
      <m.span
        style={{ x: innerX, y: innerY }}
        className="inline-flex items-center gap-2.5"
      >
        {icon}
        <span>{label}</span>
      </m.span>
    </m.button>
  );
}

export function MagneticFieldStage({
  strength = 0.52,
  followerCount = 4,
}: {
  strength?: number;
  followerCount?: 2 | 4;
} = {}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);

  // 4 staggered spring followers forming an orbital comet trail
  const f1x = useSpring(cursorX, { stiffness: 420, damping: 24 });
  const f1y = useSpring(cursorY, { stiffness: 420, damping: 24 });
  const f2x = useSpring(cursorX, { stiffness: 240, damping: 20 });
  const f2y = useSpring(cursorY, { stiffness: 240, damping: 20 });
  const f3x = useSpring(cursorX, { stiffness: 140, damping: 18 });
  const f3y = useSpring(cursorY, { stiffness: 140, damping: 18 });
  const f4x = useSpring(cursorX, { stiffness: 85, damping: 16 });
  const f4y = useSpring(cursorY, { stiffness: 85, damping: 16 });

  const allFollowers = [
    { x: f4x, y: f4y, size: "h-14 w-14", bg: "bg-violet-300/75", rot: 45 },
    { x: f3x, y: f3y, size: "h-10 w-10", bg: "bg-rose-300/85", rot: 25 },
    { x: f2x, y: f2y, size: "h-7 w-7", bg: "bg-sky-300", rot: 12 },
    { x: f1x, y: f1y, size: "h-4 w-4", bg: "bg-saffron", rot: 0 },
  ];
  const followers =
    followerCount === 2 ? allFollowers.slice(2) : allFollowers;

  return (
    <div
      ref={containerRef}
      onMouseMove={(e) => {
        const r = containerRef.current?.getBoundingClientRect();
        if (!r) return;
        cursorX.set(e.clientX - (r.left + r.width / 2));
        cursorY.set(e.clientY - (r.top + r.height / 2));
      }}
      onMouseLeave={() => {
        cursorX.set(0);
        cursorY.set(0);
      }}
      className="relative flex min-h-[430px] w-full flex-col items-center justify-center overflow-hidden p-6 sm:p-10"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 sero-grid opacity-30"
      />

      {/* Spring-Chained Cursor Following Objects */}
      {followers.map((f, idx) => (
        <m.div
          key={idx}
          aria-hidden
          style={{ x: f.x, y: f.y, rotate: f.rot }}
          className={`pointer-events-none absolute ${f.size} border-2 border-ink ${f.bg} shadow-[2px_2px_0_0_#0a0a0a]`}
        />
      ))}

      <div className="relative z-10 flex flex-col items-center gap-7 text-center">
        <span className="border-2 border-ink bg-white px-3 py-1 font-mono text-[10px] font-black uppercase tracking-widest text-ink shadow-[2px_2px_0_0_#0a0a0a]">
          ZERO-RENDER SPRING MAGNETISM + 4-MASS CURSOR FOLLOWERS
        </span>

        <div className="flex flex-wrap items-center justify-center gap-6">
          <MagneticFieldNode
            label="Magnetic Core"
            bg="bg-saffron"
            strength={strength}
            icon={<Zap className="h-5 w-5" />}
          />
          <MagneticFieldNode
            label="Gravity Pull"
            bg="bg-sky-300"
            strength={strength}
            icon={<Compass className="h-5 w-5" />}
          />
          <MagneticFieldNode
            label="Spring Snap"
            bg="bg-emerald-300"
            strength={strength}
            icon={<Sparkles className="h-5 w-5" />}
          />
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Spotlight Cards + 3D Perspective Tilt + Tracing Perimeter Border Beam   */
/* -------------------------------------------------------------------------- */

const BENTO_CARDS = [
  {
    title: "Dynamic Cursor Spotlight",
    desc: "Shared radial light crosses gaps and illuminates neighboring cards in real time.",
    tag: "LIGHTING",
    accent: "#ffb703",
    icon: <Flame className="h-5 w-5" />,
  },
  {
    title: "3D Perspective & Specular Sheen",
    desc: "Each card tilts smoothly toward your pointer with realistic opposite-angle reflection.",
    tag: "3D DEPTH",
    accent: "#38bdf8",
    icon: <Layers className="h-5 w-5" />,
  },
  {
    title: "Continuous Tracing Border Beam",
    desc: "Animated conic light beam orbits the perimeter continuously without blocking interaction.",
    tag: "PERIMETER",
    accent: "#34d399",
    icon: <Cpu className="h-5 w-5" />,
  },
] as const;

function TiltSpotlightCard({
  card,
  playing,
  spotlightRadius = 240,
  tiltMax = 18,
}: {
  card: (typeof BENTO_CARDS)[number];
  playing: boolean;
  spotlightRadius?: number;
  tiltMax?: number;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  return (
    <div style={{ perspective: 900 }} className="h-full">
      <m.div
        data-spotlight-card
        style={
          {
            "--spot-x": "-999px",
            "--spot-y": "-999px",
          } as React.CSSProperties
        }
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width;
          const py = (e.clientY - r.top) / r.height;
          setTilt({
            rx: -(py - 0.5) * tiltMax,
            ry: (px - 0.5) * tiltMax,
          });
        }}
        onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
        animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
        className="relative h-full overflow-hidden border-2 border-ink bg-ink p-[3px] shadow-[6px_6px_0_0_#0a0a0a]"
      >
        {/* Continuous Tracing Border Beam */}
        <m.div
          aria-hidden
          animate={playing ? { rotate: 360 } : undefined}
          transition={{ repeat: Infinity, duration: 4.5, ease: "linear" }}
          style={{
            background: `conic-gradient(from 0deg, transparent 0deg 260deg, ${card.accent} 320deg, #ffffff 350deg, transparent 360deg)`,
          }}
          className="pointer-events-none absolute -inset-[80%]"
        />

        {/* Inner Surface + Multi-Card Radial Spotlight */}
        <div className="relative z-10 flex h-full flex-col justify-between gap-5 bg-white p-5">
          <div
            aria-hidden
            style={{
              background: `radial-gradient(${spotlightRadius}px circle at var(--spot-x) var(--spot-y), ${card.accent}44, transparent 75%)`,
            }}
            className="pointer-events-none absolute inset-0"
          />

          <div className="relative z-10 flex items-center justify-between">
            <span
              style={{ backgroundColor: card.accent }}
              className="grid h-10 w-10 place-items-center border-2 border-ink text-ink shadow-[2px_2px_0_0_#0a0a0a]"
            >
              {card.icon}
            </span>
            <span className="border border-ink bg-paper px-2 py-0.5 font-mono text-[10px] font-black text-ink">
              {card.tag}
            </span>
          </div>

          <div className="relative z-10 space-y-1.5">
            <h3 className="text-lg font-black tracking-tight text-ink">
              {card.title}
            </h3>
            <p className="text-xs font-medium leading-relaxed text-ink/75">
              {card.desc}
            </p>
          </div>
        </div>
      </m.div>
    </div>
  );
}

export function SpotlightTracingBentoStage({
  playing = true,
  spotlightRadius = 240,
  tiltMax = 18,
}: {
  playing?: boolean;
  spotlightRadius?: number;
  tiltMax?: number;
}) {
  return (
    <div
      onMouseMove={(e) => {
        const cards =
          e.currentTarget.querySelectorAll<HTMLElement>("[data-spotlight-card]");
        cards.forEach((el) => {
          const r = el.getBoundingClientRect();
          el.style.setProperty("--spot-x", `${e.clientX - r.left}px`);
          el.style.setProperty("--spot-y", `${e.clientY - r.top}px`);
        });
      }}
      onMouseLeave={(e) => {
        const cards =
          e.currentTarget.querySelectorAll<HTMLElement>("[data-spotlight-card]");
        cards.forEach((el) => {
          el.style.setProperty("--spot-x", "-999px");
          el.style.setProperty("--spot-y", "-999px");
        });
      }}
      className="relative flex min-h-[430px] w-full flex-col justify-center gap-6 p-6 sm:p-10"
    >
      <div className="grid gap-5 md:grid-cols-3">
        {BENTO_CARDS.map((card) => (
          <TiltSpotlightCard
            key={card.title}
            card={card}
            playing={playing}
            spotlightRadius={spotlightRadius}
            tiltMax={tiltMax}
          />
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Liquid Fill Buttons + Elastic Squash Control + Morphing Gaussian Dock   */
/* -------------------------------------------------------------------------- */

function LiquidWaveButton({
  label,
  fillClass,
}: {
  label: string;
  fillClass: string;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <m.button
      type="button"
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileTap={{ scale: 0.94 }}
      className="relative overflow-hidden border-2 border-ink bg-white px-7 py-4 text-base font-black text-ink shadow-[5px_5px_0_0_#0a0a0a]"
    >
      {/* Rising Animated Liquid Fill */}
      <m.span
        aria-hidden
        animate={{ y: hovered ? "0%" : "108%" }}
        transition={{ type: "spring", stiffness: 220, damping: 20 }}
        className={`pointer-events-none absolute inset-0 ${fillClass}`}
      >
        <m.svg
          viewBox="0 0 120 14"
          preserveAspectRatio="none"
          animate={{ x: ["-50%", "0%"] }}
          transition={{ repeat: Infinity, duration: 1.4, ease: "linear" }}
          className="absolute -top-3 left-0 h-3.5 w-[200%] fill-current text-inherit"
        >
          <path
            d="M0 7 Q 15 0, 30 7 T 60 7 T 90 7 T 120 7 V 14 H 0 Z"
            fill="currentColor"
          />
        </m.svg>
      </m.span>

      <span className="relative z-10 inline-flex items-center gap-2">
        <Wand2 className="h-4 w-4" />
        {label}
      </span>
    </m.button>
  );
}

function ElasticStretchPill({ elasticity = 0.65 }: { elasticity?: number }) {
  const dragX = useMotionValue(0);
  const scaleX = useTransform(dragX, [-120, 0, 120], [1.34, 1, 1.34]);
  const scaleY = useTransform(dragX, [-120, 0, 120], [0.78, 1, 0.78]);

  return (
    <m.div
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={elasticity}
      style={{ x: dragX, scaleX, scaleY }}
      whileTap={{ cursor: "grabbing" }}
      className="cursor-grab select-none border-2 border-ink bg-lime px-7 py-4 text-base font-black text-ink shadow-[5px_5px_0_0_#0a0a0a]"
    >
      Pull &amp; Snap Elastic Pill ↔
    </m.div>
  );
}

const DOCK_ITEMS = [
  { id: "studio", label: "Studio", bg: "bg-saffron", detail: "6 themes · real-time OKLCH & CSS tokens" },
  { id: "physics", label: "Springs", bg: "bg-sky-300", detail: "Velocity-preserving spring interpolation" },
  { id: "spatial", label: "Spatial 3D", bg: "bg-emerald-300", detail: "Perspective matrices & specular lighting" },
  { id: "indic", label: "Sinhala/Tamil", bg: "bg-rose-300", detail: "Intl.Segmenter grapheme-safe choreography" },
  { id: "agents", label: "AI Skills", bg: "bg-violet-300", detail: "First-class SKILL.md & llms.txt specs" },
] as const;

export function LiquidElasticNavStage({
  liquidTone = "saffron",
  elasticity = 0.65,
  activeNavId: controlledNavId,
  onActiveNavChange,
}: {
  liquidTone?: "saffron" | "emerald" | "rose";
  elasticity?: number;
  activeNavId?: string;
  onActiveNavChange?: (id: string) => void;
} = {}) {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const [uncontrolledId, setUncontrolledId] = useState<string>("studio");
  const activeId = controlledNavId ?? uncontrolledId;
  const selectNav = (next: string) => {
    setUncontrolledId(next);
    onActiveNavChange?.(next);
  };
  const activeItem = DOCK_ITEMS.find((d) => d.id === activeId) ?? DOCK_ITEMS[0];

  const primaryFill =
    liquidTone === "emerald"
      ? "bg-emerald-300 text-emerald-300"
      : liquidTone === "rose"
        ? "bg-rose-300 text-rose-300"
        : "bg-saffron text-saffron";

  return (
    <div className="relative flex min-h-[430px] w-full flex-col items-center justify-between gap-8 p-6 sm:p-10">
      {/* Top Row: Liquid Fill Buttons + Elastic Squash-Stretch Control */}
      <div className="flex flex-wrap items-center justify-center gap-5 pt-2">
        <LiquidWaveButton label="Hover Liquid Wave" fillClass={primaryFill} />
        <LiquidWaveButton label="Ocean Flood" fillClass="bg-sky-300 text-sky-300" />
        <ElasticStretchPill elasticity={elasticity} />
      </div>

      {/* Bottom Row: Morphing Gaussian Navigation Island */}
      <div className="flex w-full max-w-2xl flex-col items-center gap-3">
        <m.div
          layout
          transition={{ type: "spring", stiffness: 360, damping: 28 }}
          className="w-full border-2 border-ink bg-white p-4 shadow-[6px_6px_0_0_#0a0a0a]"
        >
          <AnimatePresence mode="wait">
            <m.div
              key={activeItem.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="flex items-center justify-between gap-3"
            >
              <div>
                <p className="font-mono text-[10px] font-black uppercase text-ink/55">
                  MORPHING NAVIGATION PANEL
                </p>
                <p className="text-base font-black text-ink">
                  {activeItem.label} —{" "}
                  <span className="font-semibold text-ink/75">
                    {activeItem.detail}
                  </span>
                </p>
              </div>
              <span
                className={`shrink-0 border-2 border-ink ${activeItem.bg} px-2.5 py-1 font-mono text-[10px] font-black text-ink`}
              >
                ACTIVE
              </span>
            </m.div>
          </AnimatePresence>
        </m.div>

        <div
          onMouseLeave={() => setHoverIdx(null)}
          className="inline-flex flex-wrap items-end justify-center gap-2.5 border-2 border-ink bg-paper p-2.5 shadow-[5px_5px_0_0_#0a0a0a]"
        >
          {DOCK_ITEMS.map((item, idx) => {
            const dist = hoverIdx === null ? 99 : Math.abs(hoverIdx - idx);
            const scale =
              dist === 0 ? 1.28 : dist === 1 ? 1.13 : dist === 2 ? 1.04 : 1;
            const lift = dist === 0 ? -10 : dist === 1 ? -4 : 0;
            const selected = item.id === activeId;

            return (
              <m.button
                key={item.id}
                type="button"
                onMouseEnter={() => setHoverIdx(idx)}
                onClick={() => selectNav(item.id)}
                animate={{ scale, y: lift }}
                transition={{ type: "spring", stiffness: 420, damping: 22 }}
                className="relative border-2 border-ink bg-white px-4 py-2.5 text-xs font-black text-ink shadow-[2px_2px_0_0_#0a0a0a]"
              >
                {selected && (
                  <m.span
                    layoutId="morph-nav-active-pill"
                    transition={{ type: "spring", stiffness: 440, damping: 30 }}
                    className={`absolute inset-0 ${item.bg}`}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </m.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Magnetic Image Gallery + Live SVG Displacement Distortion Hover         */
/* -------------------------------------------------------------------------- */

const GALLERY_SHOTS = [
  {
    title: "Galle Ramparts",
    tag: "LIQUID WARP",
    src: "/images/landing/galle-fort.jpg",
  },
  {
    title: "Ceylon Terraces",
    tag: "MAGNETIC PULL",
    src: "/images/landing/ceylon-tea.jpg",
  },
  {
    title: "Kandy Loom",
    tag: "LAYER REVEAL",
    src: "/images/landing/kandy-handloom.jpg",
  },
] as const;

export function MagneticDistortionGalleryStage({
  distortionScale = 22,
  magneticPull = 0.16,
}: {
  distortionScale?: number;
  magneticPull?: number;
} = {}) {
  const filterId = useId().replace(/:/g, "");
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [offsets, setOffsets] = useState<Record<number, { x: number; y: number }>>({});

  return (
    <div className="relative flex min-h-[430px] w-full flex-col justify-center gap-5 p-6 sm:p-10">
      {/* SVG Turbulence Displacement Filter */}
      <svg aria-hidden className="pointer-events-none absolute h-0 w-0">
        <defs>
          <filter id={`distort-hover-${filterId}`}>
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.025 0.04"
              numOctaves="2"
              seed="7"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale={String(distortionScale)}
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      <div className="grid gap-5 md:grid-cols-3">
        {GALLERY_SHOTS.map((shot, idx) => {
          const isHovered = hoveredIdx === idx;
          const off = offsets[idx] ?? { x: 0, y: 0 };

          return (
            <m.div
              key={shot.title}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                setOffsets((prev) => ({
                  ...prev,
                  [idx]: {
                    x: (e.clientX - (r.left + r.width / 2)) * magneticPull,
                    y: (e.clientY - (r.top + r.height / 2)) * magneticPull,
                  },
                }));
              }}
              onMouseLeave={() => {
                setHoveredIdx(null);
                setOffsets((prev) => ({ ...prev, [idx]: { x: 0, y: 0 } }));
              }}
              animate={{
                x: off.x,
                y: off.y,
                scale: isHovered ? 1.04 : hoveredIdx !== null ? 0.96 : 1,
              }}
              transition={{ type: "spring", stiffness: 280, damping: 20 }}
              className="group relative aspect-[4/3] cursor-pointer overflow-hidden border-2 border-ink bg-ink shadow-[6px_6px_0_0_#0a0a0a]"
            >
              <div
                style={{
                  filter: isHovered ? `url(#distort-hover-${filterId})` : "none",
                }}
                className="relative h-full w-full transition-transform duration-500 group-hover:scale-110"
              >
                <img
                  src={shot.src}
                  alt={shot.title}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute inset-x-3.5 bottom-3.5 flex items-end justify-between text-white">
                <div>
                  <span className="border border-ink bg-saffron px-2 py-0.5 font-mono text-[10px] font-black text-ink">
                    {shot.tag}
                  </span>
                  <h3 className="mt-1.5 text-lg font-black">{shot.title}</h3>
                </div>
              </div>
            </m.div>
          );
        })}
      </div>
    </div>
  );
}
