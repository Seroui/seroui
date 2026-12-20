"use client";

import Image from "next/image";
import Link from "next/link";
import { GithubStarButton } from "./github-star-button";
import { useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion as m } from "motion/react";
import { ArrowRight, Bookmark, Check, Code2, Copy, Eye, MapPin } from "lucide-react";
import {
  LKRDisplay,
  LangSwitcher,
  SeroLocaleProvider,
  SeroThemeProvider,
  type SeroTheme,
} from "@/components/sero/l10n";
import { useDoodleContainer } from "@/components/sero/sketch/use-drawably";
import type { SeroLocale } from "@/lib/sero/l10n";
import { LandingCliStrip } from "./landing-cli-strip";
import { LandingMotionStrip } from "./landing-motion-strip";
import { LandingShowcase } from "./landing-showcase";

const HERO_CARD_CODE = `<Card className="overflow-hidden">
  <Image src="/galle-fort.jpg" alt="Galle Fort" fill />
  <div className="p-4">
    <h3>Galle Fort Courtyard</h3>
    <LKRDisplay amount={28500} locale="en" decimals={0} />
    <Button variant="accent">Reserve stay</Button>
  </div>
</Card>`;

const THEME_OPTIONS: { key: SeroTheme; label: string }[] = [
  { key: "bold", label: "Bold" },
  { key: "clean", label: "Clean" },
  { key: "doodle", label: "Doodle" },
  { key: "bold-dark", label: "Bold Dark" },
  { key: "clean-dark", label: "Clean Dark" },
  { key: "doodle-dark", label: "Doodle Dark" },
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
  const [heroTab, setHeroTab] = useState<"preview" | "code">("preview");
  const [heroSaved, setHeroSaved] = useState(false);
  const [heroBooked, setHeroBooked] = useState(false);
  const pageRef = useRef<HTMLDivElement>(null);

  const isBold = theme === "bold" || theme === "bold-dark";
  const isDoodle = theme === "doodle" || theme === "doodle-dark";
  useDoodleContainer(pageRef, isDoodle, theme);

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
            ref={pageRef}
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
                  <GithubStarButton />
                </div>
              </div>
            </header>

            {/* Hero */}
            <section className="relative overflow-hidden px-5 pb-12 pt-14 lg:px-8 lg:pb-16 lg:pt-20">
              <div
                aria-hidden
                className={`pointer-events-none absolute inset-0 ${
                  isBold ? "sero-grid opacity-35" : "opacity-0"
                }`}
              />
              <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-7">
                  <h1 className="text-4xl font-black leading-[1.06] tracking-tight sm:text-5xl xl:text-6xl">
                    The first animated React UI library
                    <br />
                    with a Sri Lankan twist.
                  </h1>

                  <p
                    style={{ color: "var(--sero-fg-muted)" }}
                    className="mt-5 max-w-xl text-base leading-relaxed sm:text-lg"
                  >
                    Neo-Brutalist themes, accessible Base UI primitives, and
                    first-class Sinhala, Tamil, and localized Sri Lankan
                    components.
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <Link
                      href="/docs/introduction"
                      data-doodle="button"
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
                      data-doodle="button"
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

                {/* Live Interactive Photo + Code Hero Card */}
                <div className="lg:col-span-5">
                  <div
                    data-doodle="card"
                    style={cardStyle}
                    className="border"
                  >
                    <div
                      style={{
                        borderColor: "var(--sero-hairline-color)",
                        backgroundColor: "var(--sero-bg-subtle)",
                      }}
                      className="flex items-center justify-between gap-2 border-b px-3.5 py-2.5"
                    >
                      <span
                        style={{ color: "var(--sero-fg-muted)" }}
                        className="font-mono text-[11px] font-semibold"
                      >
                        galle-stay-card.tsx
                      </span>

                      <div
                        role="tablist"
                        aria-label="Hero card view"
                        style={{
                          borderColor: "var(--sero-hairline-color)",
                          borderRadius: "var(--sero-radius-control)",
                          backgroundColor: "var(--sero-bg-surface)",
                        }}
                        className="inline-flex border p-0.5"
                      >
                        {(
                          [
                            { key: "preview", label: "Preview", icon: Eye },
                            { key: "code", label: "Code", icon: Code2 },
                          ] as const
                        ).map((tab) => {
                          const Icon = tab.icon;
                          const active = heroTab === tab.key;
                          return (
                            <button
                              key={tab.key}
                              type="button"
                              role="tab"
                              aria-selected={active}
                              onClick={() => setHeroTab(tab.key)}
                              style={
                                active
                                  ? {
                                      backgroundColor: "var(--sero-accent)",
                                      color: "var(--sero-accent-fg)",
                                      borderRadius:
                                        "max(0px, calc(var(--sero-radius-control) - 2px))",
                                    }
                                  : { color: "var(--sero-fg-muted)" }
                              }
                              className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-bold transition"
                            >
                              <Icon className="h-3 w-3" />
                              {tab.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <AnimatePresence mode="wait" initial={false}>
                      {heroTab === "preview" ? (
                        <m.div
                          key="hero-preview"
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.18 }}
                          className="p-4"
                        >
                          <div
                            style={{
                              borderColor: "var(--sero-hairline-color)",
                              borderRadius: "var(--sero-radius-control)",
                            }}
                            className="relative aspect-[16/10] w-full overflow-hidden border"
                          >
                            <Image
                              src="/images/landing/galle-fort.jpg"
                              alt="Sunlit limestone courtyard and terracotta rooftops in Galle Fort, Sri Lanka"
                              fill
                              priority
                              sizes="(max-width: 1024px) 100vw, 40vw"
                              className="object-cover transition-transform duration-500 hover:scale-[1.03]"
                            />
                            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/65 via-black/25 to-transparent" />
                            <div className="absolute inset-x-3 bottom-2.5 flex items-end justify-between gap-2 text-white">
                              <div>
                                <p className="text-sm font-bold leading-tight">
                                  Galle Fort Courtyard
                                </p>
                                <p className="mt-0.5 inline-flex items-center gap-1 text-[11px] text-white/85">
                                  <MapPin className="h-3 w-3" />
                                  Southern Province, LK
                                </p>
                              </div>
                              <button
                                type="button"
                                aria-label={heroSaved ? "Remove from saved" : "Save stay"}
                                aria-pressed={heroSaved}
                                onClick={() => setHeroSaved((s) => !s)}
                                style={{
                                  backgroundColor: heroSaved
                                    ? "var(--sero-accent)"
                                    : "rgba(20, 17, 15, 0.72)",
                                  color: heroSaved
                                    ? "var(--sero-accent-fg)"
                                    : "#ffffff",
                                  borderRadius: "var(--sero-radius-control)",
                                }}
                                className="grid h-8 w-8 place-items-center backdrop-blur-sm transition hover:brightness-110"
                              >
                                <Bookmark
                                  className={`h-3.5 w-3.5 ${heroSaved ? "fill-current" : ""}`}
                                />
                              </button>
                            </div>
                          </div>

                          <div className="mt-4 flex items-center justify-between gap-3">
                            <div>
                              <p
                                style={{ color: "var(--sero-fg-muted)" }}
                                className="text-[11px] font-medium"
                              >
                                Per night · Colombo tax incl.
                              </p>
                              <p className="text-xl font-black tracking-tight">
                                <LKRDisplay
                                  amount={28500}
                                  locale="en"
                                  decimals={0}
                                />
                              </p>
                            </div>

                            <button
                              type="button"
                              onClick={() => setHeroBooked((b) => !b)}
                              style={{
                                borderWidth: "var(--sero-border-width)",
                                borderColor: "var(--sero-border-color)",
                                borderRadius: "var(--sero-radius-control)",
                                backgroundColor: heroBooked
                                  ? "var(--sero-success)"
                                  : "var(--sero-accent)",
                                color: heroBooked
                                  ? "var(--sero-success-fg)"
                                  : "var(--sero-accent-fg)",
                                boxShadow: "var(--sero-shadow-accent)",
                              }}
                              className="inline-flex min-h-10 items-center gap-1.5 border px-4 py-2 text-xs font-bold transition hover:brightness-95 active:translate-x-[2px] active:translate-y-[2px]"
                            >
                              {heroBooked && <Check className="h-3.5 w-3.5" />}
                              {heroBooked ? "Reserved" : "Reserve stay"}
                            </button>
                          </div>
                        </m.div>
                      ) : (
                        <m.div
                          key="hero-code"
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.18 }}
                          className="p-4"
                        >
                          <pre
                            style={{
                              borderColor: "var(--sero-hairline-color)",
                              borderRadius: "var(--sero-radius-control)",
                              backgroundColor: "var(--sero-bg-subtle)",
                              color: "var(--sero-fg-primary)",
                            }}
                            className="overflow-x-auto border p-4 font-mono text-xs leading-relaxed"
                          >
                            <code>{HERO_CARD_CODE}</code>
                          </pre>
                        </m.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </section>

            {/* Live Component Showcase */}
            <section className="px-5 pb-16 lg:px-8">
              <div className="mx-auto max-w-7xl space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <h2 className="text-lg font-bold tracking-tight sm:text-xl">
                    Examples
                  </h2>
                  <LangSwitcher variant="segmented" />
                </div>

                <LandingShowcase locale={locale} />

                <LandingMotionStrip locale={locale} />
              </div>
            </section>

            {/* Install & Coding Agents CLI Strip */}
            <section className="px-5 pb-16 lg:px-8">
              <div className="mx-auto max-w-7xl">
                <LandingCliStrip />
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
                      data-doodle="card"
                      style={cardStyle}
                      className="hover-lift group flex flex-col justify-between gap-3 border p-5 transition"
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
