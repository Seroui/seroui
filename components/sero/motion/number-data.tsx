"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion as m } from "motion/react";
import { Activity, ArrowUpRight, BarChart3, Plus, Sparkles } from "lucide-react";
import { useStageActive } from "./shared";

/* -------------------------------------------------------------------------- */
/* 1. Rolling Odometer + 3D Split-Flap Counter + Live Statistics Wall         */
/* -------------------------------------------------------------------------- */

function RollingDigitWheel({ digit }: { digit: string }) {
  const num = Number(digit);
  if (Number.isNaN(num)) {
    return (
      <span className="inline-block px-0.5 text-ink/65">{digit}</span>
    );
  }

  return (
    <span className="relative inline-block h-[1.15em] w-[0.66em] overflow-hidden align-bottom">
      <m.span
        animate={{ y: `${-num * 10}%` }}
        transition={{ type: "spring", stiffness: 280, damping: 24 }}
        className="absolute left-0 top-0 flex flex-col leading-[1.15]"
      >
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => (
          <span key={d} className="block h-[1.15em] text-center tabular-nums">
            {d}
          </span>
        ))}
      </m.span>
    </span>
  );
}

export function RollingOdometer({
  value,
  prefix = "රු. ",
}: {
  value: number;
  prefix?: string;
}) {
  const formatted = Math.round(value).toLocaleString("en-US");
  return (
    <span className="inline-flex items-baseline font-mono font-black tracking-tight text-ink">
      {prefix && <span className="mr-1.5 text-[0.62em] opacity-80">{prefix}</span>}
      {formatted.split("").map((ch, idx, arr) => {
        // Key from right so place values keep identity as numbers grow!
        const placeKey = arr.length - idx;
        return <RollingDigitWheel key={placeKey} digit={ch} />;
      })}
    </span>
  );
}

function Flip3DDigit({ char }: { char: string }) {
  return (
    <div
      style={{ perspective: 500 }}
      className="relative grid h-14 w-10 place-items-center overflow-hidden border-2 border-ink bg-ink font-mono text-2xl font-black text-saffron shadow-[3px_3px_0_0_#0a0a0a] sm:h-16 sm:w-12 sm:text-3xl"
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <m.span
          key={char}
          initial={{ rotateX: -90, opacity: 0, y: -14 }}
          animate={{ rotateX: 0, opacity: 1, y: 0 }}
          exit={{ rotateX: 90, opacity: 0, y: 14 }}
          transition={{ type: "spring", stiffness: 360, damping: 24 }}
          className="inline-block tabular-nums"
        >
          {char}
        </m.span>
      </AnimatePresence>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-1/2 h-[1.5px] bg-black/55"
      />
    </div>
  );
}

export function RollingFlipStatsWall({
  playing = true,
  currencyPrefix = "රු.",
  streamIntervalMs = 1850,
}: {
  playing?: boolean;
  currencyPrefix?: "රු." | "ரூ." | "LKR " | "$";
  streamIntervalMs?: number;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const active = useStageActive(stageRef, playing);
  const [gmv, setGmv] = useState(4829500);
  const [sessions, setSessions] = useState(1428);
  const [latency, setLatency] = useState(18);
  const [conversion, setConversion] = useState(6.42);

  const stepSimulation = (boost = 1) => {
    setGmv((v) => v + Math.round((3400 + Math.random() * 9800) * boost));
    setSessions((s) => Math.max(900, s + Math.round((Math.random() - 0.32) * 38 * boost)));
    setLatency(12 + Math.round(Math.random() * 11));
    setConversion((c) =>
      Number(Math.min(9.9, Math.max(4.1, c + (Math.random() - 0.45) * 0.28)).toFixed(2)),
    );
  };

  useEffect(() => {
    if (!active) return;
    const id = window.setInterval(() => stepSimulation(1), streamIntervalMs);
    return () => window.clearInterval(id);
  }, [active, streamIntervalMs]);

  const sessionChars = String(sessions).padStart(4, "0").split("");

  return (
    <div
      ref={stageRef}
      className="relative flex min-h-[450px] w-full flex-col justify-between gap-6 p-6 sm:p-8"
    >
      {/* Top Hero Odometer + Trigger */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-2 border-ink bg-saffron p-5 shadow-[6px_6px_0_0_#0a0a0a]">
        <div>
          <span className="inline-flex items-center gap-1.5 border border-ink bg-white px-2.5 py-0.5 font-mono text-[10px] font-black uppercase text-ink">
            <Activity className="h-3 w-3 text-emerald-600" /> LIVE COLOMBO SETTLEMENT STREAM
          </span>
          <div className="mt-2 text-3xl sm:text-5xl lg:text-6xl">
            <RollingOdometer value={gmv} prefix={currencyPrefix} />
          </div>
        </div>

        <m.button
          type="button"
          whileTap={{ scale: 0.93 }}
          onClick={() => stepSimulation(3.5)}
          className="inline-flex items-center gap-1.5 border-2 border-ink bg-white px-4 py-2.5 font-mono text-xs font-black uppercase text-ink shadow-[4px_4px_0_0_#0a0a0a] hover:bg-lime"
        >
          <Plus className="h-4 w-4" /> Inject LKR Spike
        </m.button>
      </div>

      {/* Bottom Statistics Wall + 3D Split-Flap Display */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="flex flex-col justify-between border-2 border-ink bg-white p-4 shadow-[4px_4px_0_0_#0a0a0a]">
          <span className="font-mono text-[10px] font-black uppercase text-ink/60">
            3D SPLIT-FLAP ACTIVE NODES
          </span>
          <div className="mt-3 flex items-center gap-1.5">
            {sessionChars.map((ch, idx) => (
              <Flip3DDigit key={idx} char={ch} />
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between border-2 border-ink bg-sky-200 p-4 shadow-[4px_4px_0_0_#0a0a0a]">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] font-black uppercase text-ink/70">
              EDGE P95 LATENCY
            </span>
            <span className="border border-ink bg-emerald-300 px-1.5 py-0.5 font-mono text-[10px] font-black text-ink">
              OPTIMAL
            </span>
          </div>
          <div className="mt-3 text-4xl font-black text-ink">
            <RollingOdometer value={latency} prefix="" />
            <span className="ml-1 font-mono text-lg font-bold">ms</span>
          </div>
        </div>

        <div className="flex flex-col justify-between border-2 border-ink bg-emerald-200 p-4 shadow-[4px_4px_0_0_#0a0a0a]">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] font-black uppercase text-ink/70">
              CHECKOUT VELOCITY
            </span>
            <ArrowUpRight className="h-4 w-4 text-ink" />
          </div>
          <div className="mt-3 font-mono text-4xl font-black tabular-nums text-ink">
            {conversion.toFixed(2)}%
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Morphing Data Charts: Expanding Bars ↔ Flowing Line ↔ Scatter Matrix    */
/* -------------------------------------------------------------------------- */

const DATASETS = {
  fintech: {
    label: "LKR Volume (M)",
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct"],
    values: [38, 54, 47, 68, 62, 79, 73, 91, 85, 97],
  },
  agents: {
    label: "AI Runs (K)",
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct"],
    values: [22, 31, 45, 42, 59, 67, 82, 78, 90, 96],
  },
} as const;

export function MorphingDataChartStudio({
  initialView = "line",
  view: controlledView,
  onViewChange,
  dataset: controlledDataset,
  onDatasetChange,
  playing = true,
}: {
  initialView?: "bars" | "line" | "scatter";
  view?: "bars" | "line" | "scatter";
  onViewChange?: (next: "bars" | "line" | "scatter") => void;
  dataset?: keyof typeof DATASETS;
  onDatasetChange?: (next: keyof typeof DATASETS) => void;
  playing?: boolean;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const active = useStageActive(stageRef, playing);
  const gradId = useId().replace(/:/g, "");
  const [uncontrolledView, setUncontrolledView] = useState<
    "bars" | "line" | "scatter"
  >(initialView);
  const view = controlledView ?? uncontrolledView;
  const setView = (next: "bars" | "line" | "scatter") => {
    setUncontrolledView(next);
    onViewChange?.(next);
  };

  const [uncontrolledDataset, setUncontrolledDataset] =
    useState<keyof typeof DATASETS>("fintech");
  const datasetKey = controlledDataset ?? uncontrolledDataset;
  const setDatasetKey = (next: keyof typeof DATASETS) => {
    setUncontrolledDataset(next);
    onDatasetChange?.(next);
  };
  const [jitter, setJitter] = useState<number[]>(() => Array(10).fill(0));
  const [hoverIdx, setHoverIdx] = useState<number>(7);

  // Subtle live breathing telemetry simulation
  useEffect(() => {
    if (!active) return;
    const id = window.setInterval(() => {
      setJitter(
        Array.from({ length: 10 }, () => Math.round((Math.random() - 0.5) * 10)),
      );
    }, 2100);
    return () => window.clearInterval(id);
  }, [active]);

  const base = DATASETS[datasetKey];
  const values = useMemo(
    () =>
      base.values.map((v, i) =>
        Math.min(100, Math.max(12, v + (jitter[i] ?? 0))),
      ),
    [base.values, jitter],
  );

  const W = 680;
  const H = 250;
  const padX = 38;
  const padY = 26;
  const plotW = W - padX * 2;
  const plotH = H - padY * 2;

  const points = values.map((val, idx) => ({
    x: padX + (idx / (values.length - 1)) * plotW,
    y: padY + plotH - (val / 100) * plotH,
    val,
    label: base.labels[idx],
  }));

  const lineD = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(" ");
  const areaD = `${lineD} L ${points[points.length - 1].x.toFixed(1)} ${padY + plotH} L ${points[0].x.toFixed(1)} ${padY + plotH} Z`;
  const activePt = points[hoverIdx] ?? points[0];

  return (
    <div
      ref={stageRef}
      className="relative flex min-h-[450px] w-full flex-col justify-between gap-4 p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex border-2 border-ink bg-white p-0.5 shadow-[3px_3px_0_0_#0a0a0a]">
          {(
            [
              { id: "line", label: "Flowing Line" },
              { id: "bars", label: "Expanding Bars" },
              { id: "scatter", label: "Pulse Matrix" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setView(tab.id)}
              className={`px-3 py-1 font-mono text-[11px] font-black uppercase transition ${
                view === tab.id ? "bg-saffron text-ink" : "text-ink/65 hover:text-ink"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {(["fintech", "agents"] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setDatasetKey(k)}
              className={`border-2 border-ink px-2.5 py-1 font-mono text-[10px] font-black uppercase ${
                datasetKey === k ? "bg-lime text-ink" : "bg-white text-ink/70"
              }`}
            >
              {DATASETS[k].label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Interactive SVG Morphing Canvas */}
      <div className="relative border-2 border-ink bg-white p-4 shadow-[6px_6px_0_0_#0a0a0a]">
        <div className="mb-2 flex items-center justify-between font-mono text-xs font-black text-ink">
          <span className="inline-flex items-center gap-1.5">
            <BarChart3 className="h-4 w-4" />
            {activePt.label}: {activePt.val} ({base.label})
          </span>
          <span className="text-[10px] text-ink/55">
            HOVER ACROSS CHART TO SCRUB
          </span>
        </div>

        <svg
          viewBox={`0 0 ${W} ${H}`}
          onMouseMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            const ratio = (e.clientX - r.left) / r.width;
            const idx = Math.round(
              Math.min(1, Math.max(0, (ratio * W - padX) / plotW)) *
                (points.length - 1),
            );
            setHoverIdx(idx);
          }}
          className="h-64 w-full overflow-visible"
        >
          <defs>
            <linearGradient id={`area-fill-${gradId}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffb703" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#ffb703" stopOpacity="0.04" />
            </linearGradient>
          </defs>

          {/* Horizontal Reference Grid */}
          {[0.25, 0.5, 0.75, 1].map((g) => (
            <line
              key={g}
              x1={padX}
              x2={W - padX}
              y1={padY + plotH * g}
              y2={padY + plotH * g}
              stroke="rgba(10,10,10,0.12)"
              strokeDasharray="4 4"
            />
          ))}

          {/* Expanding Bars Representation */}
          {view === "bars" &&
            points.map((pt, i) => {
              const barW = 36;
              const barH = padY + plotH - pt.y;
              return (
                <m.rect
                  key={pt.label}
                  x={pt.x - barW / 2}
                  initial={{ y: padY + plotH, height: 0 }}
                  animate={{ y: pt.y, height: barH }}
                  transition={{
                    type: "spring",
                    stiffness: 280,
                    damping: 22,
                    delay: i * 0.03,
                  }}
                  width={barW}
                  fill={i === hoverIdx ? "#ffb703" : "#38bdf8"}
                  stroke="#0a0a0a"
                  strokeWidth="2.5"
                />
              );
            })}

          {/* Flowing Self-Drawing Line & Area Representation */}
          {view === "line" && (
            <>
              <m.path
                d={areaD}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.45 }}
                fill={`url(#area-fill-${gradId})`}
              />
              <m.path
                key={datasetKey}
                d={lineD}
                fill="none"
                stroke="#0a0a0a"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              />
            </>
          )}

          {/* Morphing Data Nodes (Shared across Line & Scatter modes) */}
          {view !== "bars" &&
            points.map((pt, i) => (
              <m.circle
                key={pt.label}
                animate={{
                  cx: pt.x,
                  cy: pt.y,
                  r: view === "scatter" ? 7 + (pt.val % 7) : i === hoverIdx ? 8 : 5,
                }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                fill={i === hoverIdx ? "#ff5e5b" : "#ffb703"}
                stroke="#0a0a0a"
                strokeWidth="2.5"
              />
            ))}

          {/* X-Axis Labels */}
          {points.map((pt) => (
            <text
              key={`lbl-${pt.label}`}
              x={pt.x}
              y={H - 4}
              textAnchor="middle"
              className="fill-ink font-mono text-[11px] font-bold"
            >
              {pt.label}
            </text>
          ))}
        </svg>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Circular Dashboard + Polar Radial Rose + Live Particle Pipeline         */
/* -------------------------------------------------------------------------- */

const RINGS = [
  { label: "Compute", pct: 86, r: 88, color: "#ffb703" },
  { label: "Memory", pct: 68, r: 66, color: "#38bdf8" },
  { label: "Cache Hit", pct: 94, r: 44, color: "#34d399" },
] as const;

export function CircularRadialParticleTelemetry({
  playing = true,
  spokeCount = 12,
  flowSpeed = 1,
}: {
  playing?: boolean;
  spokeCount?: 8 | 12 | 16;
  flowSpeed?: number;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const active = useStageActive(stageRef, playing);
  const [pulse, setPulse] = useState(0);

  useEffect(() => {
    if (!active) return;
    const id = window.setInterval(() => {
      setPulse((p) => (p + 1) % 100);
    }, 2200 / Math.max(0.4, flowSpeed));
    return () => window.clearInterval(id);
  }, [active, flowSpeed]);

  const spokes = useMemo(
    () =>
      Array.from({ length: spokeCount }, (_, i) => {
        const len = 38 + ((i * 19 + pulse * 13) % 52);
        return { angle: (i * 360) / spokeCount, len };
      }),
    [pulse, spokeCount],
  );

  return (
    <div
      ref={stageRef}
      className="relative grid min-h-[450px] w-full gap-6 p-6 md:grid-cols-2 sm:p-8"
    >
      {/* Left: Multi-Ring Circular Gauges + 12-Spoke Radial Polar Chart */}
      <div className="flex flex-col justify-between border-2 border-ink bg-white p-5 shadow-[5px_5px_0_0_#0a0a0a]">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] font-black uppercase text-ink/60">
            CONCENTRIC RADIAL &amp; POLAR TELEMETRY
          </span>
          <span className="border border-ink bg-lime px-2 py-0.5 font-mono text-[10px] font-black text-ink">
            LIVE RINGS
          </span>
        </div>

        <div className="my-4 flex flex-wrap items-center justify-around gap-4">
          {/* Concentric Circular Dashboard */}
          <svg viewBox="0 0 220 220" className="h-44 w-44">
            {RINGS.map((ring, idx) => {
              const circ = 2 * Math.PI * ring.r;
              const dynPct = Math.min(99, ring.pct + ((pulse + idx * 3) % 7) - 3);
              const offset = circ * (1 - dynPct / 100);
              return (
                <g key={ring.label}>
                  <circle
                    cx="110"
                    cy="110"
                    r={ring.r}
                    fill="none"
                    stroke="rgba(10,10,10,0.1)"
                    strokeWidth="13"
                  />
                  <m.circle
                    cx="110"
                    cy="110"
                    r={ring.r}
                    fill="none"
                    stroke={ring.color}
                    strokeWidth="13"
                    strokeLinecap="round"
                    strokeDasharray={circ}
                    animate={{ strokeDashoffset: offset }}
                    transition={{ type: "spring", stiffness: 120, damping: 20 }}
                    transform="rotate(-90 110 110)"
                  />
                </g>
              );
            })}
            <text
              x="110"
              y="115"
              textAnchor="middle"
              className="fill-ink font-mono text-lg font-black"
            >
              94%
            </text>
          </svg>

          {/* 12-Spoke Polar Radial Visualization */}
          <svg viewBox="0 0 200 200" className="h-44 w-44">
            <circle
              cx="100"
              cy="100"
              r="86"
              fill="none"
              stroke="rgba(10,10,10,0.14)"
              strokeDasharray="3 3"
            />
            {spokes.map((sp) => {
              const rad = (sp.angle * Math.PI) / 180;
              const x2 = 100 + Math.cos(rad) * sp.len;
              const y2 = 100 + Math.sin(rad) * sp.len;
              return (
                <g key={sp.angle}>
                  <m.line
                    x1="100"
                    y1="100"
                    animate={{ x2, y2 }}
                    transition={{ type: "spring", stiffness: 200, damping: 18 }}
                    stroke="#0a0a0a"
                    strokeWidth="3"
                  />
                  <m.circle
                    animate={{ cx: x2, cy: y2 }}
                    transition={{ type: "spring", stiffness: 200, damping: 18 }}
                    r="4.5"
                    fill="#ff5e5b"
                    stroke="#0a0a0a"
                    strokeWidth="1.5"
                  />
                </g>
              );
            })}
          </svg>
        </div>

        <div className="flex flex-wrap gap-3 font-mono text-[11px] font-bold text-ink">
          {RINGS.map((r) => (
            <span key={r.label} className="inline-flex items-center gap-1.5">
              <span
                style={{ backgroundColor: r.color }}
                className="h-3 w-3 border border-ink"
              />
              {r.label}
            </span>
          ))}
        </div>
      </div>

      {/* Right: Particle Flow Data Pipeline */}
      <div className="flex flex-col justify-between border-2 border-ink bg-[#0e111a] p-5 text-white shadow-[5px_5px_0_0_#0a0a0a]">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1 font-mono text-[10px] font-black uppercase text-amber-300">
            <Sparkles className="h-3.5 w-3.5" /> PARTICLE THROUGHPUT PIPELINE
          </span>
          <span className="font-mono text-xs font-bold text-emerald-300">
            14.2k evt/s
          </span>
        </div>

        <svg viewBox="0 0 360 210" className="my-2 h-52 w-full">
          {[
            { d: "M 36 42 C 145 42, 165 105, 315 105", color: "#ffb703", label: "Colombo", dur: 1.8 },
            { d: "M 36 105 C 145 105, 165 105, 315 105", color: "#38bdf8", label: "Kandy", dur: 2.3 },
            { d: "M 36 168 C 145 168, 165 105, 315 105", color: "#34d399", label: "Galle", dur: 1.5 },
          ].map((pipe, idx) => (
            <g key={pipe.label}>
              <path
                d={pipe.d}
                fill="none"
                stroke="rgba(255,255,255,0.16)"
                strokeWidth="3"
              />
              {/* Animated Flowing Particle Stream via Dashoffset */}
              <m.path
                d={pipe.d}
                fill="none"
                stroke={pipe.color}
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray="2 34"
                animate={active ? { strokeDashoffset: [0, -144] } : undefined}
                transition={{
                  repeat: Infinity,
                  duration: pipe.dur / Math.max(0.4, flowSpeed),
                  ease: "linear",
                }}
              />
              <rect
                x="6"
                y={28 + idx * 63}
                width="58"
                height="26"
                fill={pipe.color}
                stroke="#000"
                strokeWidth="2"
              />
              <text
                x="35"
                y={45 + idx * 63}
                textAnchor="middle"
                className="fill-black font-mono text-[10px] font-black"
              >
                {pipe.label}
              </text>
            </g>
          ))}

          {/* Aggregation Core Node */}
          <m.circle
            cx="315"
            cy="105"
            r="24"
            fill="#ffb703"
            stroke="#ffffff"
            strokeWidth="3"
            animate={active ? { scale: [1, 1.12, 1] } : undefined}
            transition={{ repeat: Infinity, duration: 1.4 }}
            style={{ transformOrigin: "315px 105px" }}
          />
          <text
            x="315"
            y="109"
            textAnchor="middle"
            className="fill-black font-mono text-[10px] font-black"
          >
            CORE
          </text>
        </svg>

        <p className="font-mono text-[11px] text-white/70">
          Particle velocity reflects live regional ingest bandwidth
        </p>
      </div>
    </div>
  );
}
