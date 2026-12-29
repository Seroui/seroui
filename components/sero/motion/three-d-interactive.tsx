"use client";

import { useEffect, useRef, useState } from "react";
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
/* 2. Illustrated 3D Cobalt Globe, Dashed Orbital Rings & Brutalist Beacons   */
/* -------------------------------------------------------------------------- */

type GlobeLatLon = readonly [number, number];

type IllustratedContinent = {
  id: string;
  coords: readonly GlobeLatLon[];
  pattern?: "usa" | "brazil" | "china" | "arabia";
};

const ILLUSTRATED_CONTINENTS: readonly IllustratedContinent[] = [
  // North America
  {
    id: "north-america",
    coords: [
      [70, -162], [71, -132], [69, -96], [62, -74], [53, -56], [46, -64],
      [43, -70], [35, -75], [25, -80], [29, -90], [25, -97], [19, -96],
      [21, -87], [14, -83], [9, -79], [14, -92], [22, -105], [32, -117],
      [40, -124], [49, -124], [58, -137], [60, -164], [70, -162],
    ],
  },
  // USA Flag-Stripe Pattern Overlay
  {
    id: "usa-overlay",
    pattern: "usa",
    coords: [
      [49, -124], [49, -94], [45, -68], [35, -75], [26, -80], [29, -94],
      [31, -106], [33, -117], [41, -124], [49, -124],
    ],
  },
  // Greenland
  {
    id: "greenland",
    coords: [
      [60, -44], [66, -53], [76, -68], [82, -36], [76, -18], [68, -26], [60, -44],
    ],
  },
  // South America
  {
    id: "south-america",
    pattern: "brazil",
    coords: [
      [11, -74], [10, -62], [5, -52], [-6, -35], [-16, -39], [-24, -46],
      [-35, -56], [-54, -68], [-46, -75], [-18, -71], [-5, -81], [4, -77], [11, -74],
    ],
  },
  // UK & Ireland
  {
    id: "uk",
    coords: [
      [50, -5], [55, -6], [58.5, -4.5], [57, -1.5], [52, 1.6], [50.5, 0], [50, -5],
    ],
  },
  // Europe & Scandinavia
  {
    id: "europe",
    coords: [
      [36, -9], [43, -9], [48, -4], [53, 5], [58, 7], [63, 6], [70, 20],
      [69, 32], [60, 32], [47, 38], [41, 29], [37, 23], [41, 17], [38, 15],
      [43, 10], [43, 4], [36, -5], [36, -9],
    ],
  },
  // Africa
  {
    id: "africa",
    coords: [
      [35, -6], [37, 10], [32, 24], [31, 32], [20, 38], [12, 44], [11, 51],
      [-2, 41], [-15, 40], [-26, 33], [-34, 25], [-34, 18], [-17, 12],
      [-5, 12], [4, 8], [5, -8], [15, -17], [27, -13], [35, -6],
    ],
  },
  // Madagascar
  {
    id: "madagascar",
    coords: [
      [-12, 49], [-16, 50], [-25, 47], [-25, 44], [-17, 44], [-12, 49],
    ],
  },
  // Arabian Peninsula
  {
    id: "arabia",
    pattern: "arabia",
    coords: [
      [30, 35], [30, 48], [26, 56], [22, 59], [13, 45], [20, 39], [30, 35],
    ],
  },
  // Eurasia
  {
    id: "eurasia",
    coords: [
      [69, 34], [72, 85], [71, 136], [64, 170], [53, 156], [52, 138],
      [41, 130], [35, 121], [23, 114], [14, 108], [2, 103], [15, 98],
      [22, 91], [28, 86], [32, 74], [25, 66], [30, 48], [41, 30], [55, 36], [69, 34],
    ],
  },
  // East China Hatch Overlay
  {
    id: "china-hatch",
    pattern: "china",
    coords: [
      [46, 98], [48, 126], [38, 122], [23, 114], [22, 102], [32, 94], [46, 98],
    ],
  },
  // India
  {
    id: "india",
    coords: [
      [25, 67], [31, 76], [27, 88], [22, 88], [16, 81], [8, 77.5],
      [15, 74], [21, 72], [25, 67],
    ],
  },
  // Sri Lanka
  {
    id: "sri-lanka",
    coords: [
      [9.9, 80.0], [8.5, 81.5], [6.2, 81.4], [6.0, 80.1], [8.2, 79.7], [9.9, 80.0],
    ],
  },
  // Japan
  {
    id: "japan",
    coords: [
      [31.5, 130.5], [34.5, 135.5], [36, 140.5], [42, 141.5], [43.5, 144],
      [41, 139.5], [36.5, 136.5], [33.5, 131], [31.5, 130.5],
    ],
  },
  // Australia
  {
    id: "australia",
    coords: [
      [-12, 131], [-12, 142], [-20, 149], [-28, 153], [-38, 147],
      [-35, 137], [-32, 127], [-34, 115], [-22, 114], [-15, 124], [-12, 131],
    ],
  },
];

// Crisp interior country border polylines to give continents the illustrated subdivided map look
const INTERIOR_BORDERS: readonly (readonly GlobeLatLon[])[] = [
  // Africa subdivisions
  [[23, -15], [23, 12], [22, 36]],
  [[12, -16], [13, 14], [11, 42]],
  [[32, 10], [19, 12], [4, 10]],
  [[31, 25], [22, 25], [10, 28], [-12, 28], [-28, 24]],
  [[0, 10], [0, 41]],
  [[-12, 13], [-12, 40]],
  // Europe subdivisions
  [[43, -2], [47, 7], [53, 8]],
  [[46, 7], [47, 16], [52, 20], [58, 24]],
  [[45, 16], [45, 28]],
  // Asia subdivisions
  [[50, 52], [50, 88], [44, 112], [48, 132]],
  [[37, 44], [36, 68], [34, 92]],
  // North & South America subdivisions
  [[49, -123], [49, -92], [46, -74]],
  [[31, -115], [31, -104], [26, -98]],
  [[-4, -79], [-4, -56], [-18, -58], [-34, -58]],
];

type CountryBeaconDef = {
  label: string;
  lat: number;
  lon: number;
  pinTone: "red" | "mint";
  size: "lg" | "md";
  approxWidth: number;
};

// Real geographic (lat, lon) centroids matching each country's landmass on the globe
const WORLD_COUNTRY_BEACONS: readonly CountryBeaconDef[] = [
  { label: "USA", lat: 38.5, lon: -98.0, pinTone: "red", size: "lg", approxWidth: 92 },
  { label: "CANADA", lat: 58.0, lon: -106.0, pinTone: "mint", size: "md", approxWidth: 108 },
  { label: "MEXICO", lat: 23.0, lon: -102.0, pinTone: "red", size: "md", approxWidth: 104 },
  { label: "BRAZIL", lat: -14.0, lon: -53.0, pinTone: "mint", size: "lg", approxWidth: 112 },
  { label: "ARGENTINA", lat: -36.0, lon: -65.0, pinTone: "red", size: "md", approxWidth: 126 },
  { label: "UNITED KINGDOM", lat: 54.0, lon: -2.5, pinTone: "red", size: "md", approxWidth: 158 },
  { label: "GERMANY", lat: 50.5, lon: 11.0, pinTone: "mint", size: "md", approxWidth: 116 },
  { label: "EGYPT", lat: 26.5, lon: 29.5, pinTone: "red", size: "md", approxWidth: 96 },
  { label: "NIGERIA", lat: 9.5, lon: 8.5, pinTone: "mint", size: "md", approxWidth: 108 },
  { label: "SOUTH AFRICA", lat: -29.0, lon: 24.0, pinTone: "red", size: "md", approxWidth: 146 },
  { label: "SAUDI ARABIA", lat: 23.5, lon: 45.5, pinTone: "red", size: "md", approxWidth: 144 },
  { label: "RUSSIA", lat: 61.0, lon: 92.0, pinTone: "red", size: "lg", approxWidth: 112 },
  { label: "INDIA", lat: 21.0, lon: 78.5, pinTone: "mint", size: "lg", approxWidth: 102 },
  { label: "CHINA", lat: 35.0, lon: 105.0, pinTone: "red", size: "lg", approxWidth: 104 },
  { label: "JAPAN", lat: 36.5, lon: 138.5, pinTone: "red", size: "md", approxWidth: 98 },
  { label: "AUSTRALIA", lat: -25.0, lon: 134.0, pinTone: "mint", size: "lg", approxWidth: 136 },
];

export type GlobeRegionFocus = "auto" | "americas" | "emea" | "apac";

const REGION_CAMERA_LON: Record<Exclude<GlobeRegionFocus, "auto">, { lat: number; lon: number }> = {
  americas: { lat: 14, lon: -82 },
  emea: { lat: 18, lon: 18 },
  apac: { lat: 14, lon: 108 },
};

const ORBITAL_RINGS = [
  { rx: 1.28, ry: 0.56, tiltX: 0.55, tiltY: 0.35, tiltZ: -0.45, color: "#7dd3fc", dashed: true, speed: 0.55, dotColor: "#fbbf24" },
  { rx: 1.32, ry: 0.62, tiltX: -0.62, tiltY: 0.25, tiltZ: 0.52, color: "#fbbf24", dashed: true, speed: -0.42, dotColor: "#fbbf24" },
  { rx: 1.22, ry: 0.48, tiltX: 0.92, tiltY: -0.4, tiltZ: 0.22, color: "#93c5fd", dashed: false, speed: 0.38, dotColor: "#34d399" },
  { rx: 1.36, ry: 0.44, tiltX: 0.22, tiltY: 0.78, tiltZ: -0.82, color: "#60a5fa", dashed: true, speed: -0.48, dotColor: "#38bdf8" },
] as const;

export function Interactive3DSphereStage({
  playing = true,
  nodeCount = 88,
  orbitSpeed = 1,
  regionFocus = "auto",
  beaconSet,
}: {
  playing?: boolean;
  /** Preserved for backwards compatibility */
  nodeCount?: number;
  orbitSpeed?: number;
  regionFocus?: GlobeRegionFocus;
  /** Preserved for backwards compatibility */
  beaconSet?: string;
}) {
  void nodeCount;
  void beaconSet;
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const badgeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const active = useStageActive(stageRef, playing);

  const camRef = useRef({ lat: 16, lon: 18, time: 0 });
  const dragRef = useRef<{ x: number; y: number; lat: number; lon: number } | null>(null);
  const hoverVelRef = useRef({ vx: 11, vy: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 640;
    let h = 470;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = Math.max(300, rect.width);
      h = Math.max(340, rect.height);
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const project = (
      latDeg: number,
      lonDeg: number,
      lat0Deg: number,
      lon0Deg: number,
      R: number,
    ) => {
      const deg = Math.PI / 180;
      const phi = latDeg * deg;
      const phi0 = lat0Deg * deg;
      const dLam = (lonDeg - lon0Deg) * deg;

      const cosC =
        Math.sin(phi0) * Math.sin(phi) +
        Math.cos(phi0) * Math.cos(phi) * Math.cos(dLam);
      let x = R * Math.cos(phi) * Math.sin(dLam);
      let y =
        -R *
        (Math.cos(phi0) * Math.sin(phi) -
          Math.sin(phi0) * Math.cos(phi) * Math.cos(dLam));

      if (cosC < 0) {
        const len = Math.hypot(x, y) || 1;
        x = (x / len) * R;
        y = (y / len) * R;
      }
      return { x, y, cosC };
    };

    const drawTeardropPin = (px: number, py: number, scale = 1) => {
      ctx.save();
      ctx.translate(px, py);
      ctx.scale(scale, scale);

      // Ground contact shadow
      ctx.fillStyle = "rgba(3, 7, 18, 0.7)";
      ctx.beginPath();
      ctx.ellipse(0, 1, 5, 2.2, 0, 0, Math.PI * 2);
      ctx.fill();

      // Red teardrop body
      ctx.fillStyle = "#ef4444";
      ctx.strokeStyle = "#090d16";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(-7, -8, -9, -15, -6, -20);
      ctx.arc(0, -17, 7, Math.PI * 0.88, Math.PI * 0.12, false);
      ctx.bezierCurveTo(9, -15, 7, -8, 0, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Inner dark bullseye dot
      ctx.fillStyle = "#450a0a";
      ctx.beginPath();
      ctx.arc(0, -17, 2.6, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    const drawCrossStar = (sx: number, sy: number, r: number, color: string) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(sx - r, sy);
      ctx.lineTo(sx + r, sy);
      ctx.moveTo(sx, sy - r);
      ctx.lineTo(sx, sy + r);
      ctx.stroke();
    };

    const drawFiveStar = (sx: number, sy: number, r: number) => {
      ctx.fillStyle = "#e2e8f0";
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const rad = i % 2 === 0 ? r : r * 0.44;
        const a = (i * Math.PI) / 5 - Math.PI / 2;
        const px = sx + Math.cos(a) * rad;
        const py = sy + Math.sin(a) * rad;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
    };

    const drawOrbitHalf = (
      cx: number,
      cy: number,
      R: number,
      frontHalf: boolean,
      t: number,
    ) => {
      for (const orb of ORBITAL_RINGS) {
        const steps = 96;
        ctx.save();
        ctx.strokeStyle = orb.color;
        ctx.lineWidth = orb.dashed ? 1.5 : 1.15;
        ctx.globalAlpha = frontHalf ? 0.78 : 0.34;
        if (orb.dashed) {
          ctx.setLineDash([7, 7]);
          ctx.lineDashOffset = -t * 24 * orb.speed;
        }

        const cX = Math.cos(orb.tiltX);
        const sX = Math.sin(orb.tiltX);
        const cY = Math.cos(orb.tiltY + t * 0.08 * orb.speed);
        const sY = Math.sin(orb.tiltY + t * 0.08 * orb.speed);
        const cZ = Math.cos(orb.tiltZ);
        const sZ = Math.sin(orb.tiltZ);

        const transformOrbPt = (theta: number) => {
          const x0 = Math.cos(theta) * R * orb.rx;
          const y0 = Math.sin(theta) * R * orb.ry;
          // Rotate X
          const y1 = y0 * cX;
          const z1 = y0 * sX;
          // Rotate Y
          const x2 = x0 * cY + z1 * sY;
          const z2 = -x0 * sY + z1 * cY;
          // Rotate Z
          const x3 = x2 * cZ - y1 * sZ;
          const y3 = x2 * sZ + y1 * cZ;
          return { x: x3, y: y3, z: z2 };
        };

        ctx.beginPath();
        let penDown = false;
        for (let i = 0; i <= steps; i++) {
          const theta = (i / steps) * Math.PI * 2;
          const pt = transformOrbPt(theta);
          const matchHalf = frontHalf ? pt.z >= 0 : pt.z < 0;
          if (matchHalf) {
            if (!penDown) {
              ctx.moveTo(cx + pt.x, cy + pt.y);
              penDown = true;
            } else {
              ctx.lineTo(cx + pt.x, cy + pt.y);
            }
          } else {
            penDown = false;
          }
        }
        ctx.stroke();
        ctx.setLineDash([]);

        // Orbiting glowing satellite dot
        const satTheta = t * 0.9 * orb.speed + orb.tiltZ * 3;
        const sat = transformOrbPt(satTheta);
        if ((frontHalf && sat.z >= 0) || (!frontHalf && sat.z < 0)) {
          ctx.globalAlpha = frontHalf ? 0.95 : 0.4;
          ctx.fillStyle = orb.dotColor;
          ctx.beginPath();
          ctx.arc(cx + sat.x, cy + sat.y, frontHalf ? 4.2 : 2.8, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }
    };

    let raf = 0;
    let last = performance.now();

    const render = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      if (!dragRef.current) {
        if (regionFocus !== "auto") {
          const target = REGION_CAMERA_LON[regionFocus];
          camRef.current.lat += (target.lat - camRef.current.lat) * 0.08;
          const dLon = ((target.lon - camRef.current.lon + 540) % 360) - 180;
          camRef.current.lon += dLon * 0.08;
          if (active) {
            camRef.current.time += dt * orbitSpeed;
          }
        } else if (active) {
          camRef.current.time += dt * orbitSpeed;
          camRef.current.lon =
            (camRef.current.lon + dt * hoverVelRef.current.vx * orbitSpeed) % 360;
          camRef.current.lat = Math.max(
            -38,
            Math.min(38, camRef.current.lat + dt * hoverVelRef.current.vy * 0.4),
          );
        }
      } else if (active) {
        camRef.current.time += dt * orbitSpeed;
      }

      const cx = w / 2;
      const cy = h / 2;
      const R = Math.min(w * 0.34, h * 0.38, 172);
      const lat0 = camRef.current.lat;
      const lon0 = camRef.current.lon;
      const t = camRef.current.time;

      // 1. Deep Midnight Space Background
      const bg = ctx.createRadialGradient(cx, cy, R * 0.2, cx, cy, Math.max(w, h) * 0.72);
      bg.addColorStop(0, "#10203d");
      bg.addColorStop(0.52, "#081020");
      bg.addColorStop(1, "#050811");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Ambient space stars & colored dots outside sphere
      const spaceDots: readonly [number, number, string, number][] = [
        [-1.38, -0.62, "#38bdf8", 2.2],
        [1.42, -0.48, "#fbbf24", 2.8],
        [-1.25, 0.74, "#fbbf24", 3.2],
        [1.32, 0.68, "#34d399", 2.6],
        [-0.95, 1.05, "#fbbf24", 2.4],
        [0.88, -1.08, "#93c5fd", 2.2],
      ];
      for (const [dx, dy, col, sr] of spaceDots) {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(cx + dx * R, cy + dy * R, sr, 0, Math.PI * 2);
        ctx.fill();
      }
      drawCrossStar(cx - R * 1.18, cy - R * 0.25, 4, "rgba(148,163,184,0.55)");
      drawCrossStar(cx + R * 1.22, cy + R * 0.18, 4, "rgba(148,163,184,0.55)");

      // 2. Back Halves of 3D Dashed & Solid Orbital Rings (z < 0)
      drawOrbitHalf(cx, cy, R, false, t);

      // 3. Outer Indigo Rim Halo
      ctx.strokeStyle = "rgba(30, 64, 175, 0.55)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(cx, cy, R + 3.5, 0, Math.PI * 2);
      ctx.stroke();

      // 4. Clipped Globe Sphere (Ocean + Graticules + Cobalt Continents + Graphic Patterns)
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.clip();

      const ocean = ctx.createRadialGradient(
        cx - R * 0.28,
        cy - R * 0.28,
        R * 0.1,
        cx,
        cy,
        R,
      );
      ocean.addColorStop(0, "#0b1f44");
      ocean.addColorStop(0.65, "#07142c");
      ocean.addColorStop(1, "#040b18");
      ctx.fillStyle = ocean;
      ctx.fillRect(cx - R, cy - R, R * 2, R * 2);

      // 3D Ocean Graticule Grid
      ctx.strokeStyle = "rgba(56, 189, 248, 0.15)";
      ctx.lineWidth = 0.9;
      for (let lon = -180; lon < 180; lon += 24) {
        ctx.beginPath();
        let down = false;
        for (let la = -78; la <= 78; la += 8) {
          const p = project(la, lon, lat0, lon0, R);
          if (p.cosC > 0) {
            if (!down) {
              ctx.moveTo(cx + p.x, cy + p.y);
              down = true;
            } else {
              ctx.lineTo(cx + p.x, cy + p.y);
            }
          } else {
            down = false;
          }
        }
        ctx.stroke();
      }
      for (let la = -60; la <= 60; la += 24) {
        ctx.beginPath();
        let down = false;
        for (let lo = -180; lo <= 180; lo += 8) {
          const p = project(la, lo, lat0, lon0, R);
          if (p.cosC > 0) {
            if (!down) {
              ctx.moveTo(cx + p.x, cy + p.y);
              down = true;
            } else {
              ctx.lineTo(cx + p.x, cy + p.y);
            }
          } else {
            down = false;
          }
        }
        ctx.stroke();
      }

      // Draw Cobalt-Blue Continents with Bold Crisp White Coastlines & Clipped Graphic Patterns
      for (const cont of ILLUSTRATED_CONTINENTS) {
        const pts = cont.coords.map(([la, lo]) =>
          project(la, lo, lat0, lon0, R),
        );
        if (!pts.some((p) => p.cosC > -0.06)) continue;

        ctx.save();
        ctx.beginPath();
        pts.forEach((p, idx) => {
          if (idx === 0) ctx.moveTo(cx + p.x, cy + p.y);
          else ctx.lineTo(cx + p.x, cy + p.y);
        });
        ctx.closePath();

        if (!cont.pattern) {
          ctx.fillStyle = "#104296";
          ctx.fill();
          ctx.strokeStyle = "#e2e8f0";
          ctx.lineWidth = 2;
          ctx.lineJoin = "round";
          ctx.stroke();
        } else {
          // Clipped editorial graphic pattern overlays matching the reference illustration!
          ctx.clip();

          if (cont.pattern === "usa") {
            ctx.fillStyle = "#104296";
            ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
            const cPt = project(39, -98, lat0, lon0, R);
            ctx.save();
            ctx.translate(cx + cPt.x, cy + cPt.y);
            ctx.rotate(0.45);
            ctx.fillStyle = "#e2e8f0";
            for (let s = -48; s <= 48; s += 9) {
              ctx.fillRect(-60, s, 120, 4);
            }
            ctx.fillStyle = "#0b2e6b";
            ctx.fillRect(-55, -48, 52, 42);
            ctx.fillStyle = "#ffffff";
            for (let sx = -46; sx <= -12; sx += 11) {
              for (let sy = -40; sy <= -14; sy += 11) {
                ctx.beginPath();
                ctx.arc(sx, sy, 1.8, 0, Math.PI * 2);
                ctx.fill();
              }
            }
            ctx.restore();
          } else if (cont.pattern === "brazil") {
            ctx.fillStyle = "#104296";
            ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
            const bPt = project(-14, -53, lat0, lon0, R);
            if (bPt.cosC > 0) {
              const bx = cx + bPt.x;
              const by = cy + bPt.y;
              ctx.fillStyle = "#93c5fd";
              ctx.beginPath();
              ctx.moveTo(bx, by - 18);
              ctx.lineTo(bx + 26, by);
              ctx.lineTo(bx, by + 18);
              ctx.lineTo(bx - 26, by);
              ctx.closePath();
              ctx.fill();

              ctx.fillStyle = "#0c2d6b";
              ctx.beginPath();
              ctx.arc(bx, by, 10, 0, Math.PI * 2);
              ctx.fill();

              ctx.strokeStyle = "#e2e8f0";
              ctx.lineWidth = 2;
              ctx.beginPath();
              ctx.moveTo(bx - 9, by - 2);
              ctx.quadraticCurveTo(bx, by - 6, bx + 9, by + 2);
              ctx.stroke();
            }
            // Re-stroke South America white coastline
            ctx.strokeStyle = "#e2e8f0";
            ctx.lineWidth = 2;
            ctx.stroke();
          } else if (cont.pattern === "china") {
            const chPt = project(34, 110, lat0, lon0, R);
            ctx.save();
            ctx.translate(cx + chPt.x, cy + chPt.y);
            ctx.rotate(-0.62);
            ctx.strokeStyle = "#93c5fd";
            ctx.lineWidth = 2.6;
            for (let hLine = -65; hLine <= 65; hLine += 6.5) {
              ctx.beginPath();
              ctx.moveTo(hLine, -65);
              ctx.lineTo(hLine, 65);
              ctx.stroke();
            }
            ctx.restore();
          } else if (cont.pattern === "arabia") {
            ctx.fillStyle = "#104296";
            ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
            const arPt = project(23, 46, lat0, lon0, R);
            ctx.save();
            ctx.translate(cx + arPt.x, cy + arPt.y);
            ctx.rotate(-0.35);
            ctx.fillStyle = "#e2e8f0";
            ctx.fillRect(-35, -6, 70, 11);
            ctx.fillStyle = "#60a5fa";
            ctx.fillRect(-35, -16, 70, 10);
            ctx.restore();
            ctx.strokeStyle = "#e2e8f0";
            ctx.lineWidth = 1.8;
            ctx.stroke();
          }
        }
        ctx.restore();
      }

      // Draw Dark Interior Country Subdivision Borders
      ctx.strokeStyle = "#06152d";
      ctx.lineWidth = 1.25;
      for (const line of INTERIOR_BORDERS) {
        ctx.beginPath();
        let down = false;
        for (const [la, lo] of line) {
          const p = project(la, lo, lat0, lon0, R);
          if (p.cosC > 0.04) {
            if (!down) {
              ctx.moveTo(cx + p.x, cy + p.y);
              down = true;
            } else {
              ctx.lineTo(cx + p.x, cy + p.y);
            }
          } else {
            down = false;
          }
        }
        ctx.stroke();
      }

      // Draw Graphic Emblem Accents on Continents (India Sunburst Chakra, Continent Stars & Crosses)
      const indiaPt = project(21, 79, lat0, lon0, R);
      if (indiaPt.cosC > 0.15) {
        const ix = cx + indiaPt.x;
        const iy = cy + indiaPt.y;
        ctx.strokeStyle = "#e2e8f0";
        ctx.lineWidth = 1.8;
        for (let rIdx = 0; rIdx < 10; rIdx++) {
          const ang = (rIdx * Math.PI) / 5 + t * 0.4;
          ctx.beginPath();
          ctx.moveTo(ix + Math.cos(ang) * 3, iy + Math.sin(ang) * 3);
          ctx.lineTo(ix + Math.cos(ang) * 11, iy + Math.sin(ang) * 11);
          ctx.stroke();
        }
      }

      const starCoords: readonly GlobeLatLon[] = [
        [52, 84],
        [44, 62],
        [-6, 34],
        [56, -104],
      ];
      for (const [sla, slo] of starCoords) {
        const sp = project(sla, slo, lat0, lon0, R);
        if (sp.cosC > 0.18) {
          drawFiveStar(cx + sp.x, cy + sp.y, 5.2);
        }
      }

      // Surface Glowing Dots & Crosses on Ocean
      const surfaceAccents: readonly [number, number, string, "dot" | "cross"][] = [
        [-18, -28, "#fbbf24", "dot"],
        [8, -38, "#38bdf8", "dot"],
        [-36, 12, "#34d399", "dot"],
        [44, 28, "#34d399", "dot"],
        [-14, -18, "#94a3b8", "cross"],
        [-22, 68, "#94a3b8", "cross"],
      ];
      for (const [ala, alo, col, kind] of surfaceAccents) {
        const ap = project(ala, alo, lat0, lon0, R);
        if (ap.cosC > 0.15) {
          if (kind === "dot") {
            ctx.fillStyle = col;
            ctx.beginPath();
            ctx.arc(cx + ap.x, cy + ap.y, 4.2, 0, Math.PI * 2);
            ctx.fill();
          } else {
            drawCrossStar(cx + ap.x, cy + ap.y, 4.5, col);
          }
        }
      }

      // Inner Rim Vignette Shadow for 3D Spherical Volume
      const vignette = ctx.createRadialGradient(cx, cy, R * 0.72, cx, cy, R);
      vignette.addColorStop(0, "rgba(4, 9, 20, 0)");
      vignette.addColorStop(1, "rgba(3, 7, 16, 0.58)");
      ctx.fillStyle = vignette;
      ctx.fillRect(cx - R, cy - R, R * 2, R * 2);

      ctx.restore();

      // Globe Crisp Outer Border
      ctx.strokeStyle = "#1d4ed8";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.stroke();

      // 5. Project Real World Country Pins & Non-Overlapping Country Badges
      const projectedCountries = WORLD_COUNTRY_BEACONS.map((b, idx) => ({
        b,
        idx,
        bp: project(b.lat, b.lon, lat0, lon0, R),
      })).sort((a, bItem) => bItem.bp.cosC - a.bp.cosC);

      // Plant 3D red teardrop pins directly on each visible country's exact geographic centroid
      for (const { bp } of projectedCountries) {
        if (bp.cosC > 0.14) {
          drawTeardropPin(cx + bp.x, cy + bp.y, 0.72 + bp.cosC * 0.24);
        }
      }

      // 6. Front Halves of 3D Dashed & Solid Orbital Rings (z >= 0)
      drawOrbitHalf(cx, cy, R, true, t);

      // 7. Position Neo-Brutalist Saffron Country Badges Directly Above Their Own Country Pin
      const placedBoxes: { x1: number; y1: number; x2: number; y2: number }[] = [];

      for (const { b, idx, bp } of projectedCountries) {
        const el = badgeRefs.current[idx];
        if (!el) continue;

        if (bp.cosC > 0.24) {
          const anchorX = cx + bp.x;
          const anchorY = cy + bp.y;
          const depthScale = 0.88 + bp.cosC * 0.14;
          // Center badge directly above the head of its own country pin (zero cross-continent drift!)
          const badgeX = anchorX;
          const badgeY = anchorY - 31 * depthScale;
          const halfW = (b.approxWidth * depthScale) / 2;
          const halfH = 15 * depthScale;

          const rect = {
            x1: badgeX - halfW,
            y1: badgeY - halfH,
            x2: badgeX + halfW,
            y2: badgeY + halfH,
          };

          const collides = placedBoxes.some(
            (r) =>
              !(
                rect.x2 < r.x1 - 6 ||
                rect.x1 > r.x2 + 6 ||
                rect.y2 < r.y1 - 4 ||
                rect.y1 > r.y2 + 4
              ),
          );

          if (!collides) {
            placedBoxes.push(rect);
            const alpha = Math.min(1, (bp.cosC - 0.2) * 3.2);
            el.style.opacity = alpha.toFixed(3);
            el.style.transform = `translate3d(${badgeX.toFixed(1)}px, ${badgeY.toFixed(1)}px, 0) translate(-50%, -50%) scale(${depthScale.toFixed(3)})`;
            el.style.zIndex = String(Math.round(20 + bp.cosC * 30));
            el.style.pointerEvents = "auto";
            continue;
          }
        }

        el.style.opacity = "0";
        el.style.pointerEvents = "none";
      }

      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [active, orbitSpeed, regionFocus]);

  return (
    <div
      ref={stageRef}
      onPointerDown={(e) => {
        dragRef.current = {
          x: e.clientX,
          y: e.clientY,
          lat: camRef.current.lat,
          lon: camRef.current.lon,
        };
      }}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        hoverVelRef.current = { vx: 11 + nx * 26, vy: -ny * 14 };

        if (dragRef.current) {
          const dx = e.clientX - dragRef.current.x;
          const dy = e.clientY - dragRef.current.y;
          camRef.current.lon = dragRef.current.lon - dx * 0.42;
          camRef.current.lat = Math.max(
            -55,
            Math.min(55, dragRef.current.lat + dy * 0.34),
          );
        }
      }}
      onPointerUp={() => {
        dragRef.current = null;
      }}
      onPointerLeave={() => {
        dragRef.current = null;
        hoverVelRef.current = { vx: 11, vy: 0 };
      }}
      className="relative flex min-h-[480px] w-full cursor-grab select-none items-center justify-center overflow-hidden bg-[#060a14] active:cursor-grabbing"
    >
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Frame-Synced Neo-Brutalist Saffron World Country Badges */}
      {WORLD_COUNTRY_BEACONS.map((b, idx) => (
        <div
          key={b.label}
          ref={(el) => {
            badgeRefs.current[idx] = el;
          }}
          style={{ opacity: 0 }}
          className={`absolute left-0 top-0 inline-flex items-center gap-1.5 whitespace-nowrap border-2 border-[#0a0a0a] bg-[#ffb703] font-sans font-black uppercase tracking-wide text-[#0a0a0a] shadow-[4px_4px_0_0_#03060c] will-change-transform ${
            b.size === "lg"
              ? "px-3 py-1 text-xs sm:text-sm"
              : "px-2.5 py-0.5 text-[11px] sm:text-xs"
          }`}
        >
          {/* Vector Location Pin Icon Inside Saffron Tag */}
          <svg
            viewBox="0 0 20 24"
            aria-hidden
            className={
              b.size === "lg" ? "h-3.5 w-3.5 shrink-0" : "h-3 w-3 shrink-0"
            }
          >
            <path
              d="M10 22 C10 22 3 14.2 3 8.8 A7 7 0 1 1 17 8.8 C17 14.2 10 22 10 22 Z"
              fill={b.pinTone === "mint" ? "#34d399" : "#ef4444"}
              stroke="#0a0a0a"
              strokeWidth="2"
            />
            <circle cx="10" cy="8.6" r="2.4" fill="#0a0a0a" />
          </svg>
          <span>{b.label}</span>
        </div>
      ))}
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
