"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion as m } from "motion/react";
import { ChevronLeft, ChevronRight, Layers, Orbit } from "lucide-react";
import { useStageActive } from "./shared";

/* -------------------------------------------------------------------------- */
/* 1. Interactive 360° 3D Cylinder Carousel                                   */
/* -------------------------------------------------------------------------- */

const CAROUSEL_CARDS = [
  { title: "Galle Ramparts", tag: "01", bg: "bg-saffron", img: "/images/landing/galle-fort.jpg" },
  { title: "Highland Tea", tag: "02", bg: "bg-emerald-300", img: "/images/landing/ceylon-tea.jpg" },
  { title: "Kandy Handloom", tag: "03", bg: "bg-rose-300", img: "/images/landing/kandy-handloom.jpg" },
  { title: "Galle Ceramics", tag: "04", bg: "bg-sky-300", img: "/images/landing/galle-ceramic.jpg" },
  { title: "Colombo Studio", tag: "05", bg: "bg-violet-300", img: "/images/landing/galle-fort.jpg" },
  { title: "Sigiriya Sky", tag: "06", bg: "bg-lime", img: "/images/landing/ceylon-tea.jpg" },
  { title: "Jaffna Print", tag: "07", bg: "bg-amber-300", img: "/images/landing/kandy-handloom.jpg" },
  { title: "Mirissa Tide", tag: "08", bg: "bg-cyan-300", img: "/images/landing/galle-ceramic.jpg" },
] as const;

export function Interactive3DCarouselStage({
  playing = true,
  radius = 265,
  speed = 1,
}: {
  playing?: boolean;
  radius?: number;
  speed?: number;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const active = useStageActive(stageRef, playing);
  const [angle, setAngle] = useState(0);
  const dragStart = useRef<{ x: number; startAngle: number } | null>(null);

  useEffect(() => {
    if (!active) return;
    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!dragStart.current) {
        setAngle((a) => a - dt * 22 * speed);
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [active, speed]);

  const stepAngle = 360 / CAROUSEL_CARDS.length;

  return (
    <div
      ref={stageRef}
      onPointerDown={(e) => {
        dragStart.current = { x: e.clientX, startAngle: angle };
      }}
      onPointerMove={(e) => {
        if (!dragStart.current) return;
        const dx = e.clientX - dragStart.current.x;
        setAngle(dragStart.current.startAngle + dx * 0.42);
      }}
      onPointerUp={() => {
        dragStart.current = null;
      }}
      onPointerLeave={() => {
        dragStart.current = null;
      }}
      style={{ perspective: 1200 }}
      className="relative flex min-h-[470px] w-full cursor-grab select-none flex-col items-center justify-between overflow-hidden p-6 active:cursor-grabbing"
    >
      <div className="flex w-full items-center justify-between gap-2">
        <span className="border-2 border-ink bg-saffron px-3 py-1 font-mono text-[10px] font-black uppercase tracking-wider text-ink shadow-[2px_2px_0_0_#0a0a0a]">
          360° CYLINDRICAL 3D RING · DRAG OR STEP ANGLES
        </span>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setAngle((a) => a + stepAngle)}
            aria-label="Rotate carousel left"
            className="grid h-8 w-8 place-items-center border-2 border-ink bg-white text-ink shadow-[2px_2px_0_0_#0a0a0a] hover:bg-saffron"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setAngle((a) => a - stepAngle)}
            aria-label="Rotate carousel right"
            className="grid h-8 w-8 place-items-center border-2 border-ink bg-white text-ink shadow-[2px_2px_0_0_#0a0a0a] hover:bg-saffron"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* True 3D Ring Cylinder */}
      <div className="relative my-8 grid flex-1 place-items-center">
        <div
          style={{
            transformStyle: "preserve-3d",
            transform: `rotateX(-7deg) rotateY(${angle.toFixed(2)}deg)`,
          }}
          className="relative h-56 w-44 sm:h-60 sm:w-52"
        >
          {CAROUSEL_CARDS.map((card, i) => {
            const cardTheta = i * stepAngle;
            return (
              <div
                key={card.tag}
                style={{
                  transform: `rotateY(${cardTheta}deg) translateZ(${radius}px)`,
                }}
                className="absolute inset-0 flex flex-col justify-between border-2 border-ink bg-white p-2.5 shadow-[5px_5px_0_0_#0a0a0a]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden border-2 border-ink">
                  <img
                    src={card.img}
                    alt={card.title}
                    draggable={false}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <span
                    className={`absolute left-2 top-2 border border-ink ${card.bg} px-1.5 py-0.5 font-mono text-[10px] font-black text-ink`}
                  >
                    {card.tag}
                  </span>
                </div>
                <div className="pt-2">
                  <p className="text-sm font-black leading-tight text-ink">
                    {card.title}
                  </p>
                  <p className="font-mono text-[10px] font-bold text-ink/55">
                    {cardTheta}° azimuth
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <p className="font-mono text-[11px] font-bold text-ink/65">
        Heading: {(((Math.round(-angle) % 360) + 360) % 360)}° · 8 spatial panels at {radius}px radius
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Interactive 3D Fibonacci Particle Globe / Sphere                        */
/* -------------------------------------------------------------------------- */

const BEACON_SETS: Record<"global" | "sri-lanka", Record<number, string>> = {
  global: {
    8: "COLOMBO",
    22: "GALLE",
    36: "TOKYO",
    48: "LONDON",
    54: "SAN FRANCISCO",
  },
  "sri-lanka": {
    6: "COLOMBO",
    18: "GALLE",
    30: "KANDY",
    42: "JAFFNA",
    52: "TRINCOMALEE",
  },
};

export function Interactive3DSphereStage({
  playing = true,
  nodeCount = 88,
  beaconSet = "global",
}: {
  playing?: boolean;
  nodeCount?: number;
  beaconSet?: "global" | "sri-lanka";
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const active = useStageActive(stageRef, playing);
  const [rot, setRot] = useState({ x: 0.3, y: 0 });
  const pointerVel = useRef({ vx: 0.012, vy: 0.004 });

  // Generate evenly-distributed points on a unit sphere via Fibonacci lattice
  const sphereNodes = useMemo(() => {
    const count = Math.max(24, nodeCount);
    const beacons = BEACON_SETS[beaconSet];
    const golden = Math.PI * (3 - Math.sqrt(5));
    return Array.from({ length: count }, (_, i) => {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = golden * i;
      return {
        id: i,
        x: Math.cos(theta) * r,
        y,
        z: Math.sin(theta) * r,
        beacon: beacons[i] ?? null,
      };
    });
  }, [nodeCount, beaconSet]);

  useEffect(() => {
    if (!active) return;
    let raf = 0;
    const tick = () => {
      setRot((prev) => ({
        x: prev.x + pointerVel.current.vy,
        y: prev.y + pointerVel.current.vx,
      }));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active]);

  const radius = 152;
  const cosY = Math.cos(rot.y);
  const sinY = Math.sin(rot.y);
  const cosX = Math.cos(rot.x);
  const sinX = Math.sin(rot.x);

  const projected = sphereNodes
    .map((n) => {
      const x1 = n.x * cosY - n.z * sinY;
      const z1 = n.z * cosY + n.x * sinY;
      const y2 = n.y * cosX - z1 * sinX;
      const z2 = z1 * cosX + n.y * sinX;
      const depthScale = (z2 + 2.2) / 2.6;
      return {
        ...n,
        px: x1 * radius,
        py: y2 * radius,
        pz: z2,
        scale: depthScale,
      };
    })
    .sort((a, b) => a.pz - b.pz);

  return (
    <div
      ref={stageRef}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        pointerVel.current = { vx: nx * 0.055, vy: ny * 0.045 };
      }}
      onMouseLeave={() => {
        pointerVel.current = { vx: 0.014, vy: 0.004 };
      }}
      className="relative flex min-h-[460px] w-full flex-col items-center justify-center overflow-hidden bg-[#0e111b] p-6 text-white"
    >
      <span className="absolute left-5 top-5 border-2 border-white/80 bg-black/60 px-3 py-1 font-mono text-[10px] font-black uppercase tracking-wider text-amber-300">
        {nodeCount}-NODE FIBONACCI 3D SPHERE · {beaconSet.toUpperCase()} BEACONS
      </span>

      {/* Equatorial Halo Ring */}
      <div
        aria-hidden
        className="pointer-events-none absolute h-[310px] w-[310px] rounded-full border border-sky-400/25 shadow-[0_0_60px_rgba(56,189,248,0.18)]"
      />

      {/* 3D Projected Nodes */}
      <div className="relative h-[340px] w-[340px]">
        {projected.map((node) => {
          const opacity = Math.max(0.16, (node.pz + 1.15) / 2.15);
          const isBeacon = Boolean(node.beacon);
          return (
            <div
              key={node.id}
              style={{
                transform: `translate3d(${(170 + node.px).toFixed(1)}px, ${(170 + node.py).toFixed(1)}px, 0) translate(-50%, -50%) scale(${node.scale.toFixed(2)})`,
                opacity,
              }}
              className="pointer-events-none absolute left-0 top-0 will-change-transform"
            >
              {isBeacon ? (
                <span className="inline-flex items-center gap-1 border border-black bg-saffron px-1.5 py-0.5 font-mono text-[9px] font-black text-ink shadow-[2px_2px_0_0_#000]">
                  <span className="h-1.5 w-1.5 rounded-full bg-rose-600" />
                  {node.beacon}
                </span>
              ) : (
                <span
                  className={`block h-2.5 w-2.5 rounded-full ${
                    node.id % 3 === 0
                      ? "bg-sky-400"
                      : node.id % 3 === 1
                        ? "bg-emerald-400"
                        : "bg-amber-300"
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. 3D Exploded Product Showcase + Planetary Orbiting Satellites            */
/* -------------------------------------------------------------------------- */

export function OrbitProductShowcase3D({
  exploded: controlledExploded,
  onExplodedChange,
  playing = true,
}: {
  exploded?: boolean;
  onExplodedChange?: (next: boolean) => void;
  playing?: boolean;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const active = useStageActive(stageRef, playing);
  const [uncontrolledExploded, setUncontrolledExploded] = useState(true);
  const isExploded = controlledExploded ?? uncontrolledExploded;
  const toggleExploded = () => {
    const next = !isExploded;
    setUncontrolledExploded(next);
    onExplodedChange?.(next);
  };
  const [view, setView] = useState({ rx: -22, ry: 32 });

  return (
    <div
      ref={stageRef}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        setView({ rx: -18 - ny * 34, ry: 24 + nx * 64 });
      }}
      style={{ perspective: 1150 }}
      className="relative flex min-h-[470px] w-full flex-col items-center justify-between overflow-hidden p-6"
    >
      <div className="flex w-full flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 border-2 border-ink bg-violet-300 px-3 py-1 font-mono text-[10px] font-black uppercase text-ink shadow-[2px_2px_0_0_#0a0a0a]">
          <Orbit className="h-3.5 w-3.5" /> 3D EXPLODED LAYER STACK + PLANETARY ORBITALS
        </span>

        <button
          type="button"
          onClick={toggleExploded}
          className={`inline-flex items-center gap-1.5 border-2 border-ink px-3 py-1 font-mono text-[10px] font-black uppercase text-ink shadow-[2px_2px_0_0_#0a0a0a] ${
            isExploded ? "bg-saffron" : "bg-white"
          }`}
        >
          <Layers className="h-3.5 w-3.5" />
          {isExploded ? "Collapse Z-Stack" : "Explode Z-Layers"}
        </button>
      </div>

      {/* Central 3D Stage */}
      <div className="relative my-8 grid flex-1 place-items-center">
        <m.div
          animate={{ rotateX: view.rx, rotateY: view.ry }}
          transition={{ type: "spring", stiffness: 180, damping: 22 }}
          style={{ transformStyle: "preserve-3d" }}
          className="relative h-52 w-72 sm:h-56 sm:w-80"
        >
          {/* Layer 1: Base Chassis (-55Z) */}
          <m.div
            animate={{ z: isExploded ? -60 : 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className="absolute inset-0 border-2 border-ink bg-ink p-4 text-paper shadow-[8px_8px_0_0_rgba(10,10,10,0.3)]"
          >
            <p className="font-mono text-[10px] font-bold uppercase text-amber-300">
              Z-Layer 01 · Base UI A11y Core
            </p>
          </m.div>

          {/* Layer 2: Token Grid (0Z) */}
          <m.div
            animate={{ z: isExploded ? 0 : 4 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className="absolute inset-3 border-2 border-ink bg-sky-300 p-4 text-ink shadow-[4px_4px_0_0_#0a0a0a]"
          >
            <p className="font-mono text-[10px] font-black uppercase">
              Z-Layer 02 · 6 Perceptual Themes
            </p>
          </m.div>

          {/* Layer 3: Motion Surface (+60Z) */}
          <m.div
            animate={{ z: isExploded ? 60 : 8 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className="absolute inset-6 flex flex-col justify-between border-2 border-ink bg-saffron p-4 text-ink shadow-[4px_4px_0_0_#0a0a0a]"
          >
            <span className="font-mono text-[10px] font-black uppercase">
              Z-Layer 03 · Spring Engine
            </span>
            <p className="text-xl font-black tracking-tight">SERO ARTIFACT</p>
          </m.div>

          {/* Layer 4: Floating HUD Badge (+115Z) */}
          <m.div
            animate={{ z: isExploded ? 115 : 14 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className="absolute right-4 top-4 border-2 border-ink bg-emerald-300 px-3 py-1.5 font-mono text-xs font-black text-ink shadow-[3px_3px_0_0_#0a0a0a]"
          >
            +115px Z-DEPTH
          </m.div>

          {/* Tilted 3D Planetary Orbit Ring + Orbiting Satellites */}
          <m.div
            aria-hidden
            animate={active ? { rotateZ: 360 } : undefined}
            transition={{ repeat: Infinity, duration: 9, ease: "linear" }}
            style={{
              transformStyle: "preserve-3d",
              transform: "rotateX(72deg)",
            }}
            className="pointer-events-none absolute -inset-16 rounded-full border-2 border-dashed border-ink/55"
          >
            <span className="absolute -top-3 left-1/2 h-6 w-6 -translate-x-1/2 rounded-full border-2 border-ink bg-rose-400 shadow-[2px_2px_0_0_#0a0a0a]" />
            <span className="absolute -bottom-2.5 left-1/2 h-5 w-5 -translate-x-1/2 rounded-full border-2 border-ink bg-lime shadow-[2px_2px_0_0_#0a0a0a]" />
          </m.div>
        </m.div>
      </div>

      <p className="font-mono text-[11px] font-bold text-ink/65">
        Move cursor across stage to inspect 3D elevation &amp; orbital planes
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. 3D Depth Card Stack + Extruded 3D Typography + Spatial Floor Grid       */
/* -------------------------------------------------------------------------- */

const DEPTH_DECK = [
  { id: "c1", title: "01 · Spatial Typography", desc: "True multi-layer Z-extrusion stack", bg: "bg-saffron" },
  { id: "c2", title: "02 · Depth Card Queue", desc: "Click to cycle cards forward along +Z", bg: "bg-sky-300" },
  { id: "c3", title: "03 · Perspective Floor", desc: "Dynamic horizon reacting to pointer", bg: "bg-emerald-300" },
  { id: "c4", title: "04 · Ceylon Brutal 3D", desc: "Zero WebGL bloat, pure 60fps matrices", bg: "bg-rose-300" },
];

export function SpatialDepthStackGridStage({
  headline = "SPATIAL 3D",
  extrusionDepth = 6,
  zStep = 55,
}: {
  headline?: string;
  extrusionDepth?: 4 | 6 | 9;
  zStep?: number;
} = {}) {
  const [cards, setCards] = useState(DEPTH_DECK);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const layers = Array.from({ length: extrusionDepth }, (_, i) => extrusionDepth - i);

  const cycleDeck = () => {
    setCards((prev) => [...prev.slice(1), prev[0]]);
  };

  return (
    <div
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setPointer({
          x: (e.clientX - r.left) / r.width - 0.5,
          y: (e.clientY - r.top) / r.height - 0.5,
        });
      }}
      onMouseLeave={() => setPointer({ x: 0, y: 0 })}
      style={{ perspective: 1100 }}
      className="relative flex min-h-[460px] w-full flex-col items-center justify-between gap-6 overflow-hidden p-6 sm:p-10"
    >
      {/* Interactive Spatial Perspective Floor */}
      <div
        aria-hidden
        style={{
          transform: `rotateX(${(62 - pointer.y * 12).toFixed(1)}deg) rotateZ(${(pointer.x * 16).toFixed(1)}deg) scale(1.7)`,
          transformOrigin: "center 85%",
          backgroundImage:
            "linear-gradient(to right, rgba(10,10,10,0.16) 1.5px, transparent 1.5px), linear-gradient(to bottom, rgba(10,10,10,0.16) 1.5px, transparent 1.5px)",
          backgroundSize: "40px 40px",
        }}
        className="pointer-events-none absolute inset-0"
      />

      {/* Floating 3D Extruded Typography */}
      <div
        style={{
          transformStyle: "preserve-3d",
          transform: `rotateX(${(-pointer.y * 24).toFixed(1)}deg) rotateY(${(pointer.x * 28).toFixed(1)}deg)`,
        }}
        className="relative mt-2 select-none"
      >
        {layers.map((layer) => (
          <span
            key={layer}
            aria-hidden
            style={{ transform: `translateZ(${-layer * 4}px)` }}
            className="pointer-events-none absolute inset-0 text-4xl font-black tracking-tight text-saffron sm:text-6xl"
          >
            {headline}
          </span>
        ))}
        <h3
          style={{ transform: "translateZ(6px)" }}
          className="relative text-4xl font-black tracking-tight text-ink sm:text-6xl"
        >
          {headline}
        </h3>
      </div>

      {/* Interactive 3D Z-Depth Card Stack */}
      <div
        onClick={cycleDeck}
        style={{ transformStyle: "preserve-3d" }}
        className="relative mb-4 h-44 w-full max-w-md cursor-pointer"
      >
        {cards.map((card, idx) => (
          <m.div
            key={card.id}
            animate={{
              z: -idx * zStep,
              y: -idx * 18,
              scale: 1 - idx * 0.06,
              rotateX: pointer.y * -10,
              rotateY: pointer.x * 14,
            }}
            transition={{ type: "spring", stiffness: 320, damping: 24 }}
            style={{ zIndex: cards.length - idx }}
            className={`absolute inset-0 flex flex-col justify-between border-2 border-ink ${card.bg} p-5 text-ink shadow-[6px_6px_0_0_#0a0a0a]`}
          >
            <div className="flex items-center justify-between">
              <span className="border border-ink bg-white px-2 py-0.5 font-mono text-[10px] font-black">
                Z-OFFSET: {-idx * zStep}px
              </span>
              <span className="font-mono text-[10px] font-black uppercase">
                CLICK TO CYCLE →
              </span>
            </div>
            <div>
              <h4 className="text-xl font-black tracking-tight">{card.title}</h4>
              <p className="mt-1 text-xs font-semibold text-ink/80">
                {card.desc}
              </p>
            </div>
          </m.div>
        ))}
      </div>
    </div>
  );
}
