"use client";

import { useEffect, useId, useRef, useState } from "react";
import { motion as m } from "motion/react";
import { useStageActive } from "./shared";

/* -------------------------------------------------------------------------- */
/* 1. Aurora Flow + Animated Mesh Gradient + Liquid Gradient World            */
/* -------------------------------------------------------------------------- */

const AURORA_PALETTES = {
  ceylon: ["#ffb703", "#ff5e5b", "#04a3a0", "#c9f24a"],
  monsoon: ["#34d399", "#0ea5e9", "#6366f1", "#2dd4bf"],
  solar: ["#fb7185", "#f59e0b", "#c084fc", "#fde047"],
} as const;

export function AuroraLiquidMeshWorld({
  variant = "aurora",
  palette = "ceylon",
  playing = true,
}: {
  variant?: "aurora" | "mesh" | "liquid";
  palette?: keyof typeof AURORA_PALETTES;
  playing?: boolean;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const active = useStageActive(stageRef, playing);
  const [pointer, setPointer] = useState({ x: 50, y: 50 });
  const colors = AURORA_PALETTES[palette];

  return (
    <div
      ref={stageRef}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setPointer({
          x: ((e.clientX - r.left) / r.width) * 100,
          y: ((e.clientY - r.top) / r.height) * 100,
        });
      }}
      className="relative flex min-h-[460px] w-full items-center justify-center overflow-hidden bg-[#0c0d14] p-6 text-white"
    >
      {/* Flowing Multi-Field Color Orbs / Aurora Curtains */}
      <m.div
        aria-hidden
        animate={
          active
            ? {
                x: ["-18%", "22%", "-12%", "-18%"],
                y: ["-12%", "14%", "-20%", "-12%"],
                rotate: [0, 45, -25, 0],
                scale: variant === "aurora" ? [1, 1.35, 0.95, 1] : [1.1, 1.4, 1.1],
              }
            : undefined
        }
        transition={{ repeat: Infinity, duration: 13, ease: "easeInOut" }}
        style={{
          background: `radial-gradient(ellipse at center, ${colors[0]}cc 0%, transparent 68%)`,
        }}
        className={`pointer-events-none absolute -left-20 -top-20 ${
          variant === "aurora" ? "h-[360px] w-[720px] skew-y-12" : "h-[460px] w-[460px]"
        } rounded-full blur-3xl`}
      />

      <m.div
        aria-hidden
        animate={
          active
            ? {
                x: ["20%", "-24%", "15%", "20%"],
                y: ["16%", "-18%", "20%", "16%"],
                rotate: [0, -60, 30, 0],
                scale: [1.2, 0.9, 1.3, 1.2],
              }
            : undefined
        }
        transition={{ repeat: Infinity, duration: 16, ease: "easeInOut" }}
        style={{
          background: `radial-gradient(ellipse at center, ${colors[1]}cc 0%, transparent 68%)`,
        }}
        className={`pointer-events-none absolute -bottom-24 -right-16 ${
          variant === "aurora" ? "h-[340px] w-[680px] -skew-y-12" : "h-[480px] w-[480px]"
        } rounded-full blur-3xl`}
      />

      <m.div
        aria-hidden
        animate={
          active
            ? {
                x: ["-10%", "18%", "-22%", "-10%"],
                y: ["22%", "-16%", "8%", "22%"],
                scale: [0.95, 1.3, 1.05, 0.95],
              }
            : undefined
        }
        transition={{ repeat: Infinity, duration: 11, ease: "easeInOut" }}
        style={{
          background: `radial-gradient(circle at center, ${colors[2]}d9 0%, transparent 66%)`,
        }}
        className="pointer-events-none absolute h-[420px] w-[520px] rounded-full blur-3xl"
      />

      {/* Pointer-Interactive Fourth Harmonic Field */}
      <div
        aria-hidden
        style={{
          left: `${pointer.x}%`,
          top: `${pointer.y}%`,
          transform: "translate(-50%, -50%)",
          background: `radial-gradient(circle, ${colors[3]}aa 0%, transparent 68%)`,
        }}
        className="pointer-events-none absolute h-80 w-80 rounded-full blur-3xl transition-[left,top] duration-150 ease-out"
      />

      {/* Liquid Swirl Ribbons for "liquid" mode */}
      {variant === "liquid" && (
        <m.div
          aria-hidden
          animate={active ? { rotate: [0, 360] } : undefined}
          transition={{ repeat: Infinity, duration: 24, ease: "linear" }}
          style={{
            background: `conic-gradient(from 45deg, ${colors[0]}55, ${colors[1]}66, ${colors[2]}66, ${colors[3]}55, ${colors[0]}55)`,
          }}
          className="pointer-events-none absolute h-[640px] w-[640px] rounded-full opacity-75 mix-blend-screen blur-2xl"
        />
      )}

      {/* Subtle Editorial Grid Overlay */}
      <div
        aria-hidden
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.16) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
        }}
        className="pointer-events-none absolute inset-0 opacity-45"
      />

      {/* Foreground Glass/Brutalist Showcase Plaque */}
      <div className="relative z-10 max-w-lg border-2 border-white/80 bg-black/45 p-6 text-center backdrop-blur-md shadow-[6px_6px_0_0_#ffb703]">
        <span className="border border-white/50 bg-saffron px-2.5 py-0.5 font-mono text-[10px] font-black uppercase tracking-widest text-ink">
          {variant === "aurora"
            ? "AURORA RIBBON FLOW"
            : variant === "mesh"
              ? "MULTI-FIELD MESH GRADIENT"
              : "LIQUID CONIC COLOR WORLD"}
        </span>
        <h3 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-5xl">
          LIVING ATMOSPHERE
        </h3>
        <p className="mt-2 text-xs font-medium text-white/80 sm:text-sm">
          Four independent pigment fields blend continuously while a reactive
          fifth light-well tracks your pointer across the canvas.
        </p>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Canvas Universe: Particle Constellation + 3D Warp Starfield + Rain      */
/* -------------------------------------------------------------------------- */

const RAIN_GLYPH_SETS = {
  mixed: "අකගචටතනපමරලවසஅகசடதபமயரலவ01SERO",
  si: "අආඇඈඉඊඋඌඑඒඔඕකගචජටඩතදනපබමයරලවශෂසහළ",
  ta: "அஆஇஈஉஊஎஏஐஒஓகஙசஞடணதநபமயரலவழளறன",
  cyber: "01SEROUIΔΩΣΞ⚡#X9742",
} as const;

export function ParticleStarfieldUniverse({
  world = "particles",
  rainScript = "mixed",
  speed = 1,
  playing = true,
}: {
  world?: "particles" | "starfield" | "rain";
  rainScript?: "mixed" | "si" | "ta" | "cyber";
  speed?: number;
  playing?: boolean;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const active = useStageActive(stageRef, playing);
  const mouseRef = useRef<{ x: number; y: number; active: boolean; pulse: number }>({
    x: 0.5,
    y: 0.5,
    active: false,
    pulse: 0,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 800;
    let height = 460;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(320, rect.width);
      height = Math.max(320, rect.height);
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    // Initialize state for all 3 canvas worlds
    const particles = Array.from({ length: 95 }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 1.3,
      vy: (Math.random() - 0.5) * 1.3,
      r: 1.8 + (i % 4) * 1.1,
      color: ["#ffb703", "#38bdf8", "#34d399", "#fb7185", "#c9f24a"][i % 5],
    }));

    const stars = Array.from({ length: 220 }, () => ({
      x: (Math.random() - 0.5) * 1600,
      y: (Math.random() - 0.5) * 1000,
      z: Math.random() * 1000 + 20,
      pz: 0,
    }));

    const glyphs = RAIN_GLYPH_SETS[rainScript];
    const cols = 42;
    const drops = Array.from({ length: cols }, () => Math.random() * -30);

    let raf = 0;

    const renderFrame = () => {
      if (world === "particles") {
        ctx.fillStyle = "#0e1017";
        ctx.fillRect(0, 0, width, height);

        const mx = mouseRef.current.x * width;
        const my = mouseRef.current.y * height;

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          if (active) {
            p.x += p.vx * speed;
            p.y += p.vy * speed;
            if (p.x < 0 || p.x > width) p.vx *= -1;
            if (p.y < 0 || p.y > height) p.vy *= -1;

            if (mouseRef.current.active) {
              const dx = mx - p.x;
              const dy = my - p.y;
              const d = Math.hypot(dx, dy);
              if (d < 170 && d > 2) {
                const force = mouseRef.current.pulse > 0 ? -2.8 : 0.45;
                p.x += (dx / d) * force;
                p.y += (dy / d) * force;
              }
            }
          }

          // Constellation lines
          for (let j = i + 1; j < particles.length; j++) {
            const q = particles[j];
            const dist = Math.hypot(p.x - q.x, p.y - q.y);
            if (dist < 105) {
              ctx.strokeStyle = `rgba(255, 183, 3, ${((1 - dist / 105) * 0.35).toFixed(3)})`;
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(q.x, q.y);
              ctx.stroke();
            }
          }

          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
        if (mouseRef.current.pulse > 0) mouseRef.current.pulse -= 1;
      } else if (world === "starfield") {
        ctx.fillStyle = "rgba(9, 11, 19, 0.36)";
        ctx.fillRect(0, 0, width, height);

        const cx = width * (0.5 + (mouseRef.current.x - 0.5) * 0.35);
        const cy = height * (0.5 + (mouseRef.current.y - 0.5) * 0.35);

        for (const s of stars) {
          s.pz = s.z;
          if (active) {
            s.z -= 11 * speed;
            if (s.z <= 8) {
              s.x = (Math.random() - 0.5) * 1600;
              s.y = (Math.random() - 0.5) * 1000;
              s.z = 1000;
              s.pz = 1000;
            }
          }

          const sx = cx + (s.x / s.z) * 340;
          const sy = cy + (s.y / s.z) * 340;
          const px = cx + (s.x / s.pz) * 340;
          const py = cy + (s.y / s.pz) * 340;
          const radius = Math.max(0.7, (1 - s.z / 1000) * 3.4);

          ctx.strokeStyle = s.z < 340 ? "#ffb703" : "#bae6fd";
          ctx.lineWidth = radius;
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(sx, sy);
          ctx.stroke();
        }
      } else {
        // Indic + Cyber Digital Rain
        ctx.fillStyle = "rgba(10, 14, 18, 0.18)";
        ctx.fillRect(0, 0, width, height);
        const colW = width / cols;
        ctx.font = "bold 16px monospace";

        for (let i = 0; i < drops.length; i++) {
          const ch = glyphs[Math.floor(Math.random() * glyphs.length)];
          const x = i * colW + 6;
          const y = drops[i] * 20;

          ctx.fillStyle = i % 5 === 0 ? "#ffb703" : "#34d399";
          ctx.fillText(ch, x, y);

          if (active) {
            drops[i] += 0.42 * speed;
            if (y > height && Math.random() > 0.96) {
              drops[i] = 0;
            }
          }
        }
      }

      if (active) {
        raf = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [world, rainScript, active, speed]);

  return (
    <div
      ref={stageRef}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mouseRef.current.x = (e.clientX - r.left) / r.width;
        mouseRef.current.y = (e.clientY - r.top) / r.height;
        mouseRef.current.active = true;
      }}
      onMouseLeave={() => {
        mouseRef.current.active = false;
      }}
      onClick={() => {
        mouseRef.current.pulse = 16;
      }}
      className="relative flex min-h-[460px] w-full cursor-crosshair items-end justify-between overflow-hidden bg-[#0a0d14] p-6"
    >
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      <div className="relative z-10 border-2 border-white/80 bg-black/60 px-4 py-3 text-white backdrop-blur-sm shadow-[4px_4px_0_0_#ffb703]">
        <p className="font-mono text-[10px] font-black uppercase tracking-widest text-amber-300">
          {world === "particles"
            ? "PARTICLE CONSTELLATION · MOVE TO ATTRACT · CLICK FOR SHOCKWAVE"
            : world === "starfield"
              ? "3D PERSPECTIVE STARFIELD · STEER VANISHING POINT WITH CURSOR"
              : "SINHALA • TAMIL • CYBER DIGITAL STREAM"}
        </p>
        <h3 className="mt-1 text-2xl font-black tracking-tight">
          {world === "particles"
            ? "Interactive Particle Universe"
            : world === "starfield"
              ? "3D Warp Starfield"
              : "Indic Digital Rain"}
        </h3>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Liquid Blob Metaball World + Multi-Layer Wave Ocean                     */
/* -------------------------------------------------------------------------- */

export function LiquidBlobWaveWorld({
  mode = "blobs",
  speed = 1,
  playing = true,
}: {
  mode?: "blobs" | "ocean";
  speed?: number;
  playing?: boolean;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const active = useStageActive(stageRef, playing);
  const gooId = useId().replace(/:/g, "");
  const [cursor, setCursor] = useState({ x: 50, y: 50 });

  return (
    <div
      ref={stageRef}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setCursor({
          x: ((e.clientX - r.left) / r.width) * 100,
          y: ((e.clientY - r.top) / r.height) * 100,
        });
      }}
      className="relative flex min-h-[460px] w-full items-center justify-center overflow-hidden p-6"
    >
      {mode === "blobs" ? (
        <>
          <svg aria-hidden className="pointer-events-none absolute h-0 w-0">
            <defs>
              <filter id={`metaball-goo-${gooId}`}>
                <feGaussianBlur
                  in="SourceGraphic"
                  stdDeviation="18"
                  result="blur"
                />
                <feColorMatrix
                  in="blur"
                  mode="matrix"
                  values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 28 -11"
                />
              </filter>
            </defs>
          </svg>

          <div
            aria-hidden
            style={{ filter: `url(#metaball-goo-${gooId})` }}
            className="pointer-events-none absolute inset-0"
          >
            {[
              { size: "h-48 w-48", bg: "bg-saffron", dx: ["18%", "58%", "28%"], dy: ["22%", "52%", "22%"], dur: 9 },
              { size: "h-56 w-56", bg: "bg-rose-400", dx: ["62%", "26%", "62%"], dy: ["18%", "58%", "18%"], dur: 11 },
              { size: "h-44 w-44", bg: "bg-sky-400", dx: ["42%", "70%", "42%"], dy: ["60%", "24%", "60%"], dur: 8.5 },
              { size: "h-40 w-40", bg: "bg-emerald-400", dx: ["24%", "48%", "24%"], dy: ["56%", "28%", "56%"], dur: 10 },
              { size: "h-36 w-36", bg: "bg-violet-400", dx: ["54%", "34%", "54%"], dy: ["34%", "64%", "34%"], dur: 7.5 },
            ].map((b, idx) => (
              <m.div
                key={idx}
                animate={
                  active
                    ? {
                        left: b.dx,
                        top: b.dy,
                        scale: [1, 1.22, 0.88, 1],
                      }
                    : undefined
                }
                transition={{
                  repeat: Infinity,
                  duration: b.dur / Math.max(0.4, speed),
                  ease: "easeInOut",
                }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full ${b.size} ${b.bg}`}
              />
            ))}

            {/* Cursor-Driven Master Metaball */}
            <div
              style={{
                left: `${cursor.x}%`,
                top: `${cursor.y}%`,
              }}
              className="absolute h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-saffron transition-[left,top] duration-75"
            />
          </div>

          <div className="relative z-10 border-2 border-ink bg-white/90 px-6 py-4 text-center shadow-[6px_6px_0_0_#0a0a0a] backdrop-blur-sm">
            <span className="font-mono text-[10px] font-black uppercase tracking-widest text-ink/60">
              SVG GOOEY METABALL FUSION · MOVE POINTER TO MERGE BLOBS
            </span>
            <h3 className="mt-1 text-3xl font-black tracking-tight text-ink sm:text-4xl">
              LIQUID BLOB WORLD
            </h3>
          </div>
        </>
      ) : (
        <>
          {/* Multi-Layer Animated Wave Ocean */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-amber-200/45 via-sky-200/50 to-sky-900" />

          {/* Glowing Horizon Sun */}
          <m.div
            aria-hidden
            animate={active ? { y: [-8, 10, -8], scale: [1, 1.06, 1] } : undefined}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
            className="pointer-events-none absolute top-10 h-28 w-28 rounded-full border-2 border-ink bg-saffron shadow-[0_0_50px_#ffb703]"
          />

          {[
            { bottom: "34%", dur: 14, color: "#38bdf8", opacity: 0.55, h: "h-40" },
            { bottom: "22%", dur: 10, color: "#0284c7", opacity: 0.72, h: "h-44" },
            { bottom: "10%", dur: 7.5, color: "#0369a1", opacity: 0.85, h: "h-48" },
            { bottom: "-2%", dur: 5.5, color: "#0c4a6e", opacity: 0.96, h: "h-48" },
          ].map((wave, idx) => (
            <m.svg
              key={idx}
              aria-hidden
              viewBox="0 0 1200 120"
              preserveAspectRatio="none"
              animate={active ? { x: ["0%", "-50%"] } : undefined}
              transition={{
                repeat: Infinity,
                duration: wave.dur / Math.max(0.4, speed),
                ease: "linear",
              }}
              style={{ bottom: wave.bottom, opacity: wave.opacity }}
              className={`pointer-events-none absolute left-0 w-[200%] ${wave.h}`}
            >
              <path
                d="M0,60 C150,115 300,5 450,60 C600,115 750,5 900,60 C1050,115 1125,30 1200,60 L1200,120 L0,120 Z"
                fill={wave.color}
                stroke="#0a0a0a"
                strokeWidth="2"
              />
            </m.svg>
          ))}

          <div className="relative z-10 border-2 border-ink bg-white px-6 py-4 text-center shadow-[6px_6px_0_0_#0a0a0a]">
            <span className="font-mono text-[10px] font-black uppercase tracking-widest text-ink/60">
              4-STRATA HARMONIC PARALLAX WAVES
            </span>
            <h3 className="mt-1 text-3xl font-black tracking-tight text-ink sm:text-4xl">
              CEYLON WAVE OCEAN
            </h3>
          </div>
        </>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Interactive 3D Grid + Floating Geometry + Energy Field + Doodle World   */
/* -------------------------------------------------------------------------- */

export function SpatialDoodleEnergyWorld({
  scene = "grid",
  playing = true,
}: {
  scene?: "grid" | "energy" | "doodle";
  playing?: boolean;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const active = useStageActive(stageRef, playing);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [boilFrame, setBoilFrame] = useState(0);

  // Classic 7fps hand-drawn line boil in Doodle Universe mode
  useEffect(() => {
    if (!active || scene !== "doodle") return;
    const id = window.setInterval(() => {
      setBoilFrame((f) => (f + 1) % 3);
    }, 145);
    return () => window.clearInterval(id);
  }, [active, scene]);

  return (
    <div
      ref={stageRef}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setTilt({
          x: (e.clientX - r.left) / r.width - 0.5,
          y: (e.clientY - r.top) / r.height - 0.5,
        });
      }}
      style={{ perspective: 950 }}
      className="relative flex min-h-[460px] w-full items-center justify-center overflow-hidden p-6"
    >
      {scene === "grid" && (
        <>
          <div className="pointer-events-none absolute inset-0 bg-[#101322]" />

          {/* Perspective Horizon Grid */}
          <m.div
            aria-hidden
            animate={active ? { backgroundPositionY: ["0px", "48px"] } : undefined}
            transition={{ repeat: Infinity, duration: 1.6, ease: "linear" }}
            style={{
              transform: `rotateX(64deg) rotateZ(${(tilt.x * 14).toFixed(2)}deg) scale(1.85)`,
              transformOrigin: "center 70%",
              backgroundImage:
                "linear-gradient(to right, rgba(56,189,248,0.35) 1.5px, transparent 1.5px), linear-gradient(to bottom, rgba(255,183,3,0.35) 1.5px, transparent 1.5px)",
              backgroundSize: "48px 48px",
            }}
            className="pointer-events-none absolute inset-0"
          />

          {/* Floating True 3D Wire-Ink Cubes */}
          {[
            { pos: "left-12 top-14", size: 56, bg: "bg-saffron/85", dur: 11 },
            { pos: "right-14 top-16", size: 64, bg: "bg-sky-400/85", dur: 14 },
            { pos: "bottom-16 left-20", size: 48, bg: "bg-rose-400/85", dur: 9 },
          ].map((cube, idx) => {
            const half = cube.size / 2;
            return (
              <m.div
                key={idx}
                aria-hidden
                animate={
                  active
                    ? {
                        rotateX: [0, 360],
                        rotateY: [0, 360],
                        y: [-12, 12, -12],
                      }
                    : undefined
                }
                transition={{
                  rotateX: { repeat: Infinity, duration: cube.dur, ease: "linear" },
                  rotateY: { repeat: Infinity, duration: cube.dur * 1.3, ease: "linear" },
                  y: { repeat: Infinity, duration: 3.6, ease: "easeInOut" },
                }}
                style={{
                  width: cube.size,
                  height: cube.size,
                  transformStyle: "preserve-3d",
                }}
                className={`pointer-events-none absolute ${cube.pos} hidden sm:block`}
              >
                {[
                  `rotateY(0deg) translateZ(${half}px)`,
                  `rotateY(180deg) translateZ(${half}px)`,
                  `rotateY(90deg) translateZ(${half}px)`,
                  `rotateY(-90deg) translateZ(${half}px)`,
                  `rotateX(90deg) translateZ(${half}px)`,
                  `rotateX(-90deg) translateZ(${half}px)`,
                ].map((tr, fIdx) => (
                  <div
                    key={fIdx}
                    style={{ transform: tr }}
                    className={`absolute inset-0 border-2 border-white ${cube.bg}`}
                  />
                ))}
              </m.div>
            );
          })}

          <div className="relative z-10 border-2 border-white bg-black/70 px-6 py-4 text-center text-white shadow-[6px_6px_0_0_#ffb703]">
            <span className="font-mono text-[10px] font-black uppercase tracking-widest text-sky-300">
              3D PERSPECTIVE HORIZON + FLOATING POLYHEDRA
            </span>
            <h3 className="mt-1 text-3xl font-black tracking-tight sm:text-4xl">
              SPATIAL GRID UNIVERSE
            </h3>
          </div>
        </>
      )}

      {scene === "energy" && (
        <>
          <div className="pointer-events-none absolute inset-0 bg-[#0b0f19]" />

          {/* Expanding Resonance Energy Waves */}
          {[0, 1, 2, 3].map((ring) => (
            <m.div
              key={ring}
              aria-hidden
              animate={
                active
                  ? {
                      scale: [0.25, 2.5],
                      opacity: [0.9, 0],
                    }
                  : undefined
              }
              transition={{
                repeat: Infinity,
                duration: 3.6,
                delay: ring * 0.9,
                ease: "easeOut",
              }}
              style={{
                transform: `translate(${tilt.x * 50}px, ${tilt.y * 50}px)`,
              }}
              className="pointer-events-none absolute h-44 w-44 rounded-full border-2 border-saffron shadow-[0_0_25px_#ffb703]"
            />
          ))}

          {/* Counter-Rotating SVG Arc Rings */}
          <m.svg
            aria-hidden
            viewBox="0 0 320 320"
            animate={active ? { rotate: 360 } : undefined}
            transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
            className="pointer-events-none absolute h-80 w-80"
          >
            <circle
              cx="160"
              cy="160"
              r="138"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="3"
              strokeDasharray="70 36 20 36"
            />
            <circle
              cx="160"
              cy="160"
              r="104"
              fill="none"
              stroke="#34d399"
              strokeWidth="2.5"
              strokeDasharray="40 24"
            />
          </m.svg>

          <div className="relative z-10 border-2 border-saffron bg-black/75 px-6 py-4 text-center text-white shadow-[0_0_30px_rgba(255,183,3,0.35)]">
            <span className="font-mono text-[10px] font-black uppercase tracking-widest text-amber-300">
              RESONANCE PULSE RINGS + ORBITAL ARCS
            </span>
            <h3 className="mt-1 text-3xl font-black tracking-tight sm:text-4xl">
              ENERGY FIELD CORE
            </h3>
          </div>
        </>
      )}

      {scene === "doodle" && (
        <>
          {/* Field Notebook Graph Paper */}
          <div
            aria-hidden
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(29,35,48,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(29,35,48,0.08) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
            className="pointer-events-none absolute inset-0 bg-[#f7f3e8]"
          />

          {/* Continuous Self-Drawing Hand-Sketched SVG Universe */}
          <svg
            aria-hidden
            viewBox="0 0 800 450"
            style={{
              transform: `translate(${boilFrame === 1 ? 1.2 : boilFrame === 2 ? -1 : 0}px, ${
                boilFrame === 1 ? -1 : boilFrame === 2 ? 1.1 : 0
              }px)`,
            }}
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            {/* Hand-drawn looping arrow */}
            <m.path
              d="M 70 340 Q 170 110, 290 210 T 520 130 T 730 250"
              fill="none"
              stroke="#1d2330"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeDasharray="10 8"
              animate={active ? { strokeDashoffset: [0, -180] } : undefined}
              transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
            />
            {/* Sketchy highlighter loops */}
            <m.path
              d="M 110 110 C 160 60, 240 150, 190 190 C 130 220, 75 155, 110 110 Z"
              fill="rgba(255, 224, 102, 0.55)"
              stroke="#1d2330"
              strokeWidth="3"
              animate={active ? { rotate: [-4, 5, -4], scale: [1, 1.06, 1] } : undefined}
              transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
              style={{ transformOrigin: "150px 140px" }}
            />
            {/* Hand-drawn star */}
            <m.path
              d="M 650 95 L 664 132 L 704 134 L 672 158 L 683 196 L 650 173 L 618 196 L 628 158 L 596 134 L 636 132 Z"
              fill="#7dd3fc"
              stroke="#1d2330"
              strokeWidth="3"
              animate={active ? { rotate: [0, 360] } : undefined}
              transition={{ repeat: Infinity, duration: 16, ease: "linear" }}
              style={{ transformOrigin: "650px 148px" }}
            />
            {/* Sketchy spiral */}
            <m.path
              d="M 640 345 m 0 0 a 10 10 0 1 0 20 0 a 20 20 0 1 0 -40 0 a 30 30 0 1 0 60 0 a 40 40 0 1 0 -80 0"
              fill="none"
              stroke="#b83a2d"
              strokeWidth="3"
              strokeLinecap="round"
              animate={active ? { pathLength: [0.15, 1, 0.15] } : undefined}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
            />
          </svg>

          <div
            style={{
              transform: `rotate(${boilFrame === 0 ? -1 : boilFrame === 1 ? 0.6 : -0.4}deg)`,
            }}
            className="relative z-10 border-2 border-[#1d2330] bg-[#fffdf8] px-7 py-5 text-center text-[#1d2330] shadow-[6px_6px_0_0_#ffe066]"
          >
            <span className="font-mono text-[10px] font-black uppercase tracking-widest text-[#525b6e]">
              7FPS FRAME-BY-FRAME LINE BOIL + LIVE SVG PEN STROKES
            </span>
            <h3 className="mt-1 font-hand text-4xl font-bold tracking-tight sm:text-5xl">
              Sketchbook Doodle Universe
            </h3>
          </div>
        </>
      )}
    </div>
  );
}
