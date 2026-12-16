"use client";

import { useState } from "react";

export function TabsShowcase({
  motion,
  onMotionChange,
}: {
  motion: boolean;
  onMotionChange: (m: boolean) => void;
}) {
  const [tab, setTab] = useState<"Overview" | "Tokens" | "Examples">("Overview");
  const [pillTab, setPillTab] = useState<"All" | "New" | "Popular">("All");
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
        <div role="tablist" aria-label="Docs sections" className="flex border-b-2 border-ink">
          {(["Overview", "Tokens", "Examples"] as const).map((t) => (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={tab === t}
              onClick={() => setTab(t)}
              className={`px-4 py-2 text-sm font-bold ${motionCls} ${
                tab === t
                  ? "border-2 border-b-0 border-ink bg-saffron text-ink -mb-[2px]"
                  : "text-ink/60 hover:text-ink"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div role="tabpanel" className="border-2 border-ink bg-paper p-4 text-sm font-bold text-ink">
          {tab === "Overview" && "Overview: Brutalist tabs with keyboard arrow navigation."}
          {tab === "Tokens" && "Tokens: --sero-tab-bg, --sero-tab-active, --sero-tab-border."}
          {tab === "Examples" && "Examples: Underline, Pill, Boxed, and Vertical tabs."}
        </div>

        <div>
          <p className="mb-2.5 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
            Pill Filter Tabs + Badges
          </p>
          <div role="tablist" aria-label="Filter tabs" className="flex flex-wrap gap-2">
            {[
              { id: "All" as const, count: 24 },
              { id: "New" as const, count: 6 },
              { id: "Popular" as const, count: 12 },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={pillTab === item.id}
                onClick={() => setPillTab(item.id)}
                className={`inline-flex items-center gap-2 rounded-full border-2 border-ink px-4 py-1.5 text-xs font-bold ${motionCls} ${
                  pillTab === item.id
                    ? "bg-sky-300 text-ink shadow-none translate-x-[1px] translate-y-[1px]"
                    : "bg-white text-ink shadow-[2px_2px_0_0_#0a0a0a] hover:bg-paper"
                }`}
              >
                {item.id}
                <span className="border border-ink bg-lime px-1.5 py-0.2 font-mono text-[10px] font-black">
                  {item.count}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
