"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion as m } from "motion/react";
import {
  Expand,
  Grid2X2,
  Layers,
  LayoutList,
  PanelTop,
  Sparkles,
  X,
} from "lucide-react";
import { useStageActive } from "./shared";

/* -------------------------------------------------------------------------- */
/* 1. Morphing Layout + Shared Image Gallery-to-Hero Detail Expansion         */
/* -------------------------------------------------------------------------- */

const GALLERY_ITEMS = [
  {
    id: "galle",
    title: "Galle Fort Courtyard",
    region: "Southern Province",
    tag: "ARCHITECTURE",
    bg: "bg-saffron",
    src: "/images/landing/galle-fort.jpg",
    blurb:
      "Coral-limestone colonnades and sunlit Dutch-era courtyards morphed seamlessly via shared layoutId projection.",
  },
  {
    id: "tea",
    title: "Nuwara Eliya Ridge",
    region: "Central Highlands",
    tag: "LANDSCAPE",
    bg: "bg-emerald-300",
    src: "/images/landing/ceylon-tea.jpg",
    blurb:
      "High-elevation mist terraces animating smoothly between Bento Mosaic, Studio Grid, and Expanded Hero states.",
  },
  {
    id: "loom",
    title: "Kandy Handloom Weave",
    region: "Central Province",
    tag: "CRAFT",
    bg: "bg-rose-300",
    src: "/images/landing/kandy-handloom.jpg",
    blurb:
      "Geometric warp-and-weft pigment threads demonstrating zero-jump FLIP layout choreography.",
  },
  {
    id: "kiln",
    title: "Southern Ceramic Studio",
    region: "Galle Coast",
    tag: "ARTISAN",
    bg: "bg-sky-300",
    src: "/images/landing/galle-ceramic.jpg",
    blurb:
      "Hand-thrown stoneware vessels transitioning position, aspect ratio, and elevation smoothly.",
  },
] as const;

export function SharedGalleryLayoutStudio({
  initialLayout = "bento",
  layoutMode: controlledLayout,
  onLayoutModeChange,
}: {
  initialLayout?: "bento" | "grid" | "list";
  layoutMode?: "bento" | "grid" | "list";
  onLayoutModeChange?: (next: "bento" | "grid" | "list") => void;
}) {
  const scopeId = useId().replace(/:/g, "");
  const [uncontrolledLayout, setUncontrolledLayout] = useState<
    "bento" | "grid" | "list"
  >(initialLayout);
  const layoutMode = controlledLayout ?? uncontrolledLayout;
  const setLayoutMode = (next: "bento" | "grid" | "list") => {
    setUncontrolledLayout(next);
    onLayoutModeChange?.(next);
  };
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selectedItem = GALLERY_ITEMS.find((i) => i.id === selectedId) ?? null;

  return (
    <LayoutGroup id={`gallery-studio-${scopeId}`}>
      <div className="relative flex min-h-[470px] w-full flex-col justify-between gap-5 p-5 sm:p-8">
        {/* Layout Switcher Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-[10px] font-black uppercase tracking-widest text-ink/60">
            CLICK ANY CARD FOR SHARED-ELEMENT EXPANSION · SWITCH LAYOUTS
          </span>

          <div className="inline-flex border-2 border-ink bg-white p-0.5 shadow-[3px_3px_0_0_#0a0a0a]">
            {(
              [
                { id: "bento", label: "Bento", icon: PanelTop },
                { id: "grid", label: "2×2 Grid", icon: Grid2X2 },
                { id: "list", label: "Editorial List", icon: LayoutList },
              ] as const
            ).map((opt) => {
              const Icon = opt.icon;
              const active = layoutMode === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setLayoutMode(opt.id)}
                  className="relative inline-flex items-center gap-1.5 px-3 py-1 font-mono text-[11px] font-black uppercase text-ink"
                >
                  {active && (
                    <m.span
                      layoutId={`layout-mode-pill-${scopeId}`}
                      transition={{ type: "spring", stiffness: 440, damping: 30 }}
                      className="absolute inset-0 bg-saffron"
                    />
                  )}
                  <Icon className="relative z-10 h-3.5 w-3.5" />
                  <span className="relative z-10">{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Morphing Card Grid */}
        <m.div
          layout
          className={
            layoutMode === "bento"
              ? "grid flex-1 grid-cols-1 gap-4 sm:grid-cols-3"
              : layoutMode === "grid"
                ? "grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2"
                : "flex flex-1 flex-col gap-3"
          }
        >
          {GALLERY_ITEMS.map((item, idx) => {
            const bentoSpan =
              layoutMode === "bento" && (idx === 0 || idx === 3)
                ? "sm:col-span-2"
                : "";

            return (
              <m.article
                key={item.id}
                layoutId={`card-shell-${scopeId}-${item.id}`}
                onClick={() => setSelectedId(item.id)}
                transition={{ type: "spring", stiffness: 340, damping: 28 }}
                className={`group relative cursor-pointer overflow-hidden border-2 border-ink bg-white shadow-[5px_5px_0_0_#0a0a0a] ${bentoSpan} ${
                  layoutMode === "list"
                    ? "flex items-center gap-4 p-3"
                    : "flex min-h-[165px] flex-col justify-end p-4"
                }`}
              >
                <m.div
                  layoutId={`card-img-${scopeId}-${item.id}`}
                  className={
                    layoutMode === "list"
                      ? "relative h-20 w-32 shrink-0 overflow-hidden border-2 border-ink"
                      : "absolute inset-0"
                  }
                >
                  <img
                    src={item.src}
                    alt={item.title}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {layoutMode !== "list" && (
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                  )}
                </m.div>

                <div
                  className={`relative z-10 flex flex-1 items-end justify-between gap-2 ${
                    layoutMode === "list" ? "text-ink" : "text-white"
                  }`}
                >
                  <div>
                    <m.span
                      layoutId={`card-tag-${scopeId}-${item.id}`}
                      className={`inline-block border border-ink ${item.bg} px-2 py-0.5 font-mono text-[10px] font-black text-ink`}
                    >
                      {item.tag}
                    </m.span>
                    <m.h3
                      layoutId={`card-title-${scopeId}-${item.id}`}
                      className="mt-1 text-lg font-black leading-tight"
                    >
                      {item.title}
                    </m.h3>
                    <p
                      className={`text-xs font-medium ${
                        layoutMode === "list" ? "text-ink/65" : "text-white/80"
                      }`}
                    >
                      {item.region}
                    </p>
                  </div>
                  <span className="grid h-8 w-8 shrink-0 place-items-center border-2 border-ink bg-white text-ink">
                    <Expand className="h-3.5 w-3.5" />
                  </span>
                </div>
              </m.article>
            );
          })}
        </m.div>

        {/* Shared-Element Expanded Detail Overlay */}
        <AnimatePresence>
          {selectedItem && (
            <m.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedId(null)}
              className="absolute inset-0 z-30 flex items-center justify-center bg-ink/70 p-4 backdrop-blur-sm sm:p-8"
            >
              <m.div
                layoutId={`card-shell-${scopeId}-${selectedItem.id}`}
                onClick={(e) => e.stopPropagation()}
                transition={{ type: "spring", stiffness: 340, damping: 28 }}
                className="w-full max-w-2xl overflow-hidden border-2 border-ink bg-white shadow-[10px_10px_0_0_#ffb703]"
              >
                <m.div
                  layoutId={`card-img-${scopeId}-${selectedItem.id}`}
                  className="relative aspect-[16/9] w-full border-b-2 border-ink"
                >
                  <img
                    src={selectedItem.src}
                    alt={selectedItem.title}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => setSelectedId(null)}
                    aria-label="Close expanded card"
                    className="absolute right-3 top-3 grid h-9 w-9 place-items-center border-2 border-ink bg-white text-ink shadow-[2px_2px_0_0_#0a0a0a] hover:bg-rose-300"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </m.div>

                <div className="space-y-3 p-5">
                  <div className="flex items-center justify-between gap-2">
                    <m.span
                      layoutId={`card-tag-${scopeId}-${selectedItem.id}`}
                      className={`inline-block border-2 border-ink ${selectedItem.bg} px-2.5 py-0.5 font-mono text-[10px] font-black text-ink`}
                    >
                      {selectedItem.tag}
                    </m.span>
                    <span className="font-mono text-xs font-bold text-ink/60">
                      {selectedItem.region}
                    </span>
                  </div>
                  <m.h3
                    layoutId={`card-title-${scopeId}-${selectedItem.id}`}
                    className="text-2xl font-black tracking-tight text-ink sm:text-3xl"
                  >
                    {selectedItem.title}
                  </m.h3>
                  <m.p
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.12 }}
                    className="text-sm leading-relaxed text-ink/75"
                  >
                    {selectedItem.blurb}
                  </m.p>
                </div>
              </m.div>
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </LayoutGroup>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Circular Screen Reveal + Multi-Curtain Wipe + 3D Perspective Page Flip  */
/* -------------------------------------------------------------------------- */

const MINI_SCREENS = [
  {
    id: 0,
    badge: "SCREEN 01 · SOLAR EDITION",
    title: "LANKA BRUTAL STUDIO",
    subtitle: "Click anywhere inside this viewport to launch the next screen transition.",
    bg: "bg-saffron",
    cardBg: "bg-white",
  },
  {
    id: 1,
    badge: "SCREEN 02 · OCEAN TELEMETRY",
    title: "SPATIAL CLOUD ENGINE",
    subtitle: "Seamless viewport transitions powered by clip-path portals, curtains & 3D flips.",
    bg: "bg-sky-300",
    cardBg: "bg-paper",
  },
  {
    id: 2,
    badge: "SCREEN 03 · HIGHLAND MINT",
    title: "GRAPHEME-SAFE MOTION",
    subtitle: "Coordinated multi-layer entrances across Sinhala, Tamil, and English UI.",
    bg: "bg-emerald-300",
    cardBg: "bg-white",
  },
] as const;

export function CinematicScreenTransitionsStage({
  mode = "circular",
  playing = true,
}: {
  mode?: "circular" | "curtain" | "flip3d";
  playing?: boolean;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const active = useStageActive(stageRef, playing);
  const [screenIdx, setScreenIdx] = useState(0);
  const [origin, setOrigin] = useState({ x: 50, y: 50 });

  useEffect(() => {
    if (!active) return;
    const id = window.setInterval(() => {
      setOrigin({
        x: 20 + Math.round(Math.random() * 60),
        y: 25 + Math.round(Math.random() * 50),
      });
      setScreenIdx((s) => (s + 1) % MINI_SCREENS.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, [active]);

  const screen = MINI_SCREENS[screenIdx];

  return (
    <div
      ref={stageRef}
      style={{ perspective: 1300 }}
      onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setOrigin({
          x: Math.round(((e.clientX - r.left) / r.width) * 100),
          y: Math.round(((e.clientY - r.top) / r.height) * 100),
        });
        setScreenIdx((s) => (s + 1) % MINI_SCREENS.length);
      }}
      className="relative flex min-h-[440px] w-full cursor-pointer items-center justify-center overflow-hidden p-5 sm:p-8"
    >
      <div className="relative h-[360px] w-full max-w-4xl overflow-hidden border-4 border-ink bg-ink shadow-[8px_8px_0_0_#0a0a0a]">
        <AnimatePresence initial={false} mode={mode === "flip3d" ? "wait" : "sync"}>
          <m.div
            key={`${mode}-${screen.id}`}
            initial={
              mode === "circular"
                ? { clipPath: `circle(0% at ${origin.x}% ${origin.y}%)` }
                : mode === "flip3d"
                  ? { rotateY: -95, opacity: 0, scale: 0.92 }
                  : { y: "100%" }
            }
            animate={
              mode === "circular"
                ? { clipPath: `circle(150% at ${origin.x}% ${origin.y}%)` }
                : mode === "flip3d"
                  ? { rotateY: 0, opacity: 1, scale: 1 }
                  : { y: "0%" }
            }
            exit={
              mode === "flip3d"
                ? { rotateY: 95, opacity: 0, scale: 0.92 }
                : undefined
            }
            transition={
              mode === "circular"
                ? { duration: 0.85, ease: [0.22, 1, 0.36, 1] }
                : mode === "flip3d"
                  ? { duration: 0.55, ease: [0.22, 1, 0.36, 1] }
                  : { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
            }
            className={`absolute inset-0 flex flex-col justify-between ${screen.bg} p-6 sm:p-10`}
          >
            {/* Overlapping Secondary Shutter Layers in Curtain Mode */}
            {mode === "curtain" && (
              <m.div
                aria-hidden
                initial={{ scaleY: 1 }}
                animate={{ scaleY: 0 }}
                transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: "top" }}
                className="pointer-events-none absolute inset-0 z-20 bg-rose-400"
              />
            )}

            <div className="flex items-center justify-between gap-2">
              <span className="border-2 border-ink bg-white px-3 py-1 font-mono text-[10px] font-black uppercase text-ink shadow-[2px_2px_0_0_#0a0a0a]">
                {screen.badge}
              </span>
              <span className="font-mono text-xs font-black uppercase text-ink">
                {mode === "circular"
                  ? `PORTAL (${origin.x}%, ${origin.y}%)`
                  : mode === "curtain"
                    ? "LAYERED SHUTTER WIPE"
                    : "3D PERSPECTIVE FLIP"}
              </span>
            </div>

            <div
              className={`border-2 border-ink ${screen.cardBg} p-6 shadow-[6px_6px_0_0_#0a0a0a]`}
            >
              <h3 className="text-3xl font-black tracking-tight text-ink sm:text-5xl">
                {screen.title}
              </h3>
              <p className="mt-2 text-xs font-semibold text-ink/75 sm:text-sm">
                {screen.subtitle}
              </p>
            </div>

            <div className="flex items-center justify-between font-mono text-[11px] font-black text-ink">
              <span>CLICK ANYWHERE TO TRANSITION</span>
              <span>0{screen.id + 1} / 03</span>
            </div>
          </m.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Expanding Navigation + Fluid Directional Tabs + Layered Depth Modal     */
/* -------------------------------------------------------------------------- */

const FLUID_TABS = [
  {
    title: "Architecture",
    color: "bg-saffron",
    metrics: ["6 Expressive Themes", "Base UI A11y Primitives", "Zero CSS Specificity Wars"],
  },
  {
    title: "Motion Physics",
    color: "bg-sky-300",
    metrics: ["Interruptible Springs", "Shared layoutId FLIP", "Viewport Auto-Pause"],
  },
  {
    title: "Localization",
    color: "bg-emerald-300",
    metrics: ["Sinhala + Tamil Fonts", "Intl.Segmenter + ZWJ", "LKR + NIC + +94 Inputs"],
  },
] as const;

export type FluidTabTitle = (typeof FLUID_TABS)[number]["title"];

export function ExpandingNavModalStage({
  navExpanded: controlledExpanded,
  onNavExpandedChange,
  activeTab: controlledTab,
  onActiveTabChange,
}: {
  navExpanded?: boolean;
  onNavExpandedChange?: (next: boolean) => void;
  activeTab?: FluidTabTitle;
  onActiveTabChange?: (next: FluidTabTitle) => void;
} = {}) {
  const scopeId = useId().replace(/:/g, "");
  const [uncontrolledExpanded, setUncontrolledExpanded] = useState(false);
  const navExpanded = controlledExpanded ?? uncontrolledExpanded;
  const toggleNav = (next: boolean) => {
    setUncontrolledExpanded(next);
    onNavExpandedChange?.(next);
  };

  const [uncontrolledIdx, setUncontrolledIdx] = useState(0);
  const controlledIdx = controlledTab
    ? Math.max(
        0,
        FLUID_TABS.findIndex((t) => t.title === controlledTab),
      )
    : null;
  const tabIdx = controlledIdx ?? uncontrolledIdx;
  const [dir, setDir] = useState<1 | -1>(1);
  const [modalOpen, setModalOpen] = useState(false);

  const selectTab = (next: number) => {
    if (next === tabIdx) return;
    setDir(next > tabIdx ? 1 : -1);
    setUncontrolledIdx(next);
    onActiveTabChange?.(FLUID_TABS[next].title);
  };

  const currentTab = FLUID_TABS[tabIdx];

  return (
    <div
      style={{ perspective: 1100 }}
      className="relative flex min-h-[450px] w-full items-center justify-center overflow-hidden bg-ink/5 p-5 sm:p-8"
    >
      {/* Underlying Workspace Surface — Recedes in 3D Depth when Modal Opens */}
      <m.div
        animate={
          modalOpen
            ? { scale: 0.91, rotateX: 6, y: -10, opacity: 0.55 }
            : { scale: 1, rotateX: 0, y: 0, opacity: 1 }
        }
        transition={{ type: "spring", stiffness: 300, damping: 26 }}
        className="flex w-full max-w-3xl flex-col gap-5 border-2 border-ink bg-white p-5 shadow-[6px_6px_0_0_#0a0a0a]"
      >
        {/* Expanding Morphing Navigation Bar */}
        <m.div
          layout
          transition={{ type: "spring", stiffness: 360, damping: 28 }}
          className="overflow-hidden border-2 border-ink bg-paper p-3 shadow-[3px_3px_0_0_#0a0a0a]"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="border-2 border-ink bg-saffron px-2 py-0.5 font-mono text-xs font-black text-ink">
                SERO
              </span>
              <span className="text-sm font-black text-ink">
                Expanding Navigation Island
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => toggleNav(!navExpanded)}
                className="border-2 border-ink bg-white px-3 py-1 font-mono text-[10px] font-black uppercase text-ink hover:bg-saffron"
              >
                {navExpanded ? "Collapse Menu ▲" : "Expand Mega Menu ▼"}
              </button>
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="inline-flex items-center gap-1 border-2 border-ink bg-rose-300 px-3 py-1 font-mono text-[10px] font-black uppercase text-ink shadow-[2px_2px_0_0_#0a0a0a]"
              >
                <Layers className="h-3 w-3" /> Layered Modal
              </button>
            </div>
          </div>

          <AnimatePresence initial={false}>
            {navExpanded && (
              <m.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="grid gap-2.5 pt-3 sm:grid-cols-3"
              >
                {[
                  { t: "Design Tokens", d: "OKLCH & semantic themes" },
                  { t: "Motion Engine", d: "Spring & layout choreography" },
                  { t: "Agent Kit", d: "SKILL.md & CLI installer" },
                ].map((card, i) => (
                  <m.div
                    key={card.t}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="border-2 border-ink bg-white p-2.5"
                  >
                    <p className="text-xs font-black text-ink">{card.t}</p>
                    <p className="text-[11px] text-ink/65">{card.d}</p>
                  </m.div>
                ))}
              </m.div>
            )}
          </AnimatePresence>
        </m.div>

        {/* Fluid Directional Tab Stage */}
        <div className="space-y-3">
          <div
            role="tablist"
            className="inline-flex flex-wrap border-2 border-ink bg-paper p-1"
          >
            {FLUID_TABS.map((t, idx) => (
              <button
                key={t.title}
                type="button"
                role="tab"
                aria-selected={tabIdx === idx}
                onClick={() => selectTab(idx)}
                className="relative px-4 py-1.5 text-xs font-black text-ink"
              >
                {tabIdx === idx && (
                  <m.span
                    layoutId={`fluid-tab-pill-${scopeId}`}
                    transition={{ type: "spring", stiffness: 430, damping: 28 }}
                    className={`absolute inset-0 border border-ink ${t.color}`}
                  />
                )}
                <span className="relative z-10">{t.title}</span>
              </button>
            ))}
          </div>

          <div className="relative min-h-[155px] overflow-hidden border-2 border-ink bg-paper p-4">
            <AnimatePresence mode="popLayout" custom={dir}>
              <m.div
                key={currentTab.title}
                initial={{ opacity: 0, x: dir * 64 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: dir * -64 }}
                transition={{ type: "spring", stiffness: 340, damping: 26 }}
                className="grid gap-3 sm:grid-cols-3"
              >
                {currentTab.metrics.map((metric, idx) => (
                  <div
                    key={metric}
                    className={`border-2 border-ink bg-white p-3.5 shadow-[3px_3px_0_0_#0a0a0a]`}
                  >
                    <span
                      className={`inline-block border border-ink ${currentTab.color} px-1.5 py-0.5 font-mono text-[10px] font-black text-ink`}
                    >
                      0{idx + 1}
                    </span>
                    <p className="mt-2 text-sm font-black text-ink">{metric}</p>
                  </div>
                ))}
              </m.div>
            </AnimatePresence>
          </div>
        </div>
      </m.div>

      {/* Layered 3D Depth Modal Dialog */}
      <AnimatePresence>
        {modalOpen && (
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalOpen(false)}
            className="absolute inset-0 z-30 flex items-center justify-center bg-ink/45 p-4 backdrop-blur-[2px]"
          >
            <m.div
              initial={{ opacity: 0, scale: 0.86, y: 28, rotateX: -12 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 18 }}
              transition={{ type: "spring", stiffness: 360, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md border-2 border-ink bg-white p-6 shadow-[10px_10px_0_0_#ffb703]"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 border-2 border-ink bg-saffron px-2.5 py-0.5 font-mono text-[10px] font-black uppercase text-ink">
                  <Sparkles className="h-3 w-3" /> DEPTH DIALOG
                </span>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="border-2 border-ink bg-paper px-2 py-0.5 font-mono text-xs font-black text-ink hover:bg-rose-300"
                >
                  ESC
                </button>
              </div>
              <h3 className="mt-3 text-2xl font-black tracking-tight text-ink">
                Spatial Layered Modal
              </h3>
              <p className="mt-1.5 text-xs font-medium leading-relaxed text-ink/75">
                Notice how the background workspace scales down and tilts back in
                3D perspective to establish unmistakable spatial hierarchy.
              </p>
              <div className="mt-5 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="border-2 border-ink bg-emerald-300 px-4 py-2 text-xs font-black text-ink shadow-[3px_3px_0_0_#0a0a0a]"
                >
                  Confirm &amp; Restore Depth
                </button>
              </div>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
