"use client";

import { useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion as fm } from "motion/react";
import { Check, RefreshCw, Settings, Sparkles } from "lucide-react";
import type { NavPropRow } from "./nav-doc-template";
import { NavDocTemplate } from "./nav-doc-template";

export type AnimDocConfig = {
  title: string;
  description: string;
  fileName: string;
  mdName: string;
  tsxCode: (motion: boolean) => string;
  mdCode: (motion: boolean) => string;
  propsList: NavPropRow[];
  renderPreview: (motion: boolean) => ReactNode;
};

function TextEffectsPreview() {
  const [key, setKey] = useState(0);
  const words = ["සෙරෝ", "UI", "නිර්මාණ", "පද්ධතිය"];
  return (
    <div className="space-y-6">
      <button
        type="button"
        onClick={() => setKey((k) => k + 1)}
        className="inline-flex items-center gap-1.5 border-2 border-ink bg-saffron px-3 py-1.5 font-mono text-xs font-black shadow-[2px_2px_0_0_#0a0a0a]"
      >
        <RefreshCw className="h-3.5 w-3.5" /> Replay Text Choreography
      </button>

      {/* KineticMaskReveal */}
      <div className="overflow-hidden border-2 border-ink bg-sky-200 p-4 shadow-[4px_4px_0_0_#0a0a0a]">
        <fm.h3
          key={`mask-${key}`}
          initial={{ clipPath: "inset(0 100% 0 0)" }}
          animate={{ clipPath: "inset(0 0% 0 0)" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="text-2xl font-black tracking-tight"
        >
          Kinetic Mask Reveal
        </fm.h3>
      </div>

      {/* Sinhala-safe KineticWordPop */}
      <div className="border-2 border-ink bg-emerald-200 p-4 shadow-[4px_4px_0_0_#0a0a0a]">
        <p className="mb-2 font-mono text-[10px] font-black uppercase text-ink/60">
          Sinhala-Safe Word Pop (Whole Words Only)
        </p>
        <div key={`si-${key}`} className="flex flex-wrap gap-2 text-xl font-black leading-[1.7]">
          {words.map((w, i) => (
            <fm.span
              key={w}
              initial={{ opacity: 0, y: 18, scale: 0.85 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 380, damping: 20, delay: i * 0.08 }}
              className="inline-block border-2 border-ink bg-white px-2.5 py-0.5 shadow-[2px_2px_0_0_#0a0a0a]"
            >
              {w}
            </fm.span>
          ))}
        </div>
      </div>
    </div>
  );
}

function EntranceScrollPreview() {
  const [key, setKey] = useState(0);
  const tiles = [
    { label: "01", bg: "bg-sky-300" },
    { label: "02", bg: "bg-rose-300" },
    { label: "03", bg: "bg-emerald-300" },
    { label: "04", bg: "bg-violet-300" },
    { label: "05", bg: "bg-amber-300" },
    { label: "06", bg: "bg-lime" },
  ];
  return (
    <div className="space-y-4">
      <button
        type="button"
        onClick={() => setKey((k) => k + 1)}
        className="inline-flex items-center gap-1.5 border-2 border-ink bg-saffron px-3 py-1.5 font-mono text-xs font-black shadow-[2px_2px_0_0_#0a0a0a]"
      >
        <RefreshCw className="h-3.5 w-3.5" /> Replay Stagger Grid
      </button>
      <div key={key} className="grid grid-cols-3 gap-3">
        {tiles.map((t, i) => (
          <fm.div
            key={t.label}
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 360, damping: 22, delay: i * 0.06 }}
            whileHover={{ y: -4 }}
            className={`grid h-20 place-items-center border-2 border-ink ${t.bg} font-mono text-sm font-black shadow-[3px_3px_0_0_#0a0a0a]`}
          >
            Tile {t.label}
          </fm.div>
        ))}
      </div>
    </div>
  );
}

function HoverMicroPreview() {
  const ref = useRef<HTMLButtonElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [done, setDone] = useState(false);

  return (
    <div className="flex flex-wrap items-center gap-5">
      {/* BrutalShadowStamp */}
      <fm.button
        type="button"
        whileHover={{ x: -2, y: -2, boxShadow: "8px 8px 0px #0a0a0a" }}
        whileTap={{ x: 6, y: 6, boxShadow: "0px 0px 0px #0a0a0a" }}
        transition={{ type: "spring", stiffness: 500, damping: 25 }}
        style={{ boxShadow: "6px 6px 0px #0a0a0a" }}
        className="border-2 border-ink bg-sky-300 px-5 py-2.5 text-sm font-black"
      >
        Brutal Shadow Stamp
      </fm.button>

      {/* MagneticControl */}
      <fm.button
        ref={ref}
        type="button"
        onMouseMove={(e) => {
          const r = ref.current?.getBoundingClientRect();
          if (!r) return;
          setPos({
            x: (e.clientX - (r.left + r.width / 2)) * 0.28,
            y: (e.clientY - (r.top + r.height / 2)) * 0.28,
          });
        }}
        onMouseLeave={() => setPos({ x: 0, y: 0 })}
        animate={{ x: pos.x, y: pos.y }}
        transition={{ type: "spring", stiffness: 350, damping: 18 }}
        className="border-2 border-ink bg-saffron px-5 py-2.5 text-sm font-black shadow-[4px_4px_0_0_#0a0a0a]"
      >
        Magnetic Pull
      </fm.button>

      {/* ElasticIconChoreo + StatefulActionMorph */}
      <fm.button
        type="button"
        whileTap={{ scale: 0.94 }}
        onClick={() => {
          setDone(true);
          setTimeout(() => setDone(false), 1400);
        }}
        className={`inline-flex items-center gap-2 border-2 border-ink px-4 py-2.5 text-sm font-black shadow-[4px_4px_0_0_#0a0a0a] ${
          done ? "bg-emerald-300" : "bg-violet-300"
        }`}
      >
        {done ? (
          <Check className="h-4 w-4" />
        ) : (
          <fm.span whileHover={{ rotate: 180 }} transition={{ type: "spring", stiffness: 300 }}>
            <Settings className="h-4 w-4" />
          </fm.span>
        )}
        {done ? "Confirmed!" : "Morph Action"}
      </fm.button>
    </div>
  );
}

function AmbientPreview() {
  const [spot, setSpot] = useState({ x: 120, y: 60 });
  return (
    <div className="space-y-4">
      <div
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          setSpot({ x: e.clientX - r.left, y: e.clientY - r.top });
        }}
        className="relative h-36 overflow-hidden border-2 border-ink bg-paper p-4 shadow-[4px_4px_0_0_#0a0a0a]"
      >
        <fm.div
          animate={{ x: spot.x - 64, y: spot.y - 64 }}
          transition={{ type: "spring", stiffness: 220, damping: 24 }}
          className="pointer-events-none absolute h-32 w-32 rounded-full bg-saffron/60 blur-xl"
        />
        <div className="relative z-10 flex items-center justify-between">
          <span className="font-mono text-xs font-black uppercase">Move cursor for spotlight</span>
          <span className="inline-flex items-center gap-2 border-2 border-ink bg-emerald-300 px-2.5 py-1 font-mono text-[10px] font-black">
            <fm.span
              animate={{ scale: [1, 1.8, 1], opacity: [1, 0.2, 1] }}
              transition={{ repeat: Infinity, duration: 1.4 }}
              className="h-2 w-2 rounded-full bg-ink"
            />
            LIVE BEACON
          </span>
        </div>
      </div>
    </div>
  );
}

function TransitionsLayoutPreview() {
  const [items, setItems] = useState([
    { id: "A", bg: "bg-sky-300" },
    { id: "B", bg: "bg-rose-300" },
    { id: "C", bg: "bg-emerald-300" },
    { id: "D", bg: "bg-violet-300" },
  ]);
  const [active, setActive] = useState("All");

  return (
    <div className="space-y-5">
      {/* SharedLayoutSlider */}
      <div className="inline-flex border-2 border-ink bg-white p-1 shadow-[3px_3px_0_0_#0a0a0a]">
        {["All", "Design", "Code"].map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setActive(t)}
            className={`relative px-4 py-1.5 text-xs font-black ${
              active === t ? "text-[var(--pv-accent-fg)]" : ""
            }`}
          >
            {active === t && (
              <fm.span
                layoutId="anim-shared-pill"
                transition={{ type: "spring", stiffness: 440, damping: 28 }}
                className="absolute inset-0 bg-saffron"
              />
            )}
            <span className="relative z-10">{t}</span>
          </button>
        ))}
      </div>

      {/* FluidGridReflow */}
      <div className="space-y-2.5">
        <button
          type="button"
          onClick={() => setItems((prev) => [...prev].reverse())}
          className="border-2 border-ink bg-white px-3 py-1 font-mono text-xs font-black shadow-[2px_2px_0_0_#0a0a0a]"
        >
          Reverse Order (layout reflow)
        </button>
        <div className="grid grid-cols-4 gap-3">
          {items.map((item) => (
            <fm.div
              key={item.id}
              layout
              transition={{ type: "spring", stiffness: 360, damping: 24 }}
              className={`grid h-16 place-items-center border-2 border-ink ${item.bg} font-mono text-sm font-black shadow-[3px_3px_0_0_#0a0a0a]`}
            >
              {item.id}
            </fm.div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Interactive3DPreview() {
  const [rot, setRot] = useState({ x: 0, y: 0 });
  return (
    <div className="flex flex-wrap items-center gap-8" style={{ perspective: 800 }}>
      {/* TiltCardGlare */}
      <fm.div
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width - 0.5;
          const py = (e.clientY - r.top) / r.height - 0.5;
          setRot({ x: -py * 18, y: px * 18 });
        }}
        onMouseLeave={() => setRot({ x: 0, y: 0 })}
        animate={{ rotateX: rot.x, rotateY: rot.y }}
        transition={{ type: "spring", stiffness: 320, damping: 20 }}
        className="grid h-32 w-52 cursor-pointer place-items-center border-2 border-ink bg-sky-300 p-4 text-center font-black shadow-[6px_6px_0_0_#0a0a0a]"
      >
        3D Tilt Card
      </fm.div>

      {/* DraggableDeckSheet */}
      <fm.div
        drag
        dragConstraints={{ left: -30, right: 30, top: -20, bottom: 20 }}
        whileDrag={{ scale: 1.06, rotate: 2 }}
        className="grid h-32 w-52 cursor-grab place-items-center border-2 border-ink bg-rose-300 p-4 text-center font-black shadow-[6px_6px_0_0_#0a0a0a] active:cursor-grabbing"
      >
        Drag Me (Spring)
      </fm.div>
    </div>
  );
}

function NumberDataPreview() {
  const [val, setVal] = useState(1450);
  const bars = [45, 80, 60, 95, 70];
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-4">
        <div className="border-2 border-ink bg-amber-200 px-4 py-2 font-mono text-2xl font-black tabular-nums shadow-[3px_3px_0_0_#0a0a0a]">
          LKR {val.toLocaleString()}
        </div>
        <fm.button
          type="button"
          whileTap={{ scale: 0.92 }}
          onClick={() => setVal((v) => v + 250)}
          className="border-2 border-ink bg-emerald-300 px-3 py-2 font-mono text-xs font-black shadow-[2px_2px_0_0_#0a0a0a]"
        >
          + LKR 250
        </fm.button>
      </div>

      {/* AnimatedChartDraw */}
      <div className="flex h-28 items-end gap-3 border-2 border-ink bg-paper p-4">
        {bars.map((h, i) => (
          <fm.div
            key={i}
            initial={{ height: 0 }}
            animate={{ height: `${h}%` }}
            transition={{ type: "spring", stiffness: 260, damping: 20, delay: i * 0.06 }}
            className="flex-1 border-2 border-ink bg-sky-300"
          />
        ))}
      </div>
    </div>
  );
}

function MediaLoadingPreview() {
  const [burst, setBurst] = useState(0);
  return (
    <div className="flex flex-wrap items-center gap-6">
      {/* Brutal block spinner */}
      <fm.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1.4, ease: "linear" }}
        className="h-10 w-10 border-4 border-ink bg-saffron shadow-[3px_3px_0_0_#0a0a0a]"
      />

      {/* CelebrationBurst */}
      <div className="flex items-center gap-3">
        <fm.button
          type="button"
          whileTap={{ scale: 0.92 }}
          onClick={() => setBurst((b) => b + 1)}
          className="inline-flex items-center gap-2 border-2 border-ink bg-violet-300 px-4 py-2 text-xs font-black shadow-[3px_3px_0_0_#0a0a0a]"
        >
          <Sparkles className="h-4 w-4" /> Trigger Burst
        </fm.button>
        <AnimatePresence>
          {burst > 0 && (
            <div key={burst} className="flex gap-1.5">
              {["bg-sky-300", "bg-rose-300", "bg-emerald-300", "bg-saffron"].map((bg, i) => (
                <fm.span
                  key={i}
                  initial={{ opacity: 1, y: 0, scale: 0.5 }}
                  animate={{ opacity: 0, y: -24, scale: 1.3, rotate: 45 }}
                  transition={{ duration: 0.65, delay: i * 0.04 }}
                  className={`inline-block h-4 w-4 border-2 border-ink ${bg}`}
                />
              ))}
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

const makeAnimConfig = (
  title: string,
  description: string,
  compName: string,
  preview: () => ReactNode,
): AnimDocConfig => ({
  title,
  description,
  fileName: `${compName}Demo.tsx`,
  mdName: `${compName.toLowerCase()}.md`,
  tsxCode: () =>
    `import { ${compName} } from "@sero-ui/react";\n\nexport function ${compName}Demo() {\n  return <${compName} preset="spring" />;\n}`,
  mdCode: () =>
    `# ${compName} — Sero UI Motion Skill\n\n## Rules\n- Powered by motion/react (spring physics & layoutId)\n- Sinhala-safe: animate whole words/containers, never split grapheme clusters`,
  propsList: [
    { name: "preset", type: '"snappy" | "spring" | "dramatic" | "subtle"', defaultVal: '"spring"', description: "Motion physics preset." },
    { name: "trigger", type: '"mount" | "view" | "hover" | "press" | "drag"', defaultVal: '"view"', description: "What triggers the choreography." },
    { name: "stagger", type: "number", defaultVal: "0.06", description: "Seconds between staggered children." },
  ],
  renderPreview: () => preview(),
});

export const animationsCatalog: Record<string, AnimDocConfig> = {
  "text-effects": makeAnimConfig("Text Effects", "Kinetic mask reveals and Sinhala-safe word-level spring pops.", "TextEffects", () => <TextEffectsPreview />),
  "entrance-scroll": makeAnimConfig("Entrance & Scroll", "Staggered cascade grids and viewport-triggered reveals.", "EntranceScroll", () => <EntranceScrollPreview />),
  "hover-micro": makeAnimConfig("Hover & Micro", "Brutal shadow stamps, magnetic cursor pull, and elastic icon morphs.", "HoverMicro", () => <HoverMicroPreview />),
  "background-ambient": makeAnimConfig("Background & Ambient", "Cursor-tracking spotlight mesh and pulsing live status beacons.", "AmbientMotion", () => <AmbientPreview />),
  "transitions-layout": makeAnimConfig("Transitions & Layout", "Shared layoutId sliding pills and fluid grid reflow.", "LayoutTransitions", () => <TransitionsLayoutPreview />),
  "3d-interactive": makeAnimConfig("3D & Interactive", "Pointer-tracking 3D tilt cards and spring-physics draggable elements.", "Interactive3D", () => <Interactive3DPreview />),
  "number-data": makeAnimConfig("Number & Data", "Tabular-nums counters and spring-animated chart bars.", "NumberDataMotion", () => <NumberDataPreview />),
  "media-loading": makeAnimConfig("Media & Loading", "Brutalist block loaders and geometric celebration bursts.", "MediaLoading", () => <MediaLoadingPreview />),
};

export function AnimationsDocPageClient({ slug }: { slug: string }) {
  const config = animationsCatalog[slug];
  if (!config) return null;
  return <NavDocTemplate {...config} category="Animations" />;
}
