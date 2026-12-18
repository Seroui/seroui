"use client";

import Link from "next/link";
import { useState } from "react";
import { MotionConfig } from "motion/react";
import { ArrowRight, Check, Copy } from "lucide-react";
import {
  LangSwitcher,
  SeroLocaleProvider,
  SeroThemeProvider,
  type SeroTheme,
} from "@/components/sero/l10n";
import type { SeroLocale } from "@/lib/sero/l10n";
import { LandingShowcase } from "./landing-showcase";

const THEME_OPTIONS: { key: SeroTheme; label: string }[] = [
  { key: "bold", label: "Bold" },
  { key: "clean", label: "Clean" },
  { key: "bold-dark", label: "Bold Dark" },
  { key: "clean-dark", label: "Clean Dark" },
];

const CATEGORIES = [
  {
    name: "Actions",
    count: 9,
    desc: "Buttons, icon buttons, groups, dropdown menus, toggles, copy button, and FAB.",
    href: "/docs/components/actions/buttons",
  },
  {
    name: "Navigation",
    count: 24,
    desc: "Navbar, mega menu, tabs, breadcrumbs, command palette, dock, and sidebar.",
    href: "/docs/components/navigation/navbar",
  },
  {
    name: "Cards & Layout",
    count: 30,
    desc: "Cards, bento grids, pricing tables, carousels, accordions, and page layouts.",
    href: "/docs/components/cards-layout/card",
  },
  {
    name: "Forms & Date",
    count: 10,
    desc: "Form fields, textarea, calendar, date picker, and event calendar.",
    href: "/docs/components/forms/form",
  },
  {
    name: "Feedback & Data",
    count: 32,
    desc: "Toast, dialogs, drawers, charts, stat cards, timelines, and skeletons.",
    href: "/docs/components/feedback/toast",
  },
  {
    name: "Sri Lankan Localization",
    count: 6,
    desc: "Sinhala and Tamil fonts, Singlish/Tanglish input, NIC, +94 phone, districts, and LKR.",
    href: "/docs/localization/typography",
  },
];

export function LandingPage() {
  const [theme, setTheme] = useState<SeroTheme>("bold");
  const [locale, setLocale] = useState<SeroLocale>("en");
  const [copiedCmd, setCopiedCmd] = useState(false);

  const isBold = theme === "bold" || theme === "bold-dark";

  const handleCopyInit = async () => {
    await navigator.clipboard.writeText("npx sero-ui init");
    setCopiedCmd(true);
    setTimeout(() => setCopiedCmd(false), 1600);
  };

  const cardStyle = {
    borderWidth: "var(--sero-border-width)",
    borderColor: "var(--sero-border-color)",
    borderRadius: "var(--sero-radius-card)",
    backgroundColor: "var(--sero-bg-surface)",
    boxShadow: "var(--sero-shadow-card)",
  };

  return (
    <MotionConfig reducedMotion="user">
      <SeroThemeProvider theme={theme}>
        <SeroLocaleProvider locale={locale} onLocaleChange={setLocale}>
          <div
            data-theme={theme}
            style={{
              backgroundColor: "var(--sero-bg-canvas)",
              color: "var(--sero-fg-primary)",
            }}
            className="min-h-screen transition-colors duration-300"
          >
            {/* Top Navbar */}
            <header
              style={{
                borderBottomWidth: "1px",
                borderColor: "var(--sero-hairline-color)",
                backgroundColor: "var(--sero-bg-canvas)",
              }}
              className="sticky top-0 z-40 border-b backdrop-blur-md"
            >
              <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-3.5 lg:px-8">
                <div className="flex items-center gap-7">
                  <Link href="/" className="inline-flex items-center gap-1.5">
                    <span className="text-xl font-black tracking-tight">
                      Sero
                    </span>
                    <span
                      style={{
                        borderWidth: "var(--sero-border-width)",
                        borderColor: "var(--sero-border-color)",
                        borderRadius: "var(--sero-radius-control)",
                        backgroundColor: "var(--sero-accent)",
                        color: "var(--sero-accent-fg)",
                        boxShadow: "var(--sero-shadow-accent)",
                      }}
                      className="grid h-7 place-items-center border px-1.5 text-sm font-black tracking-tight"
                    >
                      UI
                    </span>
                  </Link>

                  <nav
                    aria-label="Main navigation"
                    className="hidden items-center gap-1 md:flex"
                  >
                    {[
                      { label: "Docs", href: "/docs/introduction" },
                      {
                        label: "Components",
                        href: "/docs/components/actions/buttons",
                      },
                      {
                        label: "Localization",
                        href: "/docs/localization/typography",
                      },
                      { label: "Blocks", href: "/docs/localization/blocks" },
                    ].map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        style={{ color: "var(--sero-fg-primary)" }}
                        className="px-3 py-1.5 text-sm font-medium opacity-75 transition hover:opacity-100"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </nav>
                </div>

                <div className="flex items-center gap-2.5">
                  <div
                    role="group"
                    aria-label="Site theme"
                    style={{
                      borderWidth: "1px",
                      borderColor: "var(--sero-hairline-color)",
                      borderRadius: "var(--sero-radius-control)",
                      backgroundColor: "var(--sero-bg-subtle)",
                    }}
                    className="hidden border p-0.5 sm:inline-flex"
                  >
                    {THEME_OPTIONS.map((opt) => {
                      const active = theme === opt.key;
                      return (
                        <button
                          key={opt.key}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setTheme(opt.key)}
                          style={
                            active
                              ? {
                                  backgroundColor: "var(--sero-accent)",
                                  color: "var(--sero-accent-fg)",
                                  borderRadius:
                                    "max(0px, calc(var(--sero-radius-control) - 2px))",
                                }
                              : { color: "var(--sero-fg-primary)" }
                          }
                          className="px-2.5 py-1 text-xs font-semibold transition"
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>

                  <Link
                    href="/docs/introduction"
                    style={{
                      borderWidth: "var(--sero-border-width)",
                      borderColor: "var(--sero-border-color)",
                      borderRadius: "var(--sero-radius-control)",
                      backgroundColor: "var(--sero-accent)",
                      color: "var(--sero-accent-fg)",
                      boxShadow: "var(--sero-shadow-accent)",
                    }}
                    className="inline-flex min-h-9 items-center gap-1.5 border px-3.5 py-1.5 text-xs font-bold transition hover:brightness-95"
                  >
                    Get started
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </header>

            {/* Hero */}
            <section className="relative overflow-hidden px-5 pb-12 pt-16 lg:px-8 lg:pb-16 lg:pt-24">
              <div
                aria-hidden
                className={`pointer-events-none absolute inset-0 ${
                  isBold ? "sero-grid opacity-35" : "opacity-0"
                }`}
              />
              <div className="relative mx-auto max-w-7xl">
                <div className="max-w-3xl">
                  <h1 className="text-4xl font-black leading-[1.06] tracking-tight sm:text-6xl">
                    React components built for Sri Lanka.
                  </h1>

                  <p
                    style={{ color: "var(--sero-fg-muted)" }}
                    className="mt-5 max-w-xl text-base leading-relaxed sm:text-lg"
                  >
                    Sinhala and Tamil typography, local form inputs, and two
                    themes in one library. Works with React 19, Tailwind v4, and
                    coding agents.
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <Link
                      href="/docs/introduction"
                      style={{
                        borderWidth: "var(--sero-border-width)",
                        borderColor: "var(--sero-border-color)",
                        borderRadius: "var(--sero-radius-control)",
                        backgroundColor: "var(--sero-accent)",
                        color: "var(--sero-accent-fg)",
                        boxShadow: "var(--sero-shadow-accent)",
                      }}
                      className="inline-flex min-h-11 items-center gap-2 border px-5 py-2.5 text-sm font-bold transition hover:brightness-95 active:translate-x-[2px] active:translate-y-[2px]"
                    >
                      Get started
                      <ArrowRight className="h-4 w-4" />
                    </Link>

                    <Link
                      href="/docs/components/actions/buttons"
                      style={{
                        borderWidth: "var(--sero-border-width)",
                        borderColor: "var(--sero-border-color)",
                        borderRadius: "var(--sero-radius-control)",
                        backgroundColor: "var(--sero-bg-surface)",
                        color: "var(--sero-fg-primary)",
                        boxShadow: "var(--sero-shadow-control)",
                      }}
                      className="inline-flex min-h-11 items-center gap-2 border px-5 py-2.5 text-sm font-semibold transition hover:brightness-95"
                    >
                      Browse components
                    </Link>

                    <button
                      type="button"
                      onClick={handleCopyInit}
                      aria-label="Copy npx sero-ui init"
                      style={{ color: "var(--sero-fg-muted)" }}
                      className="inline-flex min-h-11 items-center gap-2 px-3 py-2 font-mono text-xs font-semibold transition hover:opacity-100"
                    >
                      <span>$ npx sero-ui init</span>
                      {copiedCmd ? (
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="h-3.5 w-3.5 opacity-60" />
                      )}
                    </button>
                  </div>

                  {/* Mobile Theme Bar */}
                  <div className="mt-6 flex flex-wrap items-center gap-2 sm:hidden">
                    {THEME_OPTIONS.map((opt) => (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() => setTheme(opt.key)}
                        style={
                          theme === opt.key
                            ? {
                                backgroundColor: "var(--sero-accent)",
                                color: "var(--sero-accent-fg)",
                                borderColor: "var(--sero-border-color)",
                                borderRadius: "var(--sero-radius-control)",
                              }
                            : {
                                backgroundColor: "var(--sero-bg-surface)",
                                color: "var(--sero-fg-primary)",
                                borderColor: "var(--sero-hairline-color)",
                                borderRadius: "var(--sero-radius-control)",
                              }
                        }
                        className="border px-2.5 py-1 text-xs font-semibold"
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Live Component Showcase */}
            <section className="px-5 pb-16 lg:px-8">
              <div className="mx-auto max-w-7xl space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <h2 className="text-lg font-bold tracking-tight sm:text-xl">
                    Examples
                  </h2>
                  <LangSwitcher variant="segmented" />
                </div>

                <LandingShowcase locale={locale} />
              </div>
            </section>

            {/* Component Categories */}
            <section
              style={{
                borderTopWidth: "1px",
                borderColor: "var(--sero-hairline-color)",
                backgroundColor: "var(--sero-bg-subtle)",
              }}
              className="border-t px-5 py-16 lg:px-8"
            >
              <div className="mx-auto max-w-7xl space-y-6">
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <h2 className="text-2xl font-black tracking-tight sm:text-3xl">
                    Components
                  </h2>
                  <Link
                    href="/docs/introduction"
                    style={{ color: "var(--sero-fg-muted)" }}
                    className="text-sm font-semibold underline underline-offset-4 hover:opacity-100"
                  >
                    Read the docs
                  </Link>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {CATEGORIES.map((cat) => (
                    <Link
                      key={cat.name}
                      href={cat.href}
                      style={cardStyle}
                      className="group flex flex-col justify-between gap-3 border p-5 transition hover:-translate-y-0.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-base font-bold tracking-tight">
                          {cat.name}
                        </h3>
                        <span
                          style={{ color: "var(--sero-fg-muted)" }}
                          className="font-mono text-xs font-semibold tabular-nums"
                        >
                          {cat.count}
                        </span>
                      </div>
                      <p
                        style={{ color: "var(--sero-fg-muted)" }}
                        className="text-sm leading-relaxed"
                      >
                        {cat.desc}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            </section>

            {/* Footer */}
            <footer
              style={{
                borderTopWidth: "1px",
                borderColor: "var(--sero-hairline-color)",
              }}
              className="border-t px-5 py-8 lg:px-8"
            >
              <div
                style={{ color: "var(--sero-fg-muted)" }}
                className="mx-auto flex max-w-7xl flex-col justify-between gap-3 text-xs sm:flex-row sm:items-center"
              >
                <p>Sero UI by Vertexcore AI · MIT License</p>
                <div className="flex flex-wrap gap-5 font-medium">
                  <Link href="/docs/introduction" className="hover:underline">
                    Docs
                  </Link>
                  <Link
                    href="/docs/components/actions/buttons"
                    className="hover:underline"
                  >
                    Components
                  </Link>
                  <Link
                    href="/docs/localization/typography"
                    className="hover:underline"
                  >
                    Localization
                  </Link>
                  <Link href="/docs/cli" className="hover:underline">
                    CLI
                  </Link>
                </div>
              </div>
            </footer>
          </div>
        </SeroLocaleProvider>
      </SeroThemeProvider>
    </MotionConfig>
  );
}
