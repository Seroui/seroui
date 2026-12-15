"use client";

import { useState } from "react";
import {
  Bold,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Italic,
  LayoutGrid,
  List,
  Minus,
  Plus,
  Underline,
} from "lucide-react";

export function ButtonGroupShowcase({
  motion,
  onMotionChange,
}: {
  motion: boolean;
  onMotionChange: (m: boolean) => void;
}) {
  const [segment, setSegment] = useState<"Day" | "Week" | "Month">("Week");
  const [formats, setFormats] = useState<string[]>(["Bold"]);
  const [view, setView] = useState<"Grid" | "List">("Grid");
  const [qty, setQty] = useState(2);
  const [page, setPage] = useState(2);
  const [lang, setLang] = useState<"සිං" | "த" | "EN">("EN");
  const [splitOpen, setSplitOpen] = useState(false);

  const toggleFormat = (item: string) => {
    setFormats((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item],
    );
  };

  const groupWrap =
    "inline-flex border-2 border-ink bg-white shadow-[3px_3px_0_0_#0a0a0a] divide-x-2 divide-ink";

  const motionCls = motion ? "transition duration-150" : "transition-none";

  return (
    <div className="border-2 border-ink bg-white shadow-[4px_4px_0_0_#0a0a0a]">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-ink/15 bg-paper px-4 py-3">
        <span className="font-mono text-xs font-bold uppercase tracking-widest text-ink/70">
          Interactive Preview
        </span>

        <div className="flex items-center gap-2.5">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-ink/70">
            Motion
          </span>
          <div className="flex border-2 border-ink bg-white">
            {[
              { label: "On", value: true },
              { label: "Off", value: false },
            ].map((opt) => (
              <button
                key={opt.label}
                type="button"
                onClick={() => onMotionChange(opt.value)}
                className={`px-3 py-1 font-mono text-xs font-bold uppercase transition ${
                  motion === opt.value
                    ? "bg-saffron text-ink"
                    : "text-ink/70 hover:text-ink"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-6 p-6">
        {/* Basic group */}
        <div>
          <p className="mb-2.5 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
            Basic Group
          </p>
          <div role="group" aria-label="Document actions" className={groupWrap}>
            {["Save", "Cancel", "Delete"].map((label) => (
              <button
                key={label}
                type="button"
                className={`px-4 py-2 text-sm font-bold hover:bg-sky-300 active:bg-sky-400 ${motionCls}`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Segmented control */}
        <div>
          <p className="mb-2.5 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
            Segmented Control (Single Select)
          </p>
          <div
            role="radiogroup"
            aria-label="Timeframe"
            className={groupWrap}
          >
            {(["Day", "Week", "Month"] as const).map((opt) => {
              const active = segment === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setSegment(opt)}
                  className={`px-4 py-2 text-sm font-bold ${motionCls} ${
                    active
                      ? "bg-saffron text-ink"
                      : "bg-white text-ink hover:bg-paper"
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>

        {/* Multi-select group */}
        <div>
          <p className="mb-2.5 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
            Multi-Select Group
          </p>
          <div role="group" aria-label="Text formatting" className={groupWrap}>
            {[
              { name: "Bold", icon: <Bold className="h-4 w-4" /> },
              { name: "Italic", icon: <Italic className="h-4 w-4" /> },
              { name: "Underline", icon: <Underline className="h-4 w-4" /> },
            ].map((item) => {
              const active = formats.includes(item.name);
              return (
                <button
                  key={item.name}
                  type="button"
                  aria-pressed={active}
                  aria-label={item.name}
                  onClick={() => toggleFormat(item.name)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-bold ${motionCls} ${
                    active
                      ? "bg-violet-300 text-ink"
                      : "bg-white text-ink/80 hover:bg-paper"
                  }`}
                >
                  {item.icon}
                  {item.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Quantity stepper + Icon group + Split button */}
        <div className="flex flex-wrap gap-8">
          <div>
            <p className="mb-2.5 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
              Quantity Stepper
            </p>
            <div role="group" aria-label="Quantity" className={groupWrap}>
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className={`px-3 py-2 font-bold hover:bg-rose-200 ${motionCls}`}
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="grid min-w-[2.5rem] place-items-center px-3 py-2 font-mono text-sm font-bold">
                {qty}
              </span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQty((q) => q + 1)}
                className={`px-3 py-2 font-bold hover:bg-emerald-200 ${motionCls}`}
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div>
            <p className="mb-2.5 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
              Icon Group
            </p>
            <div role="group" aria-label="View mode" className={groupWrap}>
              {[
                { name: "Grid" as const, icon: <LayoutGrid className="h-4 w-4" /> },
                { name: "List" as const, icon: <List className="h-4 w-4" /> },
              ].map((v) => (
                <button
                  key={v.name}
                  type="button"
                  aria-label={`${v.name} view`}
                  aria-pressed={view === v.name}
                  onClick={() => setView(v.name)}
                  className={`p-2.5 ${motionCls} ${
                    view === v.name
                      ? "bg-sky-300 text-ink"
                      : "bg-white text-ink/75 hover:bg-paper"
                  }`}
                >
                  {v.icon}
                </button>
              ))}
            </div>
          </div>

          <div className="relative">
            <p className="mb-2.5 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
              Split Button
            </p>
            <div className={groupWrap}>
              <button
                type="button"
                className={`bg-saffron px-4 py-2 text-sm font-bold text-ink hover:brightness-95 ${motionCls}`}
              >
                Save
              </button>
              <button
                type="button"
                aria-label="More save options"
                aria-expanded={splitOpen}
                onClick={() => setSplitOpen((o) => !o)}
                className={`bg-saffron px-2.5 py-2 text-ink hover:brightness-95 ${motionCls}`}
              >
                <ChevronDown className="h-4 w-4" />
              </button>
            </div>
            {splitOpen && (
              <div className="absolute left-0 z-10 mt-1.5 w-40 border-2 border-ink bg-white py-1 text-xs font-bold shadow-[3px_3px_0_0_#0a0a0a]">
                <button
                  type="button"
                  onClick={() => setSplitOpen(false)}
                  className="block w-full px-3 py-1.5 text-left hover:bg-paper"
                >
                  Save &amp; Publish
                </button>
                <button
                  type="button"
                  onClick={() => setSplitOpen(false)}
                  className="block w-full px-3 py-1.5 text-left hover:bg-paper"
                >
                  Save as Draft
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Pagination + Language group */}
        <div className="flex flex-wrap gap-8">
          <div>
            <p className="mb-2.5 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
              Pagination Group
            </p>
            <div role="group" aria-label="Pagination" className={groupWrap}>
              <button
                type="button"
                aria-label="Previous page"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className={`px-2.5 py-2 ${motionCls} hover:bg-paper`}
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              {[1, 2, 3].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setPage(n)}
                  className={`px-3.5 py-2 font-mono text-sm font-bold ${motionCls} ${
                    page === n ? "bg-saffron text-ink" : "bg-white hover:bg-paper"
                  }`}
                >
                  {n}
                </button>
              ))}
              <button
                type="button"
                aria-label="Next page"
                onClick={() => setPage((p) => Math.min(3, p + 1))}
                className={`px-2.5 py-2 ${motionCls} hover:bg-paper`}
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div>
            <p className="mb-2.5 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
              Language Group (Sinhala / Tamil / EN)
            </p>
            <div role="radiogroup" aria-label="Language" className={groupWrap}>
              {(["සිං", "த", "EN"] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  role="radio"
                  aria-checked={lang === code}
                  onClick={() => setLang(code)}
                  className={`px-3.5 py-2 text-sm font-bold ${motionCls} ${
                    lang === code
                      ? "bg-emerald-300 text-ink"
                      : "bg-white hover:bg-paper"
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
