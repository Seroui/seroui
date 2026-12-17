"use client";

import { useState } from "react";
import { MotionConfig, motion as fm } from "motion/react";

type TagType = "Added" | "Changed" | "Fixed";

type Entry = {
  tag: TagType;
  title: string;
  desc: string;
};

const v010Entries: Entry[] = [
  {
    tag: "Added",
    title: "Actions Suite (9 components)",
    desc: "Button, Icon Buttons (12 categories), Button Groups, Link Button, Dropdown Menu, Toggle, Toggle Group, Copy Button, and Floating Action Button.",
  },
  {
    tag: "Added",
    title: "Navigation Suite (24 components)",
    desc: "Navbar, Mega Menu, Mobile Menu, Drawer Navigation, Sidebar, Tabs, Route Tabs, Breadcrumb, Pagination, Stepper, Command Palette, Dock, Footer, and more.",
  },
  {
    tag: "Added",
    title: "Cards & Layout Suite (33 components)",
    desc: "Multi-variant Product, Pricing, Profile, Testimonial, Feature, Stat, and Blog cards plus Bento Grid, Accordion, Carousel, Timeline, and Page Layouts.",
  },
  {
    tag: "Added",
    title: "Feedback & Animations (33 sections)",
    desc: "25 multi-format Feedback components and 8 Motion choreography sections powered by motion/react.",
  },
  {
    tag: "Added",
    title: "Sri Lankan Localization",
    desc: "Sinhala, English & Tamil Type (with 8+ English, 10 Sinhala, 8 Tamil fonts), Singlish input, NIC & +94 Phone validation, LKR Currency, and Lang Switcher.",
  },
  {
    tag: "Added",
    title: "Interactive CLI (npx sero-ui init)",
    desc: "Terminal wizard for selecting AI coding agents, script family, font, Lanka Brutal preset, and generating sero.config.json.",
  },
  {
    tag: "Changed",
    title: "Pure Lanka Brutal Focus",
    desc: "Focused the component library and documentation exclusively on thick ink borders, hard offset shadows, and solid high-contrast colors.",
  },
  {
    tag: "Fixed",
    title: "Next.js 16 Dynamic Routes & MotionConfig",
    desc: "Wrapped dynamic docs routes in Suspense and configured MotionConfig reducedMotion='never' for consistent playground animations.",
  },
];

const tagColors: Record<TagType, string> = {
  Added: "bg-emerald-300",
  Changed: "bg-sky-300",
  Fixed: "bg-amber-300",
};

export function ChangelogFeed() {
  const [filter, setFilter] = useState<"All" | TagType>("All");

  const filtered =
    filter === "All"
      ? v010Entries
      : v010Entries.filter((e) => e.tag === filter);

  return (
    <MotionConfig reducedMotion="never">
      <div className="space-y-8">
        {/* Filter chips */}
        <div className="flex flex-wrap gap-2">
          {(["All", "Added", "Changed", "Fixed"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className="relative border-2 border-ink px-3.5 py-1.5 font-mono text-xs font-black uppercase text-ink"
            >
              {filter === tab && (
                <fm.span
                  layoutId="changelog-filter-pill"
                  transition={{ type: "spring", stiffness: 450, damping: 28 }}
                  className="absolute inset-0 bg-saffron"
                />
              )}
              <span className="relative z-10">{tab}</span>
            </button>
          ))}
        </div>

        {/* v0.1.0 Release */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="border-2 border-ink bg-lime px-2.5 py-1 font-mono text-xs font-black shadow-[2px_2px_0_0_#0a0a0a]">
              v0.1.0
            </span>
            <span className="font-mono text-xs font-bold text-ink/60">
              December 2026 · Initial Lanka Brutal Release
            </span>
          </div>

          <div className="space-y-3 border-l-2 border-ink pl-4">
            {filtered.map((entry, i) => (
              <fm.div
                key={entry.title}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: "spring", stiffness: 380, damping: 24, delay: i * 0.03 }}
                whileHover={{ x: 4 }}
                className="border-2 border-ink bg-white p-4 shadow-[4px_4px_0_0_#0a0a0a]"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`border border-ink ${tagColors[entry.tag]} px-2 py-0.5 font-mono text-[10px] font-black uppercase`}
                  >
                    {entry.tag}
                  </span>
                  <h3 className="text-sm font-black text-ink">{entry.title}</h3>
                </div>
                <p className="mt-1.5 text-xs font-bold text-ink/75">
                  {entry.desc}
                </p>
              </fm.div>
            ))}
          </div>
        </div>

        {/* Upcoming v0.2.0 */}
        <div className="border-2 border-dashed border-ink bg-paper p-5">
          <div className="flex items-center gap-2">
            <span className="border-2 border-ink bg-violet-300 px-2 py-0.5 font-mono text-[10px] font-black uppercase">
              v0.2.0 · UPCOMING
            </span>
          </div>
          <p className="mt-2 text-xs font-bold text-ink/80">
            Forms component suite (Input, Select, Date Picker, Switch), public
            npm package release for{" "}
            <code className="font-mono">@sero-ui/react</code>, and{" "}
            <code className="font-mono">npx sero-ui add</code> component
            generator.
          </p>
        </div>
      </div>
    </MotionConfig>
  );
}
