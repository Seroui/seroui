"use client";

import { useMemo, useState, type ReactNode } from "react";
import { AnimatePresence, motion as fm } from "motion/react";
import { ArrowDownRight, ArrowUpRight, Wallet } from "lucide-react";
import type { NavPropRow } from "./nav-doc-template";
import { NavDocTemplate } from "./nav-doc-template";

export type ChartsDocConfig = {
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
/*  Shared helpers                                                            */
/* -------------------------------------------------------------------------- */

const INK = "#0a0a0a";

function linePath(points: Array<{ x: number; y: number }>) {
  return points
    .map((point, index) => `${index === 0 ? "M" : "L"}${point.x.toFixed(1)} ${point.y.toFixed(1)}`)
    .join(" ");
}

function arrowSummary(series: Array<{ label: string; value: number }>, unit = "LKR K") {
  return series.map((item) => `${item.label}: ${unit} ${item.value}`).join(", ");
}

function ChartTable({
  columns,
  rows,
  caption,
}: {
  columns: string[];
  rows: Array<Array<string | number>>;
  caption: string;
}) {
  return (
    <details className="border-2 border-ink/15 bg-white/70">
      <summary className="cursor-pointer px-3 py-1.5 font-mono text-[10px] font-black uppercase tracking-wider text-ink/55 transition hover:text-ink">
        View data table
      </summary>
      <div className="overflow-x-auto border-t-2 border-ink/10">
        <table className="w-full text-left text-[11px]">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr className="border-b border-ink/15 bg-paper">
              {columns.map((column) => (
                <th key={column} scope="col" className="px-3 py-1.5 font-mono text-[9px] font-black uppercase text-ink/55">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rowIndex) => (
              <tr key={rowIndex} className="border-b border-ink/10 last:border-b-0">
                {row.map((cell, cellIndex) => (
                  <td key={cellIndex} className="px-3 py-1.5 font-bold text-ink/75 tabular-nums">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}

function ToggleGroup<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="inline-flex divide-x-2 divide-ink border-2 border-ink bg-white shadow-[2px_2px_0_0_#0a0a0a]"
    >
      {options.map((option) => (
        <fm.button
          key={option.value}
          type="button"
          aria-pressed={value === option.value}
          whileTap={{ scale: 0.94 }}
          transition={{ type: "spring", stiffness: 460, damping: 24 }}
          onClick={() => onChange(option.value)}
          className={`px-3 py-1 font-mono text-[11px] font-black uppercase transition-colors ${
            value === option.value ? "bg-lime" : "bg-white hover:bg-paper"
          }`}
        >
          {option.label}
        </fm.button>
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Line & Area Chart                                                         */
/* -------------------------------------------------------------------------- */

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const lineSeries = [
  { key: "revenue", label: "Revenue", color: "#0a0a0a", fill: "#ffb703", values: [320, 410, 380, 520, 490, 610, 580, 720, 690, 840, 910, 1040] },
  { key: "target", label: "Target", color: "#0284c7", fill: "#38bdf8", values: [360, 390, 420, 460, 500, 540, 580, 630, 680, 740, 800, 880] },
] as const;

function LineAreaPreview({ motion }: { motion: boolean }) {
  const [mode, setMode] = useState<"single" | "multi" | "area">("area");
  const [activeIndex, setActiveIndex] = useState<number | null>(7);

  const width = 640;
  const height = 260;
  const pad = { top: 18, right: 18, bottom: 32, left: 52 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const max = 1100;
  const ticks = [0, 200, 400, 600, 800, 1000];

  const visibleSeries = mode === "single" ? [lineSeries[0]] : [...lineSeries];

  const xFor = (index: number) =>
    pad.left + (index / (months.length - 1)) * plotW;
  const yFor = (value: number) => pad.top + plotH - (value / max) * plotH;

  function handlePointerMove(clientX: number, rect: DOMRect) {
    const svgX = ((clientX - rect.left) / rect.width) * width;
    const ratio = (svgX - pad.left) / plotW;
    const index = Math.round(Math.min(1, Math.max(0, ratio)) * (months.length - 1));
    setActiveIndex(index);
  }

  const active = activeIndex !== null ? activeIndex : null;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-3">
          {visibleSeries.map((series) => (
            <span key={series.key} className="inline-flex items-center gap-1.5 font-mono text-[10px] font-black uppercase text-ink/65">
              <span className="h-2.5 w-2.5 border border-ink" style={{ background: series.color === INK ? series.fill : series.color }} />
              {series.label}
            </span>
          ))}
        </div>
        <ToggleGroup
          label="Line chart variant"
          value={mode}
          onChange={setMode}
          options={[
            { value: "single", label: "Single" },
            { value: "multi", label: "Multi" },
            { value: "area", label: "Area" },
          ]}
        />
      </div>

      <div className="border-2 border-ink bg-white p-3 shadow-[4px_4px_0_0_#0a0a0a]">
        <div className="relative">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            role="img"
            aria-label={`Monthly revenue in LKR thousands. ${arrowSummary(months.map((label, index) => ({ label, value: lineSeries[0].values[index] })))}`}
            className="h-auto w-full touch-none"
            onPointerMove={(event) => handlePointerMove(event.clientX, event.currentTarget.getBoundingClientRect())}
            onPointerLeave={() => setActiveIndex(null)}
          >
            {ticks.map((tick) => {
              const y = yFor(tick);
              return (
                <g key={tick}>
                  <line x1={pad.left} x2={width - pad.right} y1={y} y2={y} stroke={INK} strokeOpacity={tick === 0 ? 0.5 : 0.12} strokeWidth={tick === 0 ? 2 : 1} />
                  <text x={pad.left - 8} y={y + 3} textAnchor="end" fontSize="10" fontWeight="700" fill={INK} fillOpacity="0.55" fontFamily="monospace">
                    {tick === 0 ? "0" : `${tick / 1000 >= 1 ? "1M" : `${tick}K`}`}
                  </text>
                </g>
              );
            })}

            {months.map((month, index) => (
              <text
                key={month}
                x={xFor(index)}
                y={height - 10}
                textAnchor="middle"
                fontSize="10"
                fontWeight="700"
                fill={INK}
                fillOpacity={active === index ? 1 : 0.5}
                fontFamily="monospace"
              >
                {month}
              </text>
            ))}

            {active !== null && (
              <line
                x1={xFor(active)}
                x2={xFor(active)}
                y1={pad.top}
                y2={pad.top + plotH}
                stroke={INK}
                strokeOpacity="0.35"
                strokeDasharray="4 4"
              />
            )}

            {visibleSeries.map((series) => {
              const points = series.values.map((value, index) => ({
                x: xFor(index),
                y: yFor(value),
              }));
              const path = linePath(points);
              const areaPath =
                mode === "area"
                  ? `${path} L${points[points.length - 1].x} ${pad.top + plotH} L${points[0].x} ${pad.top + plotH} Z`
                  : "";

              return (
                <g key={series.key}>
                  {mode === "area" && (
                    <fm.path
                      d={areaPath}
                      fill={series.fill}
                      fillOpacity={series.key === "revenue" ? 0.45 : 0.2}
                      initial={motion ? { opacity: 0 } : false}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.4 }}
                    />
                  )}
                  <fm.path
                    d={path}
                    fill="none"
                    stroke={series.color === INK ? INK : series.color}
                    strokeWidth="3"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    initial={motion ? { pathLength: 0 } : false}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                  />
                  {points.map((point, index) => (
                    <fm.circle
                      key={index}
                      cx={point.x}
                      cy={point.y}
                      fill={active === index ? series.fill : "#fffdf5"}
                      stroke={INK}
                      strokeWidth="2"
                      initial={false}
                      animate={
                        motion
                          ? { r: active === index ? 6 : 2.5, scale: active === index ? 1 : 0.9 }
                          : { r: active === index ? 5 : 2.5 }
                      }
                      transition={{ type: "spring", stiffness: 460, damping: 20 }}
                      style={{ transformOrigin: `${point.x}px ${point.y}px` }}
                    />
                  ))}
                </g>
              );
            })}
          </svg>

          <AnimatePresence mode="wait">
            {active !== null && (
            <fm.div
              key={active}
              initial={motion ? { opacity: 0, y: -6, scale: 0.96 } : false}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={motion ? { opacity: 0, y: -6, scale: 0.96 } : { opacity: 0 }}
              transition={{ duration: motion ? 0.14 : 0 }}
              className="pointer-events-none absolute top-2 z-10 min-w-36 border-2 border-ink bg-white p-2 shadow-[3px_3px_0_0_#0a0a0a]"
              style={{
                left: `${Math.min(78, Math.max(2, (xFor(active) / width) * 100))}%`,
              }}
            >
              <p className="font-mono text-[9px] font-black uppercase tracking-wider text-ink/55">
                {months[active]} 2026
              </p>
              {visibleSeries.map((series) => (
                <p key={series.key} className="mt-0.5 flex items-center justify-between gap-4 text-[11px] font-bold">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 border border-ink" style={{ background: series.key === "revenue" ? series.fill : series.color }} />
                    {series.label}
                  </span>
                  <span className="font-black tabular-nums">LKR {series.values[active]}K</span>
                </p>
              ))}
            </fm.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <ChartTable
        caption="Monthly revenue and target in LKR thousands"
        columns={["Month", "Revenue (LKR K)", "Target (LKR K)"]}
        rows={months.map((month, index) => [month, lineSeries[0].values[index], lineSeries[1].values[index]])}
      />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Bar Chart                                                                 */
/* -------------------------------------------------------------------------- */

const barData = [
  { label: "Colombo", retail: 420, online: 310, wholesale: 140 },
  { label: "Kandy", retail: 260, online: 220, wholesale: 90 },
  { label: "Galle", retail: 190, online: 180, wholesale: 70 },
  { label: "Jaffna", retail: 150, online: 160, wholesale: 60 },
  { label: "Matara", retail: 120, online: 110, wholesale: 45 },
];

type BarMode = "vertical" | "horizontal" | "grouped" | "stacked";

function BarChartPreview({ motion }: { motion: boolean }) {
  const [mode, setMode] = useState<BarMode>("grouped");
  const [active, setActive] = useState<string | null>("Colombo");

  const width = 640;
  const height = 280;
  const pad = { top: 20, right: 20, bottom: 38, left: 54 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const max = 900;

  const keys = ["retail", "online", "wholesale"] as const;
  const colors = { retail: "#ffb703", online: "#38bdf8", wholesale: "#c9f24a" } as const;
  const seriesLabels = { retail: "Retail", online: "Online", wholesale: "Wholesale" } as const;

  const horizontal = mode === "horizontal";
  const stacked = mode === "stacked";

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-3">
          {keys.map((key) => (
            <span key={key} className="inline-flex items-center gap-1.5 font-mono text-[10px] font-black uppercase text-ink/65">
              <span className="h-2.5 w-2.5 border border-ink" style={{ background: colors[key] }} />
              {seriesLabels[key]}
            </span>
          ))}
        </div>
        <ToggleGroup
          label="Bar chart variant"
          value={mode}
          onChange={setMode}
          options={[
            { value: "vertical", label: "Vertical" },
            { value: "horizontal", label: "Horizontal" },
            { value: "grouped", label: "Grouped" },
            { value: "stacked", label: "Stacked" },
          ]}
        />
      </div>

      <div className="border-2 border-ink bg-white p-3 shadow-[4px_4px_0_0_#0a0a0a]">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label={`Sales by district in LKR thousands. ${barData.map((item) => `${item.label}: retail ${item.retail}, online ${item.online}, wholesale ${item.wholesale}`).join("; ")}`}
          className="h-auto w-full"
        >
          {horizontal ? (
            (() => {
              const totals = barData.map((item) => item.retail + item.online + item.wholesale);
              const localMax = 900;
              const rowH = plotH / barData.length;
              const xFor = (value: number) => pad.left + (value / localMax) * plotW;
              return (
                <>
                  {[0, 300, 600, 900].map((tick) => (
                    <g key={tick}>
                      <line x1={xFor(tick)} x2={xFor(tick)} y1={pad.top} y2={pad.top + plotH} stroke={INK} strokeOpacity={tick === 0 ? 0.5 : 0.12} strokeWidth={tick === 0 ? 2 : 1} />
                      <text x={xFor(tick)} y={height - 12} textAnchor="middle" fontSize="10" fontWeight="700" fill={INK} fillOpacity="0.55" fontFamily="monospace">
                        {tick === 0 ? "0" : `${tick}K`}
                      </text>
                    </g>
                  ))}
                  {barData.map((item, index) => {
                    const y = pad.top + index * rowH + rowH * 0.18;
                    const barH = rowH * 0.64;
                    const isActive = active === item.label;
                    return (
                      <g key={item.label} onMouseEnter={() => setActive(item.label)} onMouseLeave={() => setActive(null)}>
                        <text x={pad.left - 8} y={y + barH / 2 + 3} textAnchor="end" fontSize="10" fontWeight="700" fill={INK} fillOpacity={isActive ? 1 : 0.6} fontFamily="monospace">
                          {item.label}
                        </text>
                        <fm.rect
                          x={pad.left}
                          y={y}
                          height={barH}
                          fill={isActive ? colors.retail : "#ffb703"}
                          fillOpacity={isActive ? 1 : 0.75}
                          stroke={INK}
                          strokeWidth="2"
                          initial={motion ? { width: 0 } : false}
                          animate={{ width: xFor(totals[index]) - pad.left }}
                          transition={{ type: "spring", stiffness: 120, damping: 20, delay: index * 0.05 }}
                        />
                        <text x={xFor(totals[index]) + 6} y={y + barH / 2 + 3} fontSize="10" fontWeight="700" fill={INK} fontFamily="monospace">
                          {totals[index]}K
                        </text>
                      </g>
                    );
                  })}
                </>
              );
            })()
          ) : (
            <>
              {[0, 200, 400, 600, 800, 900].map((tick) => {
                const y = pad.top + plotH - (tick / max) * plotH;
                return (
                  <g key={tick}>
                    <line x1={pad.left} x2={width - pad.right} y1={y} y2={y} stroke={INK} strokeOpacity={tick === 0 ? 0.5 : 0.12} strokeWidth={tick === 0 ? 2 : 1} />
                    <text x={pad.left - 8} y={y + 3} textAnchor="end" fontSize="10" fontWeight="700" fill={INK} fillOpacity="0.55" fontFamily="monospace">
                      {tick === 0 ? "0" : `${tick}K`}
                    </text>
                  </g>
                );
              })}

              {barData.map((item, index) => {
                const groupW = plotW / barData.length;
                const groupX = pad.left + index * groupW;
                const isActive = active === item.label;
                const innerW = groupW * 0.72;
                const startX = groupX + (groupW - innerW) / 2;

                if (stacked) {
                  let cursorY = pad.top + plotH;
                  const total = item.retail + item.online + item.wholesale;
                  return (
                    <g key={item.label} onMouseEnter={() => setActive(item.label)} onMouseLeave={() => setActive(null)}>
                      {keys.map((key, keyIndex) => {
                        const h = (item[key] / max) * plotH;
                        cursorY -= h;
                        return (
                          <fm.rect
                            key={key}
                            x={startX}
                            y={cursorY}
                            width={innerW}
                            height={h}
                            fill={colors[key]}
                            stroke={INK}
                            strokeWidth="2"
                            initial={motion ? { scaleY: 0, originY: 1 } : false}
                            animate={{ scaleY: 1 }}
                            transition={{ type: "spring", stiffness: 140, damping: 20, delay: index * 0.04 + keyIndex * 0.04 }}
                          />
                        );
                      })}
                      <text x={groupX + groupW / 2} y={height - 16} textAnchor="middle" fontSize="10" fontWeight="700" fill={INK} fillOpacity={isActive ? 1 : 0.6} fontFamily="monospace">
                        {item.label}
                      </text>
                      <text x={groupX + groupW / 2} y={cursorY - 6} textAnchor="middle" fontSize="9" fontWeight="700" fill={INK} fontFamily="monospace">
                        {total}K
                      </text>
                    </g>
                  );
                }

                const barW = mode === "vertical" ? innerW : (innerW - 8) / 3;
                const shownKeys: Array<keyof typeof colors> = mode === "vertical" ? ["retail"] : [...keys];
                return (
                  <g key={item.label} onMouseEnter={() => setActive(item.label)} onMouseLeave={() => setActive(null)}>
                    {shownKeys.map((key, keyIndex) => {
                      const value = item[key];
                      const h = (value / max) * plotH;
                      const x = startX + keyIndex * (barW + 4);
                      return (
                        <fm.rect
                          key={key}
                          x={x}
                          y={pad.top + plotH - h}
                          width={barW}
                          height={h}
                          fill={colors[key]}
                          fillOpacity={isActive || !active ? 1 : 0.55}
                          stroke={INK}
                          strokeWidth="2"
                          initial={motion ? { scaleY: 0, originY: 1 } : false}
                          animate={{ scaleY: 1 }}
                          transition={{ type: "spring", stiffness: 140, damping: 20, delay: index * 0.05 + keyIndex * 0.04 }}
                        />
                      );
                    })}
                    <text x={groupX + groupW / 2} y={height - 16} textAnchor="middle" fontSize="10" fontWeight="700" fill={INK} fillOpacity={isActive ? 1 : 0.6} fontFamily="monospace">
                      {item.label}
                    </text>
                  </g>
                );
              })}
            </>
          )}
        </svg>

        {active && (() => {
          const item = barData.find((entry) => entry.label === active);
          if (!item) return null;
          const total = item.retail + item.online + item.wholesale;
          return (
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 border-t-2 border-ink/10 pt-2 font-mono text-[10px] font-bold text-ink/65">
              <span className="font-black text-ink">{item.label}</span>
              <span>Retail {item.retail}K</span>
              <span>Online {item.online}K</span>
              <span>Wholesale {item.wholesale}K</span>
              <span className="ml-auto border border-ink bg-saffron px-1.5 py-0.5 font-black text-ink">
                Total {total}K
              </span>
            </div>
          );
        })()}
      </div>

      <ChartTable
        caption="Sales by district and channel in LKR thousands"
        columns={["District", "Retail", "Online", "Wholesale", "Total"]}
        rows={barData.map((item) => [
          item.label,
          item.retail,
          item.online,
          item.wholesale,
          item.retail + item.online + item.wholesale,
        ])}
      />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Pie & Donut Chart                                                         */
/* -------------------------------------------------------------------------- */

const pieData = [
  { label: "Card", value: 46, color: "#ffb703" },
  { label: "Bank transfer", value: 28, color: "#38bdf8" },
  { label: "Cash on delivery", value: 16, color: "#34d399" },
  { label: "Digital wallet", value: 10, color: "#c084fc" },
] as const;

function polar(cx: number, cy: number, radius: number, angle: number) {
  const rad = ((angle - 90) * Math.PI) / 180;
  return { x: cx + radius * Math.cos(rad), y: cy + radius * Math.sin(rad) };
}

function arcPath(cx: number, cy: number, outer: number, inner: number, start: number, end: number) {
  const largeArc = end - start > 180 ? 1 : 0;
  const oStart = polar(cx, cy, outer, start);
  const oEnd = polar(cx, cy, outer, end);
  const iEnd = polar(cx, cy, inner, end);
  const iStart = polar(cx, cy, inner, start);
  return [
    `M ${oStart.x.toFixed(2)} ${oStart.y.toFixed(2)}`,
    `A ${outer} ${outer} 0 ${largeArc} 1 ${oEnd.x.toFixed(2)} ${oEnd.y.toFixed(2)}`,
    `L ${iEnd.x.toFixed(2)} ${iEnd.y.toFixed(2)}`,
    `A ${inner} ${inner} 0 ${largeArc} 0 ${iStart.x.toFixed(2)} ${iStart.y.toFixed(2)}`,
    "Z",
  ].join(" ");
}

function PieDonutPreview({ motion }: { motion: boolean }) {
  const [variant, setVariant] = useState<"donut" | "pie">("donut");
  const [activeIndex, setActiveIndex] = useState(0);
  const total = useMemo(() => pieData.reduce((sum, item) => sum + item.value, 0), []);

  const size = 260;
  const cx = size / 2;
  const cy = size / 2;
  const outer = 104;
  const inner = variant === "donut" ? 62 : 0;
  const gap = 2.5;

  const slices = pieData.reduce<
    Array<{ label: string; value: number; color: string; index: number; start: number; end: number }>
  >((acc, item, index) => {
    const start = acc.length > 0 ? acc[acc.length - 1].end + gap : gap / 2;
    const sweep = (item.value / total) * 360 - gap;
    acc.push({ ...item, index, start, end: start + sweep });
    return acc;
  }, []);

  const active = pieData[activeIndex];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-[10px] font-black uppercase tracking-wider text-ink/55">
          Payment method mix · December
        </p>
        <ToggleGroup
          label="Pie chart variant"
          value={variant}
          onChange={setVariant}
          options={[
            { value: "donut", label: "Donut" },
            { value: "pie", label: "Pie" },
          ]}
        />
      </div>

      <div className="grid gap-5 border-2 border-ink bg-white p-4 shadow-[4px_4px_0_0_#0a0a0a] sm:grid-cols-[15rem_minmax(0,1fr)]">
        <div className="relative mx-auto w-full max-w-[16rem]">
          <svg
            viewBox={`0 0 ${size} ${size}`}
            role="img"
            aria-label={`Payment method mix. ${pieData.map((item) => `${item.label}: ${item.value}%`).join(", ")}`}
            className="h-auto w-full"
          >
            {slices.map((slice) => {
              const isActive = slice.index === activeIndex;
              return (
                <fm.path
                  key={slice.label}
                  d={arcPath(cx, cy, outer + (isActive ? 5 : 0), inner, slice.start, slice.end)}
                  fill={slice.color}
                  stroke={INK}
                  strokeWidth="2.5"
                  role="button"
                  tabIndex={0}
                  aria-label={`${slice.label}: ${slice.value}%`}
                  aria-pressed={isActive}
                  onMouseEnter={() => setActiveIndex(slice.index)}
                  onFocus={() => setActiveIndex(slice.index)}
                  onClick={() => setActiveIndex(slice.index)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setActiveIndex(slice.index);
                    }
                  }}
                  className="cursor-pointer outline-none focus-visible:stroke-[#0284c7]"
                  initial={motion ? { opacity: 0, scale: 0.85 } : false}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 22, delay: slice.index * 0.05 }}
                  style={{ transformOrigin: `${cx}px ${cy}px` }}
                />
              );
            })}

            {variant === "donut" && (
              <>
                <text x={cx} y={cy - 6} textAnchor="middle" fontSize="26" fontWeight="900" fill={INK} fontFamily="system-ui, sans-serif">
                  {active.value}%
                </text>
                <text x={cx} y={cy + 14} textAnchor="middle" fontSize="9" fontWeight="700" fill={INK} fillOpacity="0.55" fontFamily="monospace">
                  {active.label.length > 14 ? `${active.label.slice(0, 12)}…` : active.label}
                </text>
              </>
            )}
          </svg>
        </div>

        <div className="flex flex-col justify-center gap-2">
          {pieData.map((item, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={item.label}
                type="button"
                aria-pressed={isActive}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
                className={`flex items-center gap-3 border-2 border-ink px-3 py-2 text-left transition ${
                  isActive ? "bg-saffron shadow-[3px_3px_0_0_#0a0a0a]" : "bg-white hover:bg-paper"
                }`}
              >
                <span className="h-3.5 w-3.5 shrink-0 border-2 border-ink" style={{ background: item.color }} />
                <span className="min-w-0 flex-1 truncate text-xs font-black">{item.label}</span>
                <span className="font-mono text-xs font-black tabular-nums">{item.value}%</span>
              </button>
            );
          })}
          <p className="mt-1 font-mono text-[10px] font-bold text-ink/50">
            Hover, tap, or focus a segment to inspect it.
          </p>
        </div>
      </div>

      <ChartTable
        caption="Payment method mix"
        columns={["Payment method", "Share"]}
        rows={pieData.map((item) => [item.label, `${item.value}%`])}
      />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Sparkline                                                                 */
/* -------------------------------------------------------------------------- */

const sparkData = {
  revenue: { label: "Revenue", value: "LKR 1.04M", delta: "+18.4%", up: true, points: [12, 18, 15, 24, 21, 30, 36, 33, 42, 48, 55, 62], color: "#0a0a0a", fill: "#ffb703" },
  refunds: { label: "Refund rate", value: "1.2%", delta: "-0.4%", up: false, points: [42, 39, 41, 35, 33, 34, 28, 26, 24, 21, 19, 16], color: "#0a0a0a", fill: "#ff8fab" },
  orders: { label: "Orders", value: "1,204", delta: "+12.1%", up: true, points: [20, 24, 22, 28, 30, 27, 34, 38, 36, 42, 46, 52], color: "#0284c7", fill: "#38bdf8" },
} as const;

type SparkKey = keyof typeof sparkData;

function buildSpark(points: readonly number[], width: number, height: number) {
  const max = Math.max(...points);
  const min = Math.min(...points);
  const range = max - min || 1;
  const coords = points.map((point, index) => ({
    x: (index / (points.length - 1)) * width,
    y: height - 4 - ((point - min) / range) * (height - 10),
  }));
  return { coords, line: linePath(coords), area: `${linePath(coords)} L${width} ${height} L0 ${height} Z` };
}

function SparklinePreview({ motion }: { motion: boolean }) {
  const [active, setActive] = useState<SparkKey>("revenue");
  const [showAll, setShowAll] = useState(true);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <ToggleGroup
          label="Sparkline metric"
          value={active}
          onChange={setActive}
          options={[
            { value: "revenue", label: "Revenue" },
            { value: "refunds", label: "Refunds" },
            { value: "orders", label: "Orders" },
          ]}
        />
        <button
          type="button"
          aria-pressed={showAll}
          onClick={() => setShowAll((value) => !value)}
          className="border-2 border-ink bg-white px-3 py-1 font-mono text-[11px] font-black uppercase shadow-[2px_2px_0_0_#0a0a0a] transition hover:bg-paper active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
        >
          {showAll ? "Show featured" : "Show all KPIs"}
        </button>
      </div>

      {!showAll ? (
        <div className="border-2 border-ink bg-white p-4 shadow-[4px_4px_0_0_#0a0a0a]">
          {(() => {
            const item = sparkData[active];
            const { coords, line, area } = buildSpark(item.points, 560, 150);
            return (
              <>
                <div className="flex flex-wrap items-end justify-between gap-2">
                  <div>
                    <p className="font-mono text-[10px] font-black uppercase tracking-wider text-ink/55">{item.label}</p>
                    <p className="mt-1 text-2xl font-black tabular-nums">{item.value}</p>
                  </div>
                  <span className={`inline-flex items-center gap-1 border-2 border-ink px-2 py-0.5 font-mono text-[10px] font-black ${item.up ? "bg-emerald-200" : "bg-emerald-100"}`}>
                    {item.up ? <ArrowUpRight className="h-3 w-3" aria-hidden /> : <ArrowDownRight className="h-3 w-3" aria-hidden />}
                    {item.delta} vs last month
                  </span>
                </div>
                <svg viewBox="0 0 560 150" role="img" aria-label={`${item.label} trend across 12 months`} className="mt-3 h-auto w-full">
                  <path d={area} fill={item.fill} fillOpacity="0.55" />
                  <fm.path
                    d={line}
                    fill="none"
                    stroke={item.color}
                    strokeWidth="3"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    initial={motion ? { pathLength: 0 } : false}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                  />
                  {coords.map((point, index) => (
                    <circle key={index} cx={point.x} cy={point.y} r="3" fill="#fffdf5" stroke={INK} strokeWidth="2" />
                  ))}
                </svg>
              </>
            );
          })()}
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-3">
          {(Object.keys(sparkData) as SparkKey[]).map((key) => {
            const item = sparkData[key];
            const { coords, line, area } = buildSpark(item.points, 200, 64);
            const isActive = key === active;
            return (
              <button
                key={key}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActive(key)}
                className={`border-2 border-ink p-4 text-left transition ${
                  isActive ? "bg-saffron shadow-[4px_4px_0_0_#0a0a0a]" : "bg-white shadow-[4px_4px_0_0_#0a0a0a] hover:bg-paper"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="font-mono text-[10px] font-black uppercase tracking-wider text-ink/60">{item.label}</p>
                  {key === "revenue" && <Wallet className="h-4 w-4" aria-hidden />}
                </div>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="text-xl font-black tabular-nums">{item.value}</span>
                  <span className={`inline-flex items-center gap-0.5 font-mono text-[10px] font-black ${item.up ? "text-emerald-700" : "text-emerald-700"}`}>
                    {item.up ? <ArrowUpRight className="h-3 w-3" aria-hidden /> : <ArrowDownRight className="h-3 w-3" aria-hidden />}
                    {item.delta}
                  </span>
                </div>
                <svg viewBox="0 0 200 64" aria-hidden className="mt-2 h-14 w-full">
                  <path d={area} fill={item.fill} fillOpacity="0.55" />
                  <fm.path
                    d={line}
                    fill="none"
                    stroke={item.color}
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    initial={motion ? { pathLength: 0 } : false}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                  />
                  <circle cx={coords[coords.length - 1].x - 1.5} cy={coords[coords.length - 1].y} r="3" fill={item.fill} stroke={INK} strokeWidth="2" />
                </svg>
              </button>
            );
          })}
        </div>
      )}

      <ChartTable
        caption="Sparkline KPI values"
        columns={["Metric", "Current", "Change", "Direction"]}
        rows={(Object.keys(sparkData) as SparkKey[]).map((key) => {
          const item = sparkData[key];
          return [item.label, item.value, item.delta, item.up ? "Up" : "Down"];
        })}
      />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Configs                                                                   */
/* -------------------------------------------------------------------------- */

const baseChartProps: NavPropRow[] = [
  { name: "data", type: "ChartSeries[]", defaultVal: "[]", description: "Series data with label and numeric values." },
  { name: "height", type: "number", defaultVal: "260", description: "SVG viewBox height; width scales to the container." },
  { name: "showLegend", type: "boolean", defaultVal: "true", description: "Renders a text legend above the chart." },
  { name: "showTooltip", type: "boolean", defaultVal: "true", description: "Shows a hover/focus readout for the active point." },
  { name: "animate", type: "boolean", defaultVal: "true", description: "Draws paths or grows bars on mount; off when reduced motion is requested." },
  { name: "aria-label", type: "string", defaultVal: "Auto summary", description: "Accessible description; defaults to a generated text summary." },
];

export const chartsCatalog: Record<string, ChartsDocConfig> = {
  "line-area-chart": {
    title: "Line & Area Chart",
    description:
      "Single-line, multi-series, and filled area charts with path draw animation, hover readout, LKR axis labels, and a data table fallback.",
    fileName: "LineAreaChartDemo.tsx",
    mdName: "line-area-chart.md",
    tsxCode: () => `import { LineAreaChart } from "@sero-ui/react";

const data = [
  {
    name: "Revenue",
    color: "#0a0a0a",
    values: [
      { label: "Jan", value: 320 },
      { label: "Feb", value: 410 },
      { label: "Mar", value: 380 },
      { label: "Apr", value: 520 },
    ],
  },
];

export function LineAreaChartDemo() {
  return <LineAreaChart data={data} variant="area" unit="LKR K" showTooltip />;
}`,
    mdCode: () => `# LineAreaChart - Sero UI Skill

## Variants
- single: one line series.
- multi: two or more series with a legend.
- area: transparent fills under each line.

## Behavior
- Pointer move snaps to the nearest month and shows a readout card.
- Paths draw in over about 800ms; reduced motion renders immediately.
- Each chart declares role="img" and an aria-label with the full text summary.
- Render a "View data table" details element as an accessible fallback.

## Styling
- 3px ink or semantic strokes, square markers, no gradients.
- Axis labels use monospace 10px type with muted ink.
- Use tabular-nums in the readout so values do not jitter.`,
    propsList: [
      ...baseChartProps,
      { name: "variant", type: '"line" | "area"', defaultVal: '"area"', description: "Whether to fill beneath each series." },
      { name: "unit", type: "string", defaultVal: '""', description: "Suffix shown on axis ticks and readouts." },
      { name: "series", type: "1 | 2 | 3", defaultVal: "2", description: "Maximum visible line series." },
    ],
    renderPreview: (motion) => <LineAreaPreview motion={motion} />,
  },

  "bar-chart": {
    title: "Bar Chart",
    description:
      "Vertical, horizontal, grouped, and stacked bar charts with spring bar growth, legends, totals, tooltips, and a data table fallback.",
    fileName: "BarChartDemo.tsx",
    mdName: "bar-chart.md",
    tsxCode: () => `import { BarChart } from "@sero-ui/react";

const data = [
  { label: "Colombo", retail: 420, online: 310, wholesale: 140 },
  { label: "Kandy", retail: 260, online: 220, wholesale: 90 },
  { label: "Galle", retail: 190, online: 180, wholesale: 70 },
];

export function BarChartDemo() {
  return (
    <BarChart
      data={data}
      variant="grouped"
      series={[
        { key: "retail", label: "Retail", color: "#ffb703" },
        { key: "online", label: "Online", color: "#38bdf8" },
        { key: "wholesale", label: "Wholesale", color: "#c9f24a" },
      ]}
    />
  );
}`,
    mdCode: () => `# BarChart - Sero UI Skill

## Variants
- vertical: single series by category.
- horizontal: single bar per category with total labels; good for long district names.
- grouped: side-by-side bars per channel.
- stacked: segments stacked to a total with a total label above.

## Behavior
- Bars grow from the baseline with a spring; motion off renders the final layout.
- Hovering a group highlights it and shows the per-channel breakdown.
- Include totals in text; never rely on bar height alone.

## Accessibility
- role="img" with an aria-label summarising every category and value.
- Provide the "View data table" fallback below the chart.
- Keep 2px ink strokes and at most 4 series colours.`,
    propsList: [
      ...baseChartProps,
      { name: "variant", type: '"vertical" | "horizontal" | "grouped" | "stacked"', defaultVal: '"grouped"', description: "Bar arrangement." },
      { name: "series", type: "BarSeries[]", defaultVal: "[]", description: "Channel keys, labels, and colours." },
      { name: "showTotals", type: "boolean", defaultVal: "true", description: "Prints the group total on stacked bars." },
    ],
    renderPreview: (motion) => <BarChartPreview motion={motion} />,
  },

  "pie-donut-chart": {
    title: "Pie & Donut Chart",
    description:
      "Pie and donut charts with a centre KPI, hover/tap/focus segment inspection, legend buttons, and a data table fallback.",
    fileName: "PieDonutChartDemo.tsx",
    mdName: "pie-donut-chart.md",
    tsxCode: () => `import { PieDonutChart } from "@sero-ui/react";

const data = [
  { label: "Card", value: 46, color: "#ffb703" },
  { label: "Bank transfer", value: 28, color: "#38bdf8" },
  { label: "Cash on delivery", value: 16, color: "#34d399" },
  { label: "Digital wallet", value: 10, color: "#c084fc" },
];

export function PieDonutChartDemo() {
  return (
    <PieDonutChart
      data={data}
      variant="donut"
      centerLabel="Top method"
      showLegend
    />
  );
}`,
    mdCode: () => `# PieDonutChart - Sero UI Skill

## Variants
- donut: ring cut-out with a centre percentage and active label.
- pie: solid wedges when there is no centre KPI to show.

## Behavior
- Hover, focus, or tap a slice or legend row to activate it.
- Active slices pop outward by 5px and update the centre readout.
- Limit to 4-5 slices; merge the rest into "Other".

## Accessibility
- Every slice is focusable with role="button" and aria-pressed.
- The SVG role="img" aria-label lists every label with its percentage.
- Always render a text legend with the percentages next to the chart.`,
    propsList: [
      { name: "data", type: "PieDatum[]", defaultVal: "[]", description: "Slices with label, value, and colour." },
      { name: "variant", type: '"donut" | "pie"', defaultVal: '"donut"', description: "Ring or solid wedges." },
      { name: "centerLabel", type: "string", defaultVal: "Auto", description: "Caption under the centre percentage." },
      { name: "showLegend", type: "boolean", defaultVal: "true", description: "Shows interactive legend rows." },
      { name: "animate", type: "boolean", defaultVal: "true", description: "Scales slices in on mount." },
    ],
    renderPreview: (motion) => <PieDonutPreview motion={motion} />,
  },

  sparkline: {
    title: "Sparkline",
    description:
      "Inline mini charts for KPI cards and tables, with positive and negative trends, area fill, path draw animation, and accessible summaries.",
    fileName: "SparklineDemo.tsx",
    mdName: "sparkline.md",
    tsxCode: () => `import { Sparkline } from "@sero-ui/react";

export function SparklineDemo() {
  return (
    <div className="space-y-4">
      <Sparkline
        data={[12, 18, 15, 24, 21, 30, 36, 42]}
        trend="up"
        variant="area"
        aria-label="Revenue trending up 18.4%"
      />
      <Sparkline
        data={[42, 39, 41, 35, 33, 34, 28, 24]}
        trend="down"
        variant="line"
        aria-label="Refund rate trending down 0.4%"
      />
    </div>
  );
}`,
    mdCode: () => `# Sparkline - Sero UI Skill

## Variants
- line: minimal trend path for tables and compact KPI rows.
- area: filled sparkline for featured KPI cards.
- trend up / down: pair the line with a text delta and arrow icon.

## Behavior
- Path draws in over about 700ms; motion off shows the final path.
- The end point gets a filled marker so the latest value stands out.
- Clicking a KPI card in a grid can switch the featured sparkline.

## Accessibility
- Decorative sparklines use aria-hidden; informative ones get role="img" and a text summary.
- Always show the numeric value and trend direction as text next to the chart.
- Use tabular-nums for values so live updates do not jitter.`,
    propsList: [
      { name: "data", type: "number[]", defaultVal: "[]", description: "Ordered numeric points." },
      { name: "variant", type: '"line" | "area"', defaultVal: '"line"', description: "Fill beneath the path or keep it minimal." },
      { name: "trend", type: '"up" | "down" | "neutral"', defaultVal: '"neutral"', description: "Semantic direction for colour and icon pairing." },
      { name: "color", type: "string", defaultVal: '"#0a0a0a"', description: "Stroke colour of the path." },
      { name: "fill", type: "string", defaultVal: '"#ffb703"', description: "Area fill colour." },
      { name: "animate", type: "boolean", defaultVal: "true", description: "Draws the path on mount when motion is enabled." },
      { name: "aria-label", type: "string", defaultVal: "-", description: "Text summary for informative sparklines." },
    ],
    renderPreview: (motion) => <SparklinePreview motion={motion} />,
  },
};

export function ChartsDocPageClient({ slug }: { slug: string }) {
  const config = chartsCatalog[slug];
  if (!config) return null;
  return <NavDocTemplate {...config} category="Data Visualization" />;
}
