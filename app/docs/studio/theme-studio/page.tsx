import type { Metadata } from "next";
import { ThemeStudioClient } from "../../../_components/docs/theme-studio-client";
import { Toc } from "../../../_components/docs/toc";

export const metadata: Metadata = {
  title: "Theme Studio",
  description:
    "Interactive Sero UI theme customizer for Bold, Clean, Dark, and Drawably modes with instant CSS token export.",
};

const tocItems = [{ id: "studio", label: "Customizer" }];

export default function ThemeStudioPage() {
  return (
    <div className="flex flex-col gap-10 xl:flex-row xl:items-start">
      <article className="min-w-0 flex-1 space-y-10">
        <header className="space-y-4 border-b-2 border-ink/15 pb-8">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-ink/60">
            Studio &amp; Utilities
          </p>
          <h1 className="text-4xl font-black tracking-tight text-ink sm:text-5xl">
            Theme Studio
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-ink/75 sm:text-lg">
            Preview Bold, Clean, Dark, and Drawably themes live, pick a custom
            accent color, and copy the generated CSS variables straight into
            your project.
          </p>
        </header>

        <section id="studio" className="scroll-mt-24">
          <ThemeStudioClient />
        </section>
      </article>

      <Toc items={tocItems} />
    </div>
  );
}
