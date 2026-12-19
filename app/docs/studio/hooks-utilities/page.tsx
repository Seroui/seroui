import type { Metadata } from "next";
import { HooksUtilitiesClient } from "../../../_components/docs/hooks-utilities-client";
import { Toc } from "../../../_components/docs/toc";

export const metadata: Metadata = {
  title: "Hooks & Utilities",
  description:
    "Interactive reference for useSeroTheme, useSeroLocale, splitGraphemes, formatLKR, and validateNIC.",
};

const tocItems = [{ id: "utilities", label: "Interactive Playground" }];

export default function HooksUtilitiesPage() {
  return (
    <div className="flex flex-col gap-10 xl:flex-row xl:items-start">
      <article className="min-w-0 flex-1 space-y-10">
        <header className="space-y-4 border-b-2 border-ink/15 pb-8">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-ink/60">
            Studio &amp; Utilities
          </p>
          <h1 className="text-4xl font-black tracking-tight text-ink sm:text-5xl">
            Hooks &amp; Utilities
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-ink/75 sm:text-lg">
            Built-in React hooks and Sri Lanka–first utility functions for
            themes, locales, grapheme-safe splitting, LKR formatting, and NIC
            validation.
          </p>
        </header>

        <section id="utilities" className="scroll-mt-24">
          <HooksUtilitiesClient />
        </section>
      </article>

      <Toc items={tocItems} />
    </div>
  );
}
