"use client";

import { useState, type ReactNode } from "react";
import { AnimatePresence, motion as fm } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Command,
  Compass,
  Folder,
  Globe,
  Home,
  LayoutGrid,
  Menu,
  Moon,
  Search,
  Settings,
  Sun,
  User,
  X,
} from "lucide-react";
import type { NavPropRow } from "./nav-doc-template";
import { NavDocTemplate } from "./nav-doc-template";

export type NavDocConfig = {
  title: string;
  description: string;
  fileName: string;
  mdName: string;
  tsxCode: (motion: boolean) => string;
  mdCode: (motion: boolean) => string;
  propsList: NavPropRow[];
  renderPreview: (motion: boolean) => ReactNode;
};

function MegaMenuPreview({ motion }: { motion: boolean }) {
  const [activeTab, setActiveTab] = useState<"Products" | "Solutions" | "Resources" | null>("Products");

  const panels = {
    Products: [
      { name: "UI Kit", bg: "bg-sky-200", desc: "40+ brutalist React blocks." },
      { name: "CLI Scaffolder", bg: "bg-rose-200", desc: "Zero-config setup in seconds." },
      { name: "AI Skills", bg: "bg-violet-200", desc: "Ready-to-paste agent specs." },
    ],
    Solutions: [
      { name: "Ecommerce", bg: "bg-emerald-200", desc: "LKR currency & cart flows." },
      { name: "SaaS Dashboards", bg: "bg-amber-200", desc: "Tables, filters & command bars." },
      { name: "Local Business", bg: "bg-sky-200", desc: "Sinhala-first & WhatsApp CTAs." },
    ],
    Resources: [
      { name: "Documentation", bg: "bg-lime", desc: "Guides, tokens & API props." },
      { name: "Changelog", bg: "bg-rose-200", desc: "Latest v0.1.0 releases." },
      { name: "Showcase", bg: "bg-violet-200", desc: "Sites built with Sero UI." },
    ],
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {(["Products", "Solutions", "Resources"] as const).map((tab) => {
          const isOpen = activeTab === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(isOpen ? null : tab)}
              className={`inline-flex items-center gap-1.5 border-2 border-ink px-3.5 py-2 text-xs font-bold uppercase shadow-[3px_3px_0_0_#0a0a0a] ${
                isOpen ? "bg-saffron text-ink" : "bg-white text-ink hover:bg-paper"
              } ${motion ? "transition" : ""}`}
            >
              {tab}
              <ChevronDown className={`h-3.5 w-3.5 ${isOpen ? "rotate-180" : ""}`} />
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {activeTab && (
          <fm.div
            key={activeTab}
            initial={{ opacity: 0, y: -8, rotateX: -10 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ type: "spring", stiffness: 380, damping: 24 }}
            className="border-2 border-ink bg-paper p-4 shadow-[4px_4px_0_0_#0a0a0a]"
          >
            <div className="grid gap-3 sm:grid-cols-3">
              {panels[activeTab].map((col, idx) => (
                <fm.div
                  key={col.name}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.04, type: "spring", stiffness: 400, damping: 22 }}
                  whileHover={{ y: -3 }}
                  className={`border-2 border-ink ${col.bg} p-3 shadow-[3px_3px_0_0_#0a0a0a]`}
                >
                  <p className="font-mono text-xs font-black uppercase">{col.name}</p>
                  <p className="mt-1 text-xs font-medium text-ink/80">{col.desc}</p>
                </fm.div>
              ))}
            </div>
            <div className="mt-3 flex items-center justify-between border-t-2 border-ink/15 pt-2.5 text-xs font-bold">
              <span>Featured: Lanka Brutal Design System</span>
              <span className="underline underline-offset-4">Explore all →</span>
            </div>
          </fm.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function MobileMenuPreview({ motion }: { motion: boolean }) {
  const [open, setOpen] = useState(true);
  const [accOpen, setAccOpen] = useState(true);
  return (
    <div className="max-w-xs border-2 border-ink bg-paper p-3 shadow-[4px_4px_0_0_#0a0a0a]">
      <div className="flex items-center justify-between">
        <span className="font-black">Sero UI</span>
        <button
          type="button"
          aria-label="Toggle mobile menu"
          onClick={() => setOpen((o) => !o)}
          className={`grid h-9 w-9 place-items-center border-2 border-ink bg-saffron shadow-[2px_2px_0_0_#0a0a0a] ${motion ? "transition" : ""}`}
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <fm.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-3 space-y-2 overflow-hidden border-t-2 border-ink pt-3"
          >
            <div className="border-2 border-ink bg-white">
              <button
                type="button"
                onClick={() => setAccOpen((a) => !a)}
                className="flex w-full items-center justify-between px-3 py-2 text-xs font-black uppercase"
              >
                Components
                <ChevronDown className={`h-3.5 w-3.5 ${accOpen ? "rotate-180" : ""}`} />
              </button>
              {accOpen && (
                <div className="space-y-1 border-t border-ink/15 bg-paper px-3 py-2 text-xs font-bold">
                  <div>Actions</div>
                  <div>Navigation</div>
                  <div>Localization</div>
                </div>
              )}
            </div>
            <div className="grid grid-cols-2 gap-2 pt-1">
              <button type="button" className="border-2 border-ink bg-emerald-300 py-1.5 text-xs font-black">
                WhatsApp
              </button>
              <button type="button" className="border-2 border-ink bg-sky-300 py-1.5 text-xs font-black">
                Call Us
              </button>
            </div>
          </fm.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function DrawerNavPreview({ motion }: { motion: boolean }) {
  const [open, setOpen] = useState(true);
  const [side, setSide] = useState<"left" | "right" | "bottom">("left");

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="border-2 border-ink bg-saffron px-3 py-1.5 text-xs font-bold shadow-[2px_2px_0_0_#0a0a0a]"
        >
          {open ? "Close Drawer" : "Open Drawer"}
        </button>
        <div className="flex border-2 border-ink bg-white">
          {(["left", "right", "bottom"] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => {
                setSide(s);
                setOpen(true);
              }}
              className={`px-2.5 py-1 font-mono text-[10px] font-bold uppercase ${
                side === s ? "bg-ink text-white" : "text-ink/70"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="relative h-44 overflow-hidden border-2 border-ink bg-paper">
        <AnimatePresence>
          {open && (
            <fm.aside
              key={side}
              initial={
                side === "left"
                  ? { x: -180 }
                  : side === "right"
                    ? { x: 180 }
                    : { y: 120 }
              }
              animate={{ x: 0, y: 0 }}
              exit={
                side === "left"
                  ? { x: -180 }
                  : side === "right"
                    ? { x: 180 }
                    : { y: 120 }
              }
              transition={motion ? { type: "spring", stiffness: 360, damping: 28 } : { duration: 0 }}
              className={`absolute flex flex-col justify-between bg-white p-3 ${
                side === "left"
                  ? "inset-y-0 left-0 w-48 border-r-2 border-ink"
                  : side === "right"
                    ? "inset-y-0 right-0 w-48 border-l-2 border-ink"
                    : "inset-x-0 bottom-0 h-28 border-t-2 border-ink"
              }`}
            >
              <div>
                <p className="font-mono text-[10px] font-black uppercase text-ink/60">
                  {side} Drawer
                </p>
                <div className="mt-1.5 flex flex-wrap gap-1.5 text-xs font-bold">
                  <span className="border border-ink bg-saffron px-2 py-0.5">Dashboard</span>
                  <span className="border border-ink bg-sky-200 px-2 py-0.5">Orders</span>
                  <span className="border border-ink bg-rose-200 px-2 py-0.5">Settings</span>
                </div>
              </div>
              <p className="font-mono text-[10px] font-bold text-ink/50">
                Esc or backdrop closes
              </p>
            </fm.aside>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function SidebarPreview() {
  const [mini, setMini] = useState(false);
  const [active, setActive] = useState("Inbox");

  return (
    <div className="flex items-start gap-4">
      <aside
        className={`border-2 border-ink bg-paper p-2.5 shadow-[4px_4px_0_0_#0a0a0a] transition-all duration-200 ${
          mini ? "w-16" : "w-56"
        }`}
      >
        <button
          type="button"
          onClick={() => setMini((m) => !m)}
          className="mb-3 w-full border-2 border-ink bg-saffron py-1 font-mono text-[10px] font-black uppercase shadow-[2px_2px_0_0_#0a0a0a]"
        >
          {mini ? "→" : "Collapse Mini"}
        </button>

        {!mini && (
          <p className="mb-1 px-2 font-mono text-[10px] font-bold uppercase text-ink/50">
            Workspace
          </p>
        )}
        <div className="space-y-1">
          {[
            { label: "Home", icon: <Home className="h-4 w-4 shrink-0" />, badge: null },
            { label: "Inbox", icon: <Bell className="h-4 w-4 shrink-0" />, badge: "4" },
            { label: "Projects", icon: <Folder className="h-4 w-4 shrink-0" />, badge: "NEW" },
          ].map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => setActive(item.label)}
              className={`flex w-full items-center justify-between px-2 py-1.5 text-xs font-bold ${
                active === item.label
                  ? "border-2 border-ink bg-sky-300 text-ink shadow-[2px_2px_0_0_#0a0a0a]"
                  : "hover:bg-white"
              }`}
            >
              <span className="flex items-center gap-2 truncate">
                {item.icon}
                {!mini && <span>{item.label}</span>}
              </span>
              {!mini && item.badge && (
                <span className="border border-ink bg-lime px-1.5 font-mono text-[9px] font-black">
                  {item.badge}
                </span>
              )}
            </button>
          ))}
        </div>

        <div className="mt-4 flex items-center gap-2 border-t-2 border-ink/15 pt-2.5">
          <span className="grid h-7 w-7 shrink-0 place-items-center border-2 border-ink bg-rose-300 text-xs font-black">
            K
          </span>
          {!mini && (
            <div className="truncate text-[11px] font-bold">
              <p className="truncate">Kasun Perera</p>
              <p className="font-mono text-[9px] text-ink/50">Pro Plan</p>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}

function RouteTabsPreview() {
  const [route, setRoute] = useState("overview");
  const tabs = [
    { id: "overview", label: "Overview", badge: null },
    { id: "billing", label: "Billing", badge: null },
    { id: "reviews", label: "Reviews", badge: "12" },
    { id: "security", label: "Security", badge: "NEW" },
  ];

  return (
    <div className="space-y-3">
      <div className="inline-block border-2 border-ink bg-paper px-3 py-1 font-mono text-xs font-bold text-ink/70">
        /settings/<span className="text-ink">{route}</span>
      </div>
      <div className="flex flex-wrap gap-2 border-b-2 border-ink pb-2.5 text-xs font-bold">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setRoute(t.id)}
            className="relative inline-flex items-center gap-1.5 border-2 border-ink px-3.5 py-1.5 font-bold text-ink"
          >
            {route === t.id && (
              <fm.span
                layoutId="route-tab-bg"
                transition={{ type: "spring", stiffness: 420, damping: 28 }}
                className="absolute inset-0 bg-saffron"
              />
            )}
            <span className="relative z-10">{t.label}</span>
            {t.badge && (
              <span className="relative z-10 border border-ink bg-lime px-1 font-mono text-[9px] font-black">
                {t.badge}
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

function PaginationPreview() {
  const [page, setPage] = useState(2);
  const [perPage, setPerPage] = useState(25);
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <nav
          aria-label="Pagination"
          className="inline-flex divide-x-2 divide-ink border-2 border-ink bg-white shadow-[4px_4px_0_0_#0a0a0a]"
        >
          <fm.button
            type="button"
            whileTap={{ scale: 0.9 }}
            aria-label="Previous"
            disabled={page === 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="px-3 py-2 hover:bg-sky-100 disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" />
          </fm.button>
          {[1, 2, 3, 4, 10].map((n) => (
            <button
              key={n}
              type="button"
              aria-current={page === n ? "page" : undefined}
              onClick={() => setPage(n)}
              className="relative px-3.5 py-2 font-mono text-sm font-bold text-ink"
            >
              {page === n && (
                <fm.span
                  layoutId="pagination-active-bg"
                  transition={{ type: "spring", stiffness: 450, damping: 28 }}
                  className="absolute inset-0 bg-sky-300"
                />
              )}
              <span className="relative z-10">{n}</span>
            </button>
          ))}
          <fm.button
            type="button"
            whileTap={{ scale: 0.9 }}
            aria-label="Next"
            disabled={page === 10}
            onClick={() => setPage((p) => Math.min(10, p + 1))}
            className="px-3 py-2 hover:bg-sky-100 disabled:opacity-40"
          >
            <ChevronRight className="h-4 w-4" />
          </fm.button>
        </nav>

        <div className="flex items-center gap-2 font-mono text-xs font-bold">
          <span className="text-ink/60">Per page:</span>
          {[10, 25, 50].map((n) => (
            <fm.button
              key={n}
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => setPerPage(n)}
              className={`border-2 border-ink px-2 py-1 ${
                perPage === n ? "bg-violet-300" : "bg-white"
              }`}
            >
              {n}
            </fm.button>
          ))}
        </div>
      </div>
      <p className="font-mono text-xs font-bold text-ink/60">
        Showing {(page - 1) * perPage + 1}–{page * perPage} of 240 results (Page {page} of 10)
      </p>
    </div>
  );
}

function StepperPreview() {
  const [step, setStep] = useState(2);
  const steps = [
    { label: "Account", desc: "Email & password" },
    { label: "Shipping", desc: "Colombo address" },
    { label: "Payment", desc: "Card or LKR bank" },
    { label: "Confirm", desc: "Review order" },
  ];
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2.5">
        {steps.map((s, idx) => {
          const num = idx + 1;
          const done = num < step;
          const current = num === step;
          return (
            <fm.button
              key={s.label}
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 420, damping: 22 }}
              onClick={() => setStep(num)}
              className={`relative inline-flex items-center gap-2 border-2 border-ink px-3 py-2 text-left text-xs font-bold ${
                current
                  ? "bg-violet-300 text-ink shadow-[3px_3px_0_0_#0a0a0a]"
                  : done
                    ? "bg-emerald-300 text-ink"
                    : "bg-white text-ink/60"
              }`}
            >
              <span className="grid h-5 w-5 place-items-center border border-ink bg-white font-mono text-[10px]">
                {done ? <Check className="h-3 w-3" /> : num}
              </span>
              <span>
                <span className="block">{s.label}</span>
                <span className="font-mono text-[10px] font-normal text-ink/70">{s.desc}</span>
              </span>
            </fm.button>
          );
        })}
      </div>
      <div className="flex items-center gap-2">
        <fm.button
          type="button"
          whileTap={{ scale: 0.94 }}
          disabled={step === 1}
          onClick={() => setStep((s) => Math.max(1, s - 1))}
          className="border-2 border-ink bg-white px-3 py-1 text-xs font-bold disabled:opacity-40"
        >
          ← Back
        </fm.button>
        <fm.button
          type="button"
          whileTap={{ scale: 0.94 }}
          disabled={step === steps.length}
          onClick={() => setStep((s) => Math.min(steps.length, s + 1))}
          className="border-2 border-ink bg-sky-300 px-3 py-1 text-xs font-bold shadow-[2px_2px_0_0_#0a0a0a] disabled:opacity-40"
        >
          {step === steps.length ? "Finish" : "Next →"}
        </fm.button>
      </div>
    </div>
  );
}

function ProgressNavPreview() {
  const [step, setStep] = useState(2);
  const pct = (step / 4) * 100;
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between font-mono text-xs font-bold">
        <span>Step {step} of 4 ({pct}%)</span>
        <div className="flex gap-1.5">
          {[1, 2, 3, 4].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setStep(n)}
              className={`border-2 border-ink px-2 py-0.5 text-[10px] font-black ${
                step === n ? "bg-fuchsia-300" : "bg-white"
              }`}
            >
              {n}
            </button>
          ))}
        </div>
      </div>
      <div className="h-4 w-full overflow-hidden border-2 border-ink bg-paper shadow-[3px_3px_0_0_#0a0a0a]">
        <fm.div
          animate={{ width: `${pct}%` }}
          transition={{ type: "spring", stiffness: 260, damping: 24 }}
          className="h-full bg-gradient-to-r from-fuchsia-400 via-sky-400 to-emerald-400"
        />
      </div>
    </div>
  );
}

function TocPreview() {
  const [active, setActive] = useState("Preview");
  const items = ["Preview", "Usage", "Props", "Accessibility"];
  return (
    <div className="w-52 space-y-1 border-l-2 border-ink/20 pl-3 text-xs font-bold">
      {items.map((item) => (
        <button
          key={item}
          type="button"
          onClick={() => setActive(item)}
          className="relative flex w-full items-center py-1 pl-2 text-left"
        >
          {active === item && (
            <fm.span
              layoutId="toc-active-bar"
              transition={{ type: "spring", stiffness: 450, damping: 28 }}
              className="absolute -left-[14px] top-0 bottom-0 w-1 bg-fuchsia-500"
            />
          )}
          <span className={active === item ? "font-black text-ink" : "text-ink/50 hover:text-ink"}>
            {item}
          </span>
        </button>
      ))}
    </div>
  );
}

function CommandPalettePreview() {
  const [q, setQ] = useState("");
  const items = ["Introduction", "Buttons", "Navbar", "Dropdown Menu"].filter((i) =>
    i.toLowerCase().includes(q.toLowerCase()),
  );
  return (
    <div className="max-w-md border-2 border-ink bg-white shadow-[4px_4px_0_0_#0a0a0a]">
      <div className="flex items-center gap-2 border-b-2 border-ink bg-paper px-3 py-2">
        <Command className="h-4 w-4 text-fuchsia-600" />
        <input
          type="text"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Type a command or search..."
          className="w-full bg-transparent text-xs font-bold outline-none"
        />
        <span className="border border-ink bg-sky-200 px-1.5 py-0.5 font-mono text-[10px] font-black">
          Ctrl+K
        </span>
      </div>
      <div className="divide-y divide-ink/10 p-1">
        <AnimatePresence>
          {items.map((item) => (
            <fm.div
              key={item}
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 6 }}
              whileHover={{ x: 6, backgroundColor: "#bae6fd" }}
              className="cursor-pointer px-3 py-2 text-xs font-bold"
            >
              {item}
            </fm.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

function SearchBarPreview() {
  const [q, setQ] = useState("");
  const [focused, setFocused] = useState(false);
  return (
    <div className="max-w-sm space-y-2">
      <fm.div
        animate={{ scale: focused ? 1.02 : 1 }}
        transition={{ type: "spring", stiffness: 400, damping: 24 }}
        className="flex items-center gap-2 border-2 border-ink bg-white px-3 py-2 shadow-[4px_4px_0_0_#0a0a0a]"
      >
        <Search className="h-4 w-4 text-sky-600" />
        <input
          type="text"
          value={q}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search components..."
          className="w-full text-xs font-bold outline-none"
        />
        <span className="border border-ink bg-lime px-1.5 font-mono text-[10px] font-black">/</span>
      </fm.div>
      <AnimatePresence>
        {focused && (
          <fm.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="border-2 border-ink bg-paper p-2 text-xs font-bold shadow-[3px_3px_0_0_#0a0a0a]"
          >
            Recent: Buttons · Navbar · Sinhala Typography
          </fm.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function BottomNavPreview() {
  const [active, setActive] = useState("Home");
  const tabs = [
    { id: "Home", ic: <Home className="h-4 w-4" />, bg: "bg-sky-300" },
    { id: "Explore", ic: <LayoutGrid className="h-4 w-4" />, bg: "bg-emerald-300" },
    { id: "Alerts", ic: <Bell className="h-4 w-4" />, bg: "bg-rose-300" },
    { id: "Account", ic: <User className="h-4 w-4" />, bg: "bg-violet-300" },
  ];
  return (
    <div className="flex max-w-xs justify-around border-2 border-ink bg-paper p-2 shadow-[4px_4px_0_0_#0a0a0a]">
      {tabs.map((t) => (
        <button
          key={t.id}
          type="button"
          aria-label={t.id}
          onClick={() => setActive(t.id)}
          className="relative grid h-11 w-11 place-items-center text-ink"
        >
          {active === t.id && (
            <fm.span
              layoutId="bottom-nav-pill"
              transition={{ type: "spring", stiffness: 450, damping: 26 }}
              className={`absolute inset-0 border-2 border-ink ${t.bg} shadow-[2px_2px_0_0_#0a0a0a]`}
            />
          )}
          <span className="relative z-10">{t.ic}</span>
        </button>
      ))}
    </div>
  );
}

function LangSwitcherPreview() {
  const [lang, setLang] = useState<"සිං" | "த" | "EN">("EN");
  const langs = [
    { id: "සිං" as const, bg: "bg-emerald-300" },
    { id: "த" as const, bg: "bg-rose-300" },
    { id: "EN" as const, bg: "bg-sky-300" },
  ];
  return (
    <div
      role="radiogroup"
      aria-label="Language"
      className="inline-flex divide-x-2 divide-ink border-2 border-ink bg-white shadow-[4px_4px_0_0_#0a0a0a]"
    >
      {langs.map((l) => (
        <button
          key={l.id}
          type="button"
          role="radio"
          aria-checked={lang === l.id}
          onClick={() => setLang(l.id)}
          className="relative px-4 py-2 text-sm font-bold text-ink"
        >
          {lang === l.id && (
            <fm.span
              layoutId="lang-switch-pill"
              transition={{ type: "spring", stiffness: 450, damping: 28 }}
              className={`absolute inset-0 ${l.bg}`}
            />
          )}
          <span className="relative z-10">{l.id}</span>
        </button>
      ))}
    </div>
  );
}

function ThemeSwitcherPreview() {
  const [mode, setMode] = useState<"Light" | "Dark" | "System">("Light");
  return (
    <div
      role="radiogroup"
      aria-label="Theme"
      className="inline-flex divide-x-2 divide-ink border-2 border-ink bg-white shadow-[4px_4px_0_0_#0a0a0a]"
    >
      {[
        { id: "Light" as const, icon: <Sun className="h-4 w-4" />, bg: "bg-amber-300" },
        { id: "Dark" as const, icon: <Moon className="h-4 w-4" />, bg: "bg-violet-400" },
        { id: "System" as const, icon: <Settings className="h-4 w-4" />, bg: "bg-sky-300" },
      ].map((m) => (
        <button
          key={m.id}
          type="button"
          role="radio"
          aria-checked={mode === m.id}
          onClick={() => setMode(m.id)}
          className="relative inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-ink"
        >
          {mode === m.id && (
            <fm.span
              layoutId="theme-switch-pill"
              transition={{ type: "spring", stiffness: 450, damping: 28 }}
              className={`absolute inset-0 ${m.bg}`}
            />
          )}
          <span className="relative z-10 inline-flex items-center gap-1.5">
            {m.icon}
            {m.id}
          </span>
        </button>
      ))}
    </div>
  );
}

function UserMenuPreview() {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative inline-block">
      <fm.button
        type="button"
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen((o) => !o)}
        className="inline-flex items-center gap-2 border-2 border-ink bg-sky-300 px-3.5 py-2 text-xs font-bold shadow-[3px_3px_0_0_#0a0a0a]"
      >
        <span className="grid h-5 w-5 place-items-center border border-ink bg-white text-[10px] font-black">
          K
        </span>
        Kasun ▾
      </fm.button>
      <AnimatePresence>
        {open && (
          <fm.div
            initial={{ opacity: 0, y: -6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 420, damping: 24 }}
            className="absolute left-0 z-20 mt-2 w-40 border-2 border-ink bg-white py-1 text-xs font-bold shadow-[4px_4px_0_0_#0a0a0a]"
          >
            {["Profile", "Billing", "Settings", "Logout"].map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setOpen(false)}
                className={`block w-full px-3 py-1.5 text-left hover:bg-sky-100 ${
                  item === "Logout" ? "text-red-600" : ""
                }`}
              >
                {item}
              </button>
            ))}
          </fm.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function NavLinkPreview() {
  const [active, setActive] = useState("Overview");
  const links = [
    { id: "Overview", bg: "bg-rose-300" },
    { id: "Docs", bg: "bg-sky-300" },
    { id: "API", bg: "bg-emerald-300" },
    { id: "Blog", bg: "bg-violet-300" },
  ];
  return (
    <div className="flex flex-wrap gap-2 text-xs font-bold">
      {links.map((item) => (
        <button
          key={item.id}
          type="button"
          onClick={() => setActive(item.id)}
          className="relative px-3.5 py-1.5 text-ink"
        >
          {active === item.id && (
            <fm.span
              layoutId="nav-link-pill"
              transition={{ type: "spring", stiffness: 450, damping: 28 }}
              className={`absolute inset-0 border-2 border-ink ${item.bg} shadow-[2px_2px_0_0_#0a0a0a]`}
            />
          )}
          <span className="relative z-10">{item.id}</span>
        </button>
      ))}
    </div>
  );
}

function AnnouncementPreview() {
  const [visible, setVisible] = useState(true);
  const [copied, setCopied] = useState(false);
  return (
    <AnimatePresence mode="wait">
      {!visible ? (
        <fm.button
          key="restore"
          type="button"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setVisible(true)}
          className="border-2 border-ink bg-sky-200 px-3 py-1.5 font-mono text-xs font-bold shadow-[2px_2px_0_0_#0a0a0a]"
        >
          Show Announcement
        </fm.button>
      ) : (
        <fm.div
          key="bar"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ type: "spring", stiffness: 380, damping: 24 }}
          className="flex flex-wrap items-center justify-between gap-3 border-2 border-ink bg-gradient-to-r from-fuchsia-300 via-sky-200 to-emerald-200 px-4 py-2.5 text-xs font-bold shadow-[4px_4px_0_0_#0a0a0a]"
        >
          <span className="flex items-center gap-2">
            <span className="border border-ink bg-lime px-1.5 py-0.5 font-mono text-[10px] font-black">
              NEW
            </span>
            Sero UI v0.1.0 is out — Use code{" "}
            <fm.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => {
                setCopied(true);
                setTimeout(() => setCopied(false), 1400);
              }}
              className="border border-ink bg-white px-1.5 py-0.5 font-mono text-[11px] font-black hover:bg-emerald-200"
            >
              {copied ? "COPIED ✓" : "SERO20"}
            </fm.button>
          </span>
          <fm.button
            type="button"
            whileTap={{ scale: 0.9 }}
            aria-label="Dismiss"
            onClick={() => setVisible(false)}
            className="border border-ink bg-white px-1.5 py-0.5 font-black"
          >
            ✕
          </fm.button>
        </fm.div>
      )}
    </AnimatePresence>
  );
}

const simpleConfig = (
  title: string,
  description: string,
  compName: string,
  preview: (motion: boolean) => ReactNode,
): NavDocConfig => ({
  title,
  description,
  fileName: `${compName}Demo.tsx`,
  mdName: `${compName.toLowerCase()}.md`,
  tsxCode: (motion) =>
    `import { ${compName} } from "@sero-ui/react";\n\nexport function ${compName}Demo() {\n  return <${compName}${motion ? "" : " motion={false}"} />;\n}`,
  mdCode: (motion) =>
    `# ${compName} — Sero UI Skill\n\n## Defaults\n- Motion: \`${motion ? "on" : "off"}\`\n- Aesthetic: Lanka Brutal (2px ink border + hard shadow)`,
  propsList: [
    { name: "motion", type: "boolean", defaultVal: "true", description: "Enables hover and transition animations." },
    { name: "className", type: "string", defaultVal: "—", description: "Optional Tailwind classes." },
  ],
  renderPreview: preview,
});

export const navCatalog: Record<string, NavDocConfig> = {
  "mega-menu": simpleConfig("Mega Menu", "Multi-column dropdown navigation with featured cards and descriptions.", "MegaMenu", (m) => <MegaMenuPreview motion={m} />),
  "mobile-menu": simpleConfig("Mobile Menu", "Hamburger-to-X mobile navigation drawer.", "MobileMenu", (m) => <MobileMenuPreview motion={m} />),
  "drawer-navigation": simpleConfig("Drawer Navigation", "Slide-in left or right navigation panel.", "DrawerNav", (m) => <DrawerNavPreview motion={m} />),
  sidebar: simpleConfig("Sidebar", "Collapsible grouped sidebar with mini icon mode.", "Sidebar", () => <SidebarPreview />),
  "route-tabs": simpleConfig("Route Tabs", "URL-synced navigation tabs for sub-pages.", "RouteTabs", () => <RouteTabsPreview />),
  pagination: simpleConfig("Pagination", "Numbered page navigation with previous and next controls.", "Pagination", () => <PaginationPreview />),
  stepper: simpleConfig("Stepper / Wizard", "Multi-step progress indicator for forms and checkout.", "Stepper", () => <StepperPreview />),
  "progress-nav": simpleConfig("Progress Nav", "Visual scroll or step progress bar.", "ProgressNav", () => <ProgressNavPreview />),
  "table-of-contents": simpleConfig("Table of Contents", "Sticky scroll-spy outline for documentation pages.", "TableOfContents", () => <TocPreview />),
  "command-palette": simpleConfig("Command Palette", "Ctrl+K keyboard-first search and action palette.", "CommandPalette", () => <CommandPalettePreview />),
  "search-bar": simpleConfig("Search Bar", "Search input with instant suggestions.", "SearchBar", () => <SearchBarPreview />),
  "bottom-navigation": simpleConfig("Bottom Navigation", "Mobile tab bar with icons and badges.", "BottomNav", () => <BottomNavPreview />),
  dock: simpleConfig("Dock", "Icon bar with spring hover magnification.", "Dock", () => (
    <div className="inline-flex gap-2.5 border-2 border-ink bg-paper p-2.5 shadow-[4px_4px_0_0_#0a0a0a]">
      {[
        { ic: <Home className="h-4 w-4" />, bg: "bg-sky-300" },
        { ic: <Search className="h-4 w-4" />, bg: "bg-saffron" },
        { ic: <Compass className="h-4 w-4" />, bg: "bg-emerald-300" },
        { ic: <Settings className="h-4 w-4" />, bg: "bg-violet-300" },
      ].map((item, i) => (
        <fm.button
          key={i}
          type="button"
          whileHover={{ scale: 1.28, y: -8 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 450, damping: 18 }}
          className={`grid h-11 w-11 place-items-center border-2 border-ink ${item.bg} shadow-[2px_2px_0_0_#0a0a0a]`}
        >
          {item.ic}
        </fm.button>
      ))}
    </div>
  )),
  footer: simpleConfig("Footer", "Multi-column site footer with links and copyright.", "Footer", () => (
    <footer className="flex flex-wrap items-center justify-between gap-4 border-2 border-ink bg-gradient-to-r from-sky-100 via-paper to-violet-100 p-4 text-xs font-bold shadow-[4px_4px_0_0_#0a0a0a]">
      <span className="font-black">© 2026 Sero UI</span>
      <div className="flex gap-2">
        {["Docs", "GitHub", "MIT"].map((l) => (
          <fm.span
            key={l}
            whileHover={{ y: -2 }}
            className="cursor-pointer border-2 border-ink bg-white px-2.5 py-1 shadow-[2px_2px_0_0_#0a0a0a]"
          >
            {l}
          </fm.span>
        ))}
      </div>
    </footer>
  )),
  "skip-link": simpleConfig("Skip Link", "First focusable link to jump straight to main content.", "SkipLink", () => (
    <fm.a
      href="#usage"
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.95 }}
      className="inline-block border-2 border-ink bg-cyan-300 px-4 py-2 font-mono text-xs font-black shadow-[3px_3px_0_0_#0a0a0a]"
    >
      Skip to content →
    </fm.a>
  )),
  "back-next-links": simpleConfig("Back / Next Links", "Previous and next page cards for documentation.", "BackNextLinks", () => (
    <div className="grid gap-3 sm:grid-cols-2">
      <fm.div
        whileHover={{ x: -4 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: "spring", stiffness: 420, damping: 22 }}
        className="flex cursor-pointer items-center gap-2 border-2 border-ink bg-sky-300 p-3.5 text-xs font-black shadow-[3px_3px_0_0_#0a0a0a]"
      >
        <ArrowLeft className="h-4 w-4" /> Previous: Navbar
      </fm.div>
      <fm.div
        whileHover={{ x: 4 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: "spring", stiffness: 420, damping: 22 }}
        className="flex cursor-pointer items-center justify-end gap-2 border-2 border-ink bg-violet-300 p-3.5 text-xs font-black shadow-[3px_3px_0_0_#0a0a0a]"
      >
        Next: Tabs <ArrowRight className="h-4 w-4" />
      </fm.div>
    </div>
  )),
  "nav-link": simpleConfig("Nav Link", "Navigation link with active state and badge.", "NavLink", () => <NavLinkPreview />),
  "language-switcher": simpleConfig("Language Switcher", "Tri-lingual switcher for Sinhala, Tamil, and English.", "LanguageSwitcher", () => <LangSwitcherPreview />),
  "theme-switcher": simpleConfig("Theme Switcher", "3-way Light, Dark, and System theme switcher.", "ThemeSwitcher", () => <ThemeSwitcherPreview />),
  "user-menu": simpleConfig("User Menu", "Avatar trigger with profile, billing, and logout actions.", "UserMenu", () => <UserMenuPreview />),
  "announcement-bar": simpleConfig("Announcement Bar", "Dismissible top banner for releases and notices.", "AnnouncementBar", () => <AnnouncementPreview />),
};

export function NavDocPageClient({ slug }: { slug: string }) {
  const config = navCatalog[slug];
  if (!config) return null;
  return <NavDocTemplate {...config} />;
}
