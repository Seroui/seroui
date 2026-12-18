"use client";

import { PreviewThemeSwitcher } from "./preview-theme";
import { useState } from "react";
import { motion as m } from "motion/react";
import { Command, Menu, Search, ShoppingCart, User, X } from "lucide-react";

export function NavbarShowcase({
  motion,
}: {
  motion: boolean;
  onMotionChange: (m: boolean) => void;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("Docs");
  const [pillActive, setPillActive] = useState("Home");
  const [lang, setLang] = useState<"සිං" | "EN">("EN");

  const motionCls = motion ? "transition duration-150" : "transition-none";

  return (
    <div className="border-2 border-ink bg-white shadow-[4px_4px_0_0_#0a0a0a]">
      <div className="sero-preview-chrome flex flex-wrap items-center justify-between gap-4 border-b-2 border-ink/15 bg-paper px-4 py-3">
        <span className="font-mono text-xs font-bold uppercase tracking-widest text-ink/70">
          Interactive Preview
        </span>
        <PreviewThemeSwitcher />
      </div>

      <div className="space-y-8 p-6">
        {/* 1. Primary / Marketing Navbar */}
        <div>
          <p className="mb-2.5 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
            1. Primary / Marketing Navbar (Search + Lang + CTA)
          </p>
          <header className="border-2 border-ink bg-paper shadow-[4px_4px_0_0_#0a0a0a]">
            <div className="flex items-center justify-between px-4 py-3">
              <div className="flex items-center gap-1.5">
                <span className="text-lg font-black tracking-tight text-ink">
                  Sero
                </span>
                <span className="border-2 border-ink bg-saffron px-1.5 py-0.5 text-xs font-black shadow-[2px_2px_0_0_#0a0a0a]">
                  UI
                </span>
              </div>

              <nav aria-label="Primary" className="hidden items-center gap-2 sm:flex">
                {["Docs", "Components", "Pricing"].map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setActiveLink(item)}
                    className={`px-3 py-1 text-xs font-bold uppercase tracking-wider ${motionCls} ${
                      activeLink === item
                        ? "border-2 border-ink bg-saffron text-ink shadow-[2px_2px_0_0_#0a0a0a]"
                        : "text-ink/75 hover:text-ink"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </nav>

              <div className="flex items-center gap-2">
                <div className="hidden items-center gap-1.5 border-2 border-ink bg-white px-2.5 py-1 md:flex">
                  <Search className="h-3.5 w-3.5 text-ink/60" />
                  <input
                    type="text"
                    placeholder="Search..."
                    aria-label="Search docs"
                    className="w-24 text-xs font-bold outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setLang((l) => (l === "EN" ? "සිං" : "EN"))}
                  className="hidden border-2 border-ink bg-white px-2 py-1 font-mono text-xs font-bold hover:bg-saffron sm:inline-block"
                >
                  {lang}
                </button>
                <button
                  type="button"
                  className={`hidden border-2 border-ink bg-sky-400 px-3 py-1.5 text-xs font-bold text-ink shadow-[2px_2px_0_0_#0a0a0a] sm:inline-block ${motionCls}`}
                >
                  Get Started
                </button>
                <button
                  type="button"
                  aria-label={mobileOpen ? "Close menu" : "Open menu"}
                  aria-expanded={mobileOpen}
                  onClick={() => setMobileOpen((o) => !o)}
                  className="grid h-9 w-9 place-items-center border-2 border-ink bg-white sm:hidden"
                >
                  {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {mobileOpen && (
              <div className="border-t-2 border-ink bg-white p-3 sm:hidden">
                <div className="flex flex-col gap-1.5">
                  {["Docs", "Components", "Pricing"].map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => {
                        setActiveLink(item);
                        setMobileOpen(false);
                      }}
                      className={`px-3 py-2 text-left text-xs font-bold uppercase ${
                        activeLink === item ? "bg-saffron text-ink" : "hover:bg-paper"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </header>
        </div>

        {/* 2. Floating / Pill Navbar (Spring layoutId) */}
        <div>
          <p className="mb-2.5 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
            2. Floating / Pill Navbar (Spring Sliding Active Pill)
          </p>
          <div className="flex justify-center">
            <nav
              aria-label="Floating pill navigation"
              className="inline-flex items-center gap-1 rounded-full border-2 border-ink bg-paper p-1.5 shadow-[4px_4px_0_0_#0a0a0a]"
            >
              {["Home", "Work", "About", "Contact"].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setPillActive(item)}
                  className={`relative rounded-full px-4 py-1.5 text-xs font-bold ${
                    pillActive === item
                      ? "text-[var(--pv-accent-fg)]"
                      : "text-ink"
                  }`}
                >
                  {pillActive === item && (
                    <m.span
                      layoutId="floating-nav-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 28 }}
                      className="absolute inset-0 rounded-full border-2 border-ink bg-saffron"
                    />
                  )}
                  <span className="relative z-10">{item}</span>
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* 3. Double / Two-Tier Ecommerce Navbar */}
        <div>
          <p className="mb-2.5 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
            3. Double / Two-Tier Ecommerce Navbar (Utility + Main)
          </p>
          <div className="border-2 border-ink bg-white shadow-[4px_4px_0_0_#0a0a0a]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-ink bg-ink px-4 py-1.5 text-[11px] font-bold text-paper">
              <span>Free islandwide delivery over LKR 5,000</span>
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1">
                  <User className="h-3 w-3" /> Login
                </span>
                <span className="inline-flex items-center gap-1 text-saffron">
                  <ShoppingCart className="h-3 w-3" /> Cart (2)
                </span>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 bg-paper px-4 py-2.5 text-xs font-bold">
              <span className="font-black uppercase tracking-tight">LankaShop</span>
              <div className="flex gap-4">
                <span>New Arrivals</span>
                <span>Tea &amp; Spices</span>
                <span>Crafts</span>
              </div>
            </div>
          </div>
        </div>

        {/* 4. Split / Centered Logo + Command-Bar Docs Navbar */}
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <p className="mb-2.5 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
              4. Split / Centered Logo Navbar
            </p>
            <div className="flex items-center justify-between border-2 border-ink bg-rose-100 px-4 py-3 text-xs font-bold shadow-[3px_3px_0_0_#0a0a0a]">
              <div className="flex gap-3">
                <span>Menu</span>
                <span>Story</span>
              </div>
              <span className="border-2 border-ink bg-white px-2.5 py-0.5 font-black uppercase">
                CEYLON
              </span>
              <div className="flex gap-3">
                <span>Visit</span>
                <span>Book</span>
              </div>
            </div>
          </div>

          <div>
            <p className="mb-2.5 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
              5. Command-Bar / Docs Navbar
            </p>
            <div className="flex items-center justify-between border-2 border-ink bg-sky-100 px-4 py-2.5 text-xs font-bold shadow-[3px_3px_0_0_#0a0a0a]">
              <span className="font-black">Docs</span>
              <button
                type="button"
                className="inline-flex items-center gap-2 border-2 border-ink bg-white px-3 py-1 font-mono text-[11px] font-bold"
              >
                <Command className="h-3 w-3" />
                Search docs...
                <span className="border border-ink bg-paper px-1 text-[10px]">Ctrl+K</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
