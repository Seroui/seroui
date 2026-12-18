"use client";

import { useEffect, useState, type KeyboardEvent, type ReactNode } from "react";
import { AnimatePresence, motion as fm } from "motion/react";
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  Circle,
  Clock,
  File,
  Folder,
  FolderOpen,
  Home,
  Package,
  Truck,
  Wallet,
} from "lucide-react";
import type { NavPropRow } from "./nav-doc-template";
import { NavDocTemplate } from "./nav-doc-template";

export type DataDisplayDocConfig = {
  title: string;
  description: string;
  fileName: string;
  mdName: string;
  tsxCode: (motion: boolean) => string;
  mdCode: (motion: boolean) => string;
  propsList: NavPropRow[];
  renderPreview: (motion: boolean) => ReactNode;
};

/* -------------------------------------------------------------------------- */
/*  Stat Card / KPI                                                           */
/* -------------------------------------------------------------------------- */

function AnimatedNumber({
  value,
  motion,
  format,
}: {
  value: number;
  motion: boolean;
  format: (value: number) => string;
}) {
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!motion) return;

    let frame = 0;
    const start = performance.now();
    const from = 0;
    const duration = 650;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(from + (value - from) * eased);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, motion]);

  return <span className="tabular-nums">{format(motion ? display : value)}</span>;
}

const kpiPeriods = {
  "7D": {
    revenue: 420_000,
    users: 684,
    orders: 318,
    target: 48,
    uptime: 99.97,
    refunds: 1.8,
    spark: [12, 18, 15, 24, 21, 30, 36],
  },
  "30D": {
    revenue: 1_420_000,
    users: 2_840,
    orders: 1_204,
    target: 72,
    uptime: 99.98,
    refunds: 1.2,
    spark: [14, 20, 17, 26, 22, 31, 38, 34, 42, 48],
  },
} as const;

function Sparkline({
  points,
  color = "#0a0a0a",
  className = "h-10 w-full",
}: {
  points: readonly number[];
  color?: string;
  className?: string;
}) {
  const max = Math.max(...points);
  const min = Math.min(...points);
  const range = max - min || 1;
  const width = 120;
  const height = 36;
  const coords = points
    .map((point, index) => {
      const x = (index / (points.length - 1)) * width;
      const y = height - 4 - ((point - min) / range) * (height - 10);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      className={className}
    >
      <polyline
        points={coords}
        fill="none"
        stroke={color}
        strokeWidth="2.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}

function StatCardPreview({ motion }: { motion: boolean }) {
  const [period, setPeriod] = useState<keyof typeof kpiPeriods>("30D");
  const [loading, setLoading] = useState(false);
  const data = kpiPeriods[period];

  function simulateRefresh() {
    setLoading(true);
    window.setTimeout(() => setLoading(false), 900);
  }

  const currency = (value: number) =>
    value >= 1_000_000
      ? `LKR ${(value / 1_000_000).toFixed(2)}M`
      : `LKR ${Math.round(value / 1000)}K`;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="group"
          aria-label="KPI period"
          className="inline-flex divide-x-2 divide-ink border-2 border-ink bg-white shadow-[2px_2px_0_0_#0a0a0a]"
        >
          {(Object.keys(kpiPeriods) as Array<keyof typeof kpiPeriods>).map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={period === key}
              onClick={() => setPeriod(key)}
              className={`px-3 py-1 font-mono text-[11px] font-black uppercase transition ${
                period === key ? "bg-saffron" : "bg-white hover:bg-paper"
              }`}
            >
              {key}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={simulateRefresh}
          className="border-2 border-ink bg-white px-3 py-1 font-mono text-[11px] font-black uppercase shadow-[2px_2px_0_0_#0a0a0a] transition hover:bg-sky-200 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
        >
          {loading ? "Refreshing..." : "Refresh KPI"}
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <fm.div
          key={`revenue-${period}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ y: -4 }}
          className="border-2 border-ink bg-amber-200 p-4 shadow-[4px_4px_0_0_#0a0a0a]"
        >
          <div className="flex items-center justify-between gap-2">
            <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-ink/70">
              Revenue
            </p>
            <Wallet className="h-4 w-4" aria-hidden />
          </div>
          <p className="mt-2 text-2xl font-black">
            <AnimatedNumber value={data.revenue} motion={motion} format={currency} />
          </p>
          <p className="mt-1 font-mono text-[10px] font-bold text-ink/60">
            {period === "30D" ? "Last 30 days" : "Last 7 days"}
          </p>
        </fm.div>

        <fm.div
          key={`users-${period}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ y: -4 }}
          className="border-2 border-ink bg-sky-200 p-4 shadow-[4px_4px_0_0_#0a0a0a]"
        >
          <div className="flex items-center justify-between gap-2">
            <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-ink/70">
              Active users
            </p>
            <Activity className="h-4 w-4" aria-hidden />
          </div>
          <p className="mt-2 text-2xl font-black">
            <AnimatedNumber
              value={data.users}
              motion={motion}
              format={(value) => Math.round(value).toLocaleString("en-LK")}
            />
          </p>
          <span className="mt-2 inline-flex items-center gap-1 border border-ink bg-white px-1.5 py-0.5 font-mono text-[10px] font-black">
            <ArrowUpRight className="h-3 w-3" aria-hidden /> 12.1% vs last period
          </span>
        </fm.div>

        <fm.div
          key={`orders-${period}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ y: -4 }}
          className="border-2 border-ink bg-emerald-200 p-4 shadow-[4px_4px_0_0_#0a0a0a]"
        >
          <div className="flex items-center justify-between gap-2">
            <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-ink/70">
              Orders
            </p>
            <Package className="h-4 w-4" aria-hidden />
          </div>
          <p className="mt-2 text-2xl font-black">
            <AnimatedNumber
              value={data.orders}
              motion={motion}
              format={(value) => Math.round(value).toLocaleString("en-LK")}
            />
          </p>
          <Sparkline points={data.spark} className="mt-1 h-8 w-full" />
        </fm.div>

        <fm.div
          key={`target-${period}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ y: -4 }}
          className="border-2 border-ink bg-violet-200 p-4 shadow-[4px_4px_0_0_#0a0a0a]"
        >
          <div className="flex items-center justify-between gap-2">
            <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-ink/70">
              Q4 target
            </p>
            <span className="font-mono text-[10px] font-black">LKR 2.0M</span>
          </div>
          <p className="mt-2 text-2xl font-black">
            <AnimatedNumber
              value={data.target}
              motion={motion}
              format={(value) => `${Math.round(value)}%`}
            />
          </p>
          <div className="mt-3 grid grid-cols-10 gap-1" aria-hidden>
            {Array.from({ length: 10 }).map((_, index) => (
              <fm.span
                key={index}
                initial={{ opacity: 0.15 }}
                animate={{ opacity: index < Math.round(data.target / 10) ? 1 : 0.15 }}
                className="h-2 border border-ink bg-ink"
              />
            ))}
          </div>
        </fm.div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <fm.div
          key={`uptime-${period}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between gap-4 border-2 border-ink bg-white p-4 shadow-[4px_4px_0_0_#0a0a0a]"
        >
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-ink/60">
              System health
            </p>
            <p className="mt-1 text-xl font-black">{data.uptime}% uptime</p>
            <p className="mt-1 flex items-center gap-1.5 font-mono text-[10px] font-bold text-emerald-700">
              <fm.span
                animate={motion ? { scale: [1, 1.6, 1], opacity: [1, 0.35, 1] } : undefined}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="h-2 w-2 rounded-full bg-emerald-500"
              />
              All systems operational
            </p>
          </div>
          <Activity className="h-8 w-8 text-ink/60" aria-hidden />
        </fm.div>

        <fm.div
          key={`refunds-${period}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-2 border-ink bg-white p-4 shadow-[4px_4px_0_0_#0a0a0a]"
        >
          {loading ? (
            <div className="space-y-3" aria-label="Loading KPI">
              <div className="h-3 w-24 animate-pulse bg-ink/15" />
              <div className="h-7 w-32 animate-pulse bg-ink/15" />
              <div className="h-2.5 w-40 animate-pulse bg-ink/10" />
            </div>
          ) : (
            <>
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-ink/60">
                Refund rate
              </p>
              <p className="mt-1 text-xl font-black">{data.refunds}%</p>
              <span className="mt-2 inline-flex items-center gap-1 border border-ink bg-emerald-100 px-1.5 py-0.5 font-mono text-[10px] font-black">
                <ArrowDownRight className="h-3 w-3" aria-hidden /> 0.4% lower than last period
              </span>
            </>
          )}
        </fm.div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Timeline                                                                  */
/* -------------------------------------------------------------------------- */

const timelineModes = ["Order tracking", "Activity feed", "Roadmap"] as const;

const orderSteps = [
  { title: "Order placed", time: "Dec 18, 9:12 AM", detail: "Payment confirmed · #1042", status: "complete" },
  { title: "Packed at warehouse", time: "Dec 18, 11:40 AM", detail: "Colombo 03 fulfilment centre", status: "complete" },
  { title: "Out for delivery", time: "Dec 18, 2:05 PM", detail: "Rider: Nimal · +94 77 123 4567", status: "current" },
  { title: "Delivered", time: "Expected today, 6:30 PM", detail: "Kollupitiya, Colombo", status: "upcoming" },
] as const;

const activityItems = [
  { name: "Kavindi P.", action: 'published "Status Badge / Tag / Chip"', time: "2 min ago", tone: "bg-sky-200" },
  { name: "Ruwan F.", action: "approved the Sinhala typography spec", time: "18 min ago", tone: "bg-emerald-200" },
  { name: "Amaya S.", action: "opened a review on Calendar", time: "1 hr ago", tone: "bg-amber-200" },
  { name: "Dilshan M.", action: "merged the Agent Setup update", time: "Yesterday", tone: "bg-violet-200" },
] as const;

const roadmap = [
  { quarter: "Q1", title: "Core primitives", detail: "30 components", state: "done" },
  { quarter: "Q2", title: "Sinhala & Tamil", detail: "Localized inputs", state: "done" },
  { quarter: "Q3", title: "Agent kit", detail: "Skills + llms.txt", state: "current" },
  { quarter: "Q4", title: "Dashboards", detail: "Charts + data display", state: "upcoming" },
] as const;

function TimelinePreview({ motion }: { motion: boolean }) {
  const [mode, setMode] = useState<(typeof timelineModes)[number]>("Order tracking");

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Timeline variant">
        {timelineModes.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={mode === item}
            onClick={() => setMode(item)}
            className={`border-2 border-ink px-3 py-1 font-mono text-[11px] font-black uppercase shadow-[2px_2px_0_0_#0a0a0a] transition active:translate-x-[2px] active:translate-y-[2px] active:shadow-none ${
              mode === item ? "bg-saffron" : "bg-white hover:bg-paper"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {mode === "Order tracking" && (
          <fm.ol
            key="order"
            initial={motion ? { opacity: 0, y: 12 } : false}
            animate={{ opacity: 1, y: 0 }}
            exit={motion ? { opacity: 0, y: -10 } : { opacity: 0 }}
            transition={{ type: "spring", stiffness: 380, damping: 26, duration: motion ? undefined : 0 }}
            className="relative space-y-0 border-2 border-ink bg-white p-5 shadow-[4px_4px_0_0_#0a0a0a]"
          >
            {orderSteps.map((step, index) => {
              const isComplete = step.status === "complete";
              const isCurrent = step.status === "current";
              return (
                <li key={step.title} className="relative flex gap-4 pb-7 last:pb-0">
                  {index < orderSteps.length - 1 && (
                    <span
                      aria-hidden
                      className={`absolute left-[15px] top-8 h-[calc(100%-1.5rem)] w-0.5 ${
                        isComplete ? "bg-ink" : "bg-ink/20"
                      }`}
                    />
                  )}
                  <span className="relative z-10 grid h-8 w-8 shrink-0 place-items-center border-2 border-ink bg-white">
                    {isComplete ? (
                      <Check className="h-4 w-4" aria-hidden />
                    ) : isCurrent ? (
                      <Truck className="h-4 w-4" aria-hidden />
                    ) : (
                      <Circle className="h-3 w-3 text-ink/35" aria-hidden />
                    )}
                    {isCurrent && motion && (
                      <fm.span
                        aria-hidden
                        animate={{ scale: [1, 1.7], opacity: [0.6, 0] }}
                        transition={{ repeat: Infinity, duration: 1.4 }}
                        className="absolute inset-0 border-2 border-ink"
                      />
                    )}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-black">{step.title}</p>
                      <span
                        className={`border border-ink px-1.5 py-0.5 font-mono text-[9px] font-black uppercase ${
                          isComplete
                            ? "bg-emerald-300"
                            : isCurrent
                              ? "bg-saffron"
                              : "bg-paper text-ink/60"
                        }`}
                      >
                        {isComplete ? "Completed" : isCurrent ? "Current step" : "Upcoming"}
                      </span>
                    </div>
                    <p className="mt-0.5 font-mono text-[10px] font-bold text-ink/50">{step.time}</p>
                    <p className="mt-1 text-xs font-bold text-ink/70">{step.detail}</p>
                  </div>
                </li>
              );
            })}
          </fm.ol>
        )}

        {mode === "Activity feed" && (
          <fm.ul
            key="activity"
            initial={motion ? { opacity: 0, y: 12 } : false}
            animate={{ opacity: 1, y: 0 }}
            exit={motion ? { opacity: 0, y: -10 } : { opacity: 0 }}
            transition={{ type: "spring", stiffness: 380, damping: 26, duration: motion ? undefined : 0 }}
            className="divide-y-2 divide-ink/10 border-2 border-ink bg-white shadow-[4px_4px_0_0_#0a0a0a]"
          >
            {activityItems.map((item, index) => (
              <fm.li
                key={item.name}
                initial={motion ? { opacity: 0, x: -10 } : false}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: motion ? index * 0.06 : 0, duration: motion ? 0.2 : 0 }}
                className="flex items-center gap-3 p-3.5"
              >
                <span
                  className={`grid h-9 w-9 shrink-0 place-items-center border-2 border-ink font-mono text-xs font-black ${item.tone}`}
                >
                  {item.name.charAt(0)}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold">
                    <strong className="font-black">{item.name}</strong> {item.action}
                  </p>
                  <p className="mt-0.5 flex items-center gap-1 font-mono text-[10px] font-bold text-ink/50">
                    <Clock className="h-3 w-3" aria-hidden /> {item.time}
                  </p>
                </div>
              </fm.li>
            ))}
          </fm.ul>
        )}

        {mode === "Roadmap" && (
          <fm.div
            key="roadmap"
            initial={motion ? { opacity: 0, y: 12 } : false}
            animate={{ opacity: 1, y: 0 }}
            exit={motion ? { opacity: 0, y: -10 } : { opacity: 0 }}
            transition={{ type: "spring", stiffness: 380, damping: 26, duration: motion ? undefined : 0 }}
            className="border-2 border-ink bg-paper p-5 shadow-[4px_4px_0_0_#0a0a0a]"
          >
            <div className="relative grid gap-4 sm:grid-cols-4">
              <span aria-hidden className="absolute left-5 right-5 top-4 hidden h-0.5 bg-ink/20 sm:block" />
              {roadmap.map((item, index) => {
                const isDone = item.state === "done";
                const isCurrent = item.state === "current";
                return (
                  <fm.div
                    key={item.quarter}
                    initial={motion ? { opacity: 0, y: 14, scale: 0.96 } : false}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ delay: motion ? index * 0.07 : 0, type: "spring", stiffness: 380, damping: 24 }}
                    whileHover={motion ? { y: -3 } : undefined}
                    className="relative"
                  >
                    <span
                      className={`relative z-10 mb-3 grid h-8 w-8 place-items-center border-2 border-ink font-mono text-[10px] font-black ${
                        isDone ? "bg-ink text-paper" : isCurrent ? "bg-saffron" : "bg-white"
                      }`}
                    >
                      {isDone ? <Check className="h-3.5 w-3.5" aria-hidden /> : index + 1}
                    </span>
                    <div
                      className={`border-2 border-ink p-3 ${
                        isCurrent ? "bg-saffron shadow-[3px_3px_0_0_#0a0a0a]" : "bg-white"
                      }`}
                    >
                      <p className="font-mono text-[10px] font-black uppercase text-ink/60">
                        {item.quarter} · {isDone ? "Shipped" : isCurrent ? "In progress" : "Planned"}
                      </p>
                      <p className="mt-1 text-sm font-black">{item.title}</p>
                      <p className="mt-0.5 text-xs font-bold text-ink/65">{item.detail}</p>
                    </div>
                  </fm.div>
                );
              })}
            </div>
          </fm.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Cascade                                                                   */
/* -------------------------------------------------------------------------- */

type CascadeNode = {
  id: string;
  name: string;
  kind: "folder" | "file";
  icon?: "home" | "file";
  children?: CascadeNode[];
};

const fileTree: CascadeNode[] = [
  {
    id: "src",
    name: "src",
    kind: "folder",
    children: [
      {
        id: "app",
        name: "app",
        kind: "folder",
        children: [
          { id: "page.tsx", name: "page.tsx", kind: "file", icon: "home" },
          { id: "layout.tsx", name: "layout.tsx", kind: "file" },
          { id: "globals.css", name: "globals.css", kind: "file" },
        ],
      },
      {
        id: "components",
        name: "components",
        kind: "folder",
        children: [
          { id: "button.tsx", name: "button.tsx", kind: "file" },
          { id: "calendar.tsx", name: "calendar.tsx", kind: "file" },
          { id: "chart.tsx", name: "chart.tsx", kind: "file" },
        ],
      },
      { id: "lib", name: "lib", kind: "folder", children: [{ id: "utils.ts", name: "utils.ts", kind: "file" }] },
    ],
  },
  { id: "public", name: "public", kind: "folder", children: [{ id: "favicon.ico", name: "favicon.ico", kind: "file" }] },
  { id: "package.json", name: "package.json", kind: "file" },
  { id: "README.md", name: "README.md", kind: "file" },
];

const permissions = [
  { id: "view", label: "View analytics" },
  { id: "billing", label: "Manage billing" },
  { id: "invite", label: "Invite members" },
  { id: "delete", label: "Delete workspace" },
] as const;

function CascadePreview({ motion }: { motion: boolean }) {
  const [expanded, setExpanded] = useState<Set<string>>(() => new Set(["src", "app"]));
  const [selected, setSelected] = useState("page.tsx");
  const [allowed, setAllowed] = useState<Set<string>>(() => new Set(["view", "invite"]));
  const allAllowed = permissions.every((item) => allowed.has(item.id));
  const someAllowed = permissions.some((item) => allowed.has(item.id)) && !allAllowed;

  function toggleExpanded(id: string) {
    setExpanded((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function togglePermission(id: string) {
    setAllowed((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function toggleAll() {
    setAllowed(allAllowed ? new Set() : new Set(permissions.map((item) => item.id)));
  }

  function handleTreeKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const tree = event.currentTarget.querySelector('[role="tree"]');
    if (!tree) return;
    const items = Array.from(tree.querySelectorAll<HTMLButtonElement>('[role="treeitem"]'));
    const current = items.indexOf(document.activeElement as HTMLButtonElement);
    if (current < 0) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      items[Math.min(items.length - 1, current + 1)]?.focus();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      items[Math.max(0, current - 1)]?.focus();
    } else if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      const item = items[current];
      const id = item?.dataset.nodeId;
      if (!id) return;
      const isFolder = item.dataset.folder === "true";
      if (!isFolder) return;
      if (event.key === "ArrowRight" && !expanded.has(id)) {
        event.preventDefault();
        toggleExpanded(id);
      }
      if (event.key === "ArrowLeft" && expanded.has(id)) {
        event.preventDefault();
        toggleExpanded(id);
      }
    }
  }

  function renderNode(node: CascadeNode, depth = 0): ReactNode {
    const isFolder = node.kind === "folder";
    const isOpen = expanded.has(node.id);
    const isSelected = selected === node.id;

    return (
      <fm.li key={node.id} role="none" layout>
        <fm.button
          type="button"
          role="treeitem"
          aria-expanded={isFolder ? isOpen : undefined}
          aria-selected={isSelected}
          data-node-id={node.id}
          data-folder={isFolder ? "true" : "false"}
          onClick={() => {
            if (isFolder) toggleExpanded(node.id);
            else setSelected(node.id);
          }}
          style={{ paddingLeft: `${8 + depth * 18}px` }}
          whileTap={motion ? { scale: 0.985 } : undefined}
          whileHover={motion ? { x: 2 } : undefined}
          transition={{ type: "spring", stiffness: 460, damping: 26 }}
          className={`flex w-full items-center gap-1.5 py-1.5 pr-2 text-left text-xs font-bold transition-colors ${
            isSelected ? "bg-saffron" : "hover:bg-paper"
          }`}
        >
          {isFolder ? (
            <fm.span
              aria-hidden
              animate={motion ? { rotate: isOpen ? 90 : 0 } : undefined}
              transition={{ type: "spring", stiffness: 460, damping: 24 }}
              className="grid h-3.5 w-3.5 shrink-0 place-items-center"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </fm.span>
          ) : (
            <span aria-hidden className="h-3.5 w-3.5 shrink-0" />
          )}
          {isFolder ? (
            <fm.span
              key={isOpen ? "open" : "closed"}
              aria-hidden
              initial={motion ? { scale: 0.7, rotate: -8 } : false}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 460, damping: 22, duration: motion ? undefined : 0 }}
              className="grid shrink-0 place-items-center"
            >
              {isOpen ? <FolderOpen className="h-4 w-4" /> : <Folder className="h-4 w-4" />}
            </fm.span>
          ) : node.icon === "home" ? (
            <Home className="h-4 w-4 shrink-0" aria-hidden />
          ) : (
            <File className="h-4 w-4 shrink-0" aria-hidden />
          )}
          <span className="truncate">{node.name}</span>
        </fm.button>
        <AnimatePresence initial={false}>
          {isFolder && isOpen && node.children && (
            <fm.ul
              role="group"
              initial={motion ? { height: 0, opacity: 0 } : false}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: motion ? 0.2 : 0, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-l border-ink/15"
            >
              {node.children.map((child) => renderNode(child, depth + 1))}
            </fm.ul>
          )}
        </AnimatePresence>
      </fm.li>
    );
  }

  return (
    <div className="grid gap-5 md:grid-cols-2">
      <div className="overflow-hidden border-2 border-ink bg-white shadow-[4px_4px_0_0_#0a0a0a]">
        <div className="flex items-center justify-between border-b-2 border-ink bg-sky-200 px-3 py-2">
          <p className="font-mono text-[10px] font-black uppercase tracking-wider">File explorer</p>
          <span className="font-mono text-[10px] font-bold text-ink/60">sero-ui / src</span>
        </div>
        <div onKeyDown={handleTreeKeyDown} className="p-2">
          <ul role="tree" aria-label="Project files" className="space-y-0.5">
            {fileTree.map((node) => renderNode(node))}
          </ul>
        </div>
        <div className="border-t-2 border-ink/10 bg-paper px-3 py-2 font-mono text-[10px] font-bold text-ink/60">
          Selected: <span className="text-ink">{selected}</span> · Arrow keys navigate
        </div>
      </div>

      <div className="overflow-hidden border-2 border-ink bg-white shadow-[4px_4px_0_0_#0a0a0a]">
        <div className="flex items-center justify-between border-b-2 border-ink bg-violet-200 px-3 py-2">
          <p className="font-mono text-[10px] font-black uppercase tracking-wider">Permission cascade</p>
          <span className="font-mono text-[10px] font-bold text-ink/60">Admin role</span>
        </div>
        <div className="p-3">
          <label className="flex cursor-pointer items-center gap-2 border-b-2 border-ink/10 pb-3 text-xs font-black">
            <input
              type="checkbox"
              checked={allAllowed}
              ref={(element) => {
                if (element) element.indeterminate = someAllowed;
              }}
              onChange={toggleAll}
              className="h-4 w-4 accent-[#0a0a0a]"
            />
            Workspace permissions
          </label>
          <ul className="mt-3 space-y-2 border-l-2 border-ink/15 pl-4">
            {permissions.map((permission) => {
              const checked = allowed.has(permission.id);
              return (
                <fm.li
                  key={permission.id}
                  animate={motion ? { x: checked ? 4 : 0 } : { x: 0 }}
                  transition={{ type: "spring", stiffness: 420, damping: 26, duration: motion ? undefined : 0 }}
                >
                  <label className="flex cursor-pointer items-center gap-2 text-xs font-bold text-ink/80">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => togglePermission(permission.id)}
                      className="h-4 w-4 accent-[#0a0a0a]"
                    />
                    {permission.label}
                  </label>
                </fm.li>
              );
            })}
          </ul>
        </div>
        <div className="border-t-2 border-ink/10 bg-paper px-3 py-2 font-mono text-[10px] font-bold text-ink/60">
          {allowed.size} of {permissions.length} permissions enabled
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Configs                                                                   */
/* -------------------------------------------------------------------------- */

export const dataDisplayCatalog: Record<string, DataDisplayDocConfig> = {
  "stat-card": {
    title: "Stat Card / KPI",
    description:
      "KPI cards with count-up metrics, trend deltas, sparklines, goal progress, system health, loading skeletons, and LKR formatting.",
    fileName: "StatCardDemo.tsx",
    mdName: "stat-card.md",
    tsxCode: () => `import { StatCard, KpiGrid } from "@sero-ui/react";

export function StatCardDemo() {
  return (
    <KpiGrid columns={4}>
      <StatCard
        label="Revenue"
        value={1420000}
        format="currency"
        currency="LKR"
        period="Last 30 days"
        icon={<Wallet />}
      />
      <StatCard
        label="Active users"
        value={2840}
        delta={12.1}
        trend="up"
        period="vs last month"
      />
      <StatCard
        label="Orders"
        value={1204}
        sparkline={[14, 20, 17, 26, 22, 31, 38]}
      />
      <StatCard
        label="Q4 target"
        value={72}
        format="percent"
        progress={{ value: 72, max: 100 }}
      />
    </KpiGrid>
  );
}`,
    mdCode: () => `# StatCard - Sero UI Skill

## Types
- Simple big number with unit or currency.
- Trend / delta with up, down, or neutral state.
- Sparkline card with inline line or bar trend.
- Goal / progress with segmented progress bar.
- Icon metric and status / health card with live dot.
- Loading skeleton while refreshing.

## Rules
- Use tabular-nums so live values do not jitter.
- Convey trend direction with text or aria-label, not color alone.
- Count-up runs about 600ms on first view; reduced motion shows the final value.
- LKR formatting uses Intl.NumberFormat("en-LK", { style: "currency", currency: "LKR" }).`,
    propsList: [
      { name: "label", type: "string", defaultVal: "-", description: "Metric name shown above the value." },
      { name: "value", type: "number", defaultVal: "-", description: "Numeric KPI value." },
      { name: "format", type: '"number" | "currency" | "percent"', defaultVal: '"number"', description: "How the value is formatted." },
      { name: "currency", type: "string", defaultVal: '"LKR"', description: "ISO currency code when format is currency." },
      { name: "delta", type: "number", defaultVal: "-", description: "Percentage change for the trend pill." },
      { name: "trend", type: '"up" | "down" | "neutral"', defaultVal: '"neutral"', description: "Direction of the change." },
      { name: "period", type: "string", defaultVal: "-", description: "Comparison period label." },
      { name: "sparkline", type: "number[]", defaultVal: "-", description: "Optional mini trend data." },
      { name: "progress", type: "{ value: number; max: number }", defaultVal: "-", description: "Turns the card into a goal tracker." },
      { name: "loading", type: "boolean", defaultVal: "false", description: "Shows a skeleton placeholder." },
    ],
    renderPreview: (motion) => <StatCardPreview motion={motion} />,
  },

  timeline: {
    title: "Timeline",
    description:
      "Vertical order tracking, compact activity feeds, and horizontal milestone roadmaps with completed, current, and upcoming states.",
    fileName: "TimelineDemo.tsx",
    mdName: "timeline.md",
    tsxCode: () => `import { Timeline } from "@sero-ui/react";

const steps = [
  { title: "Order placed", time: "9:12 AM", status: "complete" },
  { title: "Packed", time: "11:40 AM", status: "complete" },
  { title: "Out for delivery", time: "2:05 PM", status: "current" },
  { title: "Delivered", time: "6:30 PM", status: "upcoming" },
];

export function TimelineDemo() {
  return (
    <Timeline
      variant="vertical"
      items={steps}
      label="Order progress"
    />
  );
}`,
    mdCode: () => `# Timeline - Sero UI Skill

## Variants
- vertical: order tracking and status history.
- activity: compact audit/comment feed with avatars and timestamps.
- roadmap: horizontal milestone strip for quarters and phases.

## Rules
- Render as an ordered list with status labels in text.
- Completed nodes are solid, the current node gets a pulse ring, upcoming nodes are hollow.
- On mobile, horizontal roadmaps wrap into a grid instead of scrolling off-screen.`,
    propsList: [
      { name: "variant", type: '"vertical" | "activity" | "roadmap"', defaultVal: '"vertical"', description: "Timeline layout." },
      { name: "items", type: "TimelineItem[]", defaultVal: "-", description: "Ordered timeline entries." },
      { name: "label", type: "string", defaultVal: "-", description: "Accessible label for the list." },
      { name: "showTime", type: "boolean", defaultVal: "true", description: "Shows timestamps beside entries." },
      { name: "className", type: "string", defaultVal: "-", description: "Optional Tailwind classes." },
    ],
    renderPreview: (motion) => (
      <fm.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 360, damping: 24, duration: motion ? undefined : 0 }}
      >
        <TimelinePreview motion={motion} />
      </fm.div>
    ),
  },

  cascade: {
    title: "Cascade",
    description:
      "Hierarchical file explorer with expand/collapse and keyboard navigation, plus a checkable permission cascade with indeterminate parent state.",
    fileName: "CascadeDemo.tsx",
    mdName: "cascade.md",
    tsxCode: () => `import { Cascade, CascadeItem } from "@sero-ui/react";

const files = [
  {
    id: "src",
    label: "src",
    children: [
      { id: "app", label: "app", children: [
        { id: "page.tsx", label: "page.tsx" },
        { id: "layout.tsx", label: "layout.tsx" },
      ] },
    ],
  },
];

export function CascadeDemo() {
  return (
    <Cascade
      aria-label="Project files"
      items={files}
      defaultExpanded={["src", "app"]}
      onSelect={(id) => console.log(id)}
    />
  );
}`,
    mdCode: () => `# Cascade - Sero UI Skill

## Features
- Expand / collapse folders with chevrons and folder icons.
- Single selection for files; roving focus with Arrow Up / Down.
- Arrow Right expands a folder, Arrow Left collapses it.
- Checkable permission cascade supports checked, unchecked, and indeterminate parent states.

## Accessibility
- Root uses role="tree"; rows use role="treeitem"; nested lists use role="group".
- aria-expanded on folders, aria-selected on the active node.
- Never rely on indentation alone; keep generous click targets.`,
    propsList: [
      { name: "items", type: "CascadeNode[]", defaultVal: "-", description: "Hierarchical cascade data." },
      { name: "defaultExpanded", type: "string[]", defaultVal: "[]", description: "Node ids expanded on first render." },
      { name: "selectedId", type: "string", defaultVal: "-", description: "Controlled selected node id." },
      { name: "onSelect", type: "(id: string) => void", defaultVal: "-", description: "Called when a node is selected." },
      { name: "checkable", type: "boolean", defaultVal: "false", description: "Adds checkboxes and indeterminate parent state." },
      { name: "aria-label", type: "string", defaultVal: '"Cascade"', description: "Accessible name for the cascade." },
    ],
    renderPreview: (motion) => (
      <fm.div
        initial={motion ? { opacity: 0, y: 10 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 360, damping: 24, duration: motion ? undefined : 0 }}
      >
        <CascadePreview motion={motion} />
      </fm.div>
    ),
  },
};

export function DataDisplayDocPageClient({ slug }: { slug: string }) {
  const config = dataDisplayCatalog[slug];
  if (!config) return null;
  return <NavDocTemplate {...config} category="Data Display" />;
}
