"use client";

import { useState } from "react";
import { Menu, Search, X } from "lucide-react";

export function NavbarShowcase({
  motion,
  onMotionChange,
}: {
  motion: boolean;
  onMotionChange: (m: boolean) => void;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("Docs");
  const [lang, setLang] = useState<"EN" | "සිං" | "த">("EN");

  const nextLang = () =>
    setLang((l) => (l === "EN" ? "සිං" : l === "සිං" ? "த" : "EN"));
  const langCode = lang === "සිං" ? "si" : lang === "த" ? "ta" : "en";

  const motionCls = motion ? "transition duration-150" : "transition-none";

  return (
    <div className="border-2 border-ink bg-white shadow-[4px_4px_0_0_#0a0a0a]">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-ink/15 bg-paper px-4 py-3">
        <span className="font-mono text-xs font-bold uppercase tracking-widest text-ink/70">
          Interactive Preview
        </span>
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

      <div className="p-6">
        <header className="border-2 border-ink bg-paper shadow-[4px_4px_0_0_#0a0a0a]">
          <div className="flex items-center justify-between px-4 py-3">
            <div className="flex items-center gap-2">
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
                lang={langCode}
                aria-label="Switch language"
                onClick={nextLang}
                className="hidden border-2 border-ink bg-white px-2.5 py-1 text-xs font-bold hover:bg-saffron sm:inline-block"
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
    </div>
  );
}
