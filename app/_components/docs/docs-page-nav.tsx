"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion as fm } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { navGroups, type NavItem } from "../../_lib/docs/nav";

type FlatDocPage = {
  label: string;
  href: string;
  group: string;
  trail: string;
};

function flattenNav(
  items: NavItem[],
  group: string,
  parent: string | null,
  out: FlatDocPage[]
) {
  for (const item of items) {
    if (item.items?.length) {
      flattenNav(item.items, group, item.label, out);
    }
    if (item.href && item.status !== "soon") {
      out.push({
        label: item.label,
        href: item.href,
        group,
        trail: parent ? `${group} / ${parent}` : group,
      });
    }
  }
}

const FLAT_PAGES: FlatDocPage[] = (() => {
  const out: FlatDocPage[] = [];
  for (const group of navGroups) {
    flattenNav(group.items, group.title, null, out);
  }
  return out;
})();

const NEXT_DESCRIPTIONS: Record<string, string> = {
  "/docs/introduction":
    "Start from the beginning to see what Sero UI is, how the agent kit works, and what ships in the box.",
  "/docs/installation":
    "Wire Sero UI into your app in a couple of minutes.",
  "/docs/cli":
    "Configure fonts, themes, starter modules, and coding-agent entries with the interactive CLI.",
  "/docs/changelog":
    "See what changed in Sero UI, from new components to agent-kit and localization updates.",
  "/docs/agents/setup":
    "Connect Sero UI to your coding agents and manage safe setup updates.",
  "/docs/agents/skill-file":
    "Understand the shared skill guide, its references, and how agents read it.",
  "/docs/agents/llms-txt":
    "Learn how the public llms.txt index differs from the installed agent skill.",
  "/docs/localization/typography":
    "Set up Sinhala, Tamil, and English type with safe line-height and grapheme handling.",
  "/docs/localization/singlish-input":
    "Add Singlish and Tanglish input helpers with predictable conversion behaviour.",
  "/docs/localization/nic-phone":
    "Use NIC validation and +94 phone inputs with clear, localized error messages.",
  "/docs/localization/lkr-currency":
    "Format Sri Lankan rupee values with LKR display helpers and accessible inputs.",
  "/docs/localization/lang-switcher":
    "Switch between Sinhala, Tamil, and English with an accessible language control.",
  "/docs/localization/blocks":
    "Explore ready-made Sri Lankan blocks that combine localization utilities and UI.",
};

function getNextDescription(next: FlatDocPage) {
  const custom = NEXT_DESCRIPTIONS[next.href];
  if (custom) return custom;
  if (next.trail.startsWith("Components")) {
    return `Explore ${next.label} with an interactive preview, usage code, and full props reference.`;
  }
  return `Continue to ${next.label} in ${next.group}.`;
}

function getPreviousDescription(previous: FlatDocPage) {
  if (previous.trail.startsWith("Components")) {
    return `Revisit ${previous.label} with its preview, usage code, and props reference.`;
  }
  return `Go back to ${previous.label} in ${previous.group}.`;
}

export function DocsPageNav() {
  const pathname = usePathname();
  const currentIndex = FLAT_PAGES.findIndex((page) => page.href === pathname);

  if (currentIndex === -1) return null;

  const isLastPage = currentIndex === FLAT_PAGES.length - 1;
  const previous = currentIndex > 0 ? FLAT_PAGES[currentIndex - 1] : null;
  const next = FLAT_PAGES[(currentIndex + 1) % FLAT_PAGES.length];
  const eyebrow = isLastPage ? "Back to start" : "Next";

  return (
    <section id="next" className="mt-16 scroll-mt-24">
      <fm.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ type: "spring", stiffness: 300, damping: 26 }}
      >
        <nav
          aria-label="Docs page navigation"
          className={`grid gap-4 ${previous ? "sm:grid-cols-2" : ""}`}
        >
          {previous ? (
            <Link
              href={previous.href}
              className="group relative block overflow-hidden border-4 border-ink bg-paper p-6 text-ink shadow-[8px_8px_0_0_#0a0a0a] transition duration-200 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[12px_12px_0_0_#ffb703] active:translate-x-1 active:translate-y-1 active:shadow-none sm:p-7"
            >
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 origin-right scale-x-0 bg-saffron transition-transform duration-300 ease-out group-hover:scale-x-100"
              />
              <span className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <span className="inline-flex shrink-0 items-center gap-2 self-start border-2 border-ink/25 px-4 py-2.5 font-mono text-[11px] font-black uppercase tracking-widest text-ink transition-colors duration-200 group-hover:border-ink group-hover:bg-ink group-hover:text-paper sm:self-center">
                  <ArrowLeft
                    className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1"
                    aria-hidden
                  />
                  Previous
                </span>
                <span className="block min-w-0 sm:text-right">
                  <span className="block font-mono text-[10px] font-black uppercase tracking-widest text-ink/55 transition-colors duration-200 group-hover:text-ink/70">
                    Back / {previous.trail}
                  </span>
                  <span className="mt-2 block text-xl font-black tracking-tight text-ink sm:text-2xl">
                    {previous.label}
                  </span>
                  <span className="mt-2 block max-w-xl text-sm leading-relaxed text-ink/65 transition-colors duration-200 group-hover:text-ink/80">
                    {getPreviousDescription(previous)}
                  </span>
                </span>
              </span>
            </Link>
          ) : null}

          <Link
            href={next.href}
            className={`group relative block overflow-hidden border-4 border-ink bg-ink p-6 text-paper shadow-[8px_8px_0_0_#0a0a0a] transition duration-200 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[12px_12px_0_0_#ffb703] active:translate-x-1 active:translate-y-1 active:shadow-none sm:p-7 ${
              previous ? "sm:col-start-2" : ""
            }`}
          >
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 origin-left scale-x-0 bg-saffron transition-transform duration-300 ease-out group-hover:scale-x-100"
            />
            <span className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <span className="block min-w-0">
                <span className="block font-mono text-[10px] font-black uppercase tracking-widest text-lime transition-colors duration-200 group-hover:text-ink">
                  {eyebrow} / {next.trail}
                </span>
                <span className="mt-2 block text-2xl font-black tracking-tight text-paper transition-colors duration-200 group-hover:text-ink sm:text-3xl">
                  {next.label}
                </span>
                <span className="mt-2 block max-w-xl text-sm leading-relaxed text-paper/70 transition-colors duration-200 group-hover:text-ink/80">
                  {getNextDescription(next)}
                </span>
              </span>
              <span className="inline-flex shrink-0 items-center gap-2 self-start border-2 border-paper/30 px-4 py-2.5 font-mono text-[11px] font-black uppercase tracking-widest text-paper transition-colors duration-200 group-hover:border-ink group-hover:bg-ink group-hover:text-paper sm:self-center">
                {isLastPage ? "Introduction" : "Continue"}
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden
                />
              </span>
            </span>
          </Link>
        </nav>
      </fm.div>
    </section>
  );
}
