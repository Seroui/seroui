"use client";

import { PreviewThemeSwitcher } from "./preview-theme";
import { useState } from "react";
import { MotionConfig, motion as m } from "motion/react";

export function TabsShowcase({
  motion,
  onMotionChange,
}: {
  motion: boolean;
  onMotionChange: (m: boolean) => void;
}) {
  const [tab, setTab] = useState<"Overview" | "Tokens" | "Examples">("Overview");
  const [pillTab, setPillTab] = useState<"All" | "New" | "Popular">("All");
  const [vTab, setVTab] = useState<"Profile" | "Billing" | "Alerts">("Profile");
  const motionCls = motion ? "transition duration-150" : "transition-none";

  return (
    <MotionConfig reducedMotion={motion ? "user" : "always"}>
    <div className="border-2 border-ink bg-white shadow-[4px_4px_0_0_#0a0a0a]">
      <div className="sero-preview-chrome flex flex-wrap items-center justify-between gap-4 border-b-2 border-ink/15 bg-paper px-4 py-3">
        <span className="font-mono text-xs font-bold uppercase tracking-widest text-ink/70">
          Interactive Preview
        </span>
        <div className="flex flex-wrap items-center gap-2">
          <PreviewThemeSwitcher />
          <div
            role="group"
            aria-label="Preview motion"
            className="flex border-2 border-ink bg-white"
          >
            {[
              { label: "Motion On", value: true },
              { label: "Off", value: false },
            ].map((opt) => (
              <button
                key={opt.label}
                type="button"
                aria-pressed={motion === opt.value}
                onClick={() => onMotionChange(opt.value)}
                className={`px-2.5 py-1 font-mono text-[11px] font-bold uppercase transition ${
                  motion === opt.value
                    ? "bg-saffron text-ink"
                    : "text-ink/70 hover:text-ink"
                } ${!opt.value ? "border-l-2 border-ink" : ""}`}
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
                className="relative inline-flex items-center gap-2 rounded-full border-2 border-ink px-4 py-1.5 text-xs font-bold text-ink"
              >
                {pillTab === item.id && (
                  <m.span
                    layoutId="pill-tab-highlight"
                    transition={{ type: "spring", stiffness: 420, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-sky-300"
                  />
                )}
                <span className="relative z-10">{item.id}</span>
                <span className="relative z-10 border border-ink bg-lime px-1.5 py-0.2 font-mono text-[10px] font-black">
                  {item.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-2.5 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
            Vertical Settings Tabs
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <div role="tablist" aria-orientation="vertical" className="flex flex-row gap-1.5 sm:w-36 sm:flex-col">
              {(["Profile", "Billing", "Alerts"] as const).map((vt) => (
                <button
                  key={vt}
                  type="button"
                  role="tab"
                  aria-selected={vTab === vt}
                  onClick={() => setVTab(vt)}
                  className={`border-2 border-ink px-3 py-1.5 text-left text-xs font-bold ${
                    vTab === vt ? "bg-violet-300 shadow-[2px_2px_0_0_#0a0a0a]" : "bg-white hover:bg-paper"
                  }`}
                >
                  {vt}
                </button>
              ))}
            </div>
            <div className="flex-1 border-2 border-ink bg-paper p-3 text-xs font-bold">
              {vTab === "Profile" && "Edit display name, avatar, and Sinhala bio."}
              {vTab === "Billing" && "Manage LKR invoices and payment methods."}
              {vTab === "Alerts" && "Configure email, SMS, and WhatsApp notifications."}
            </div>
          </div>
        </div>
      </div>
    </div>
    </MotionConfig>
  );
}
