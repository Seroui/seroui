import type { Metadata } from "next";
import { ChangelogFeed } from "../../_components/docs/changelog-feed";
import { Toc } from "../../_components/docs/toc";

export const metadata: Metadata = {
  title: "Changelog",
  description:
    "Release history, new components, and upcoming roadmap for Sero UI.",
};

const tocItems = [{ id: "releases", label: "Releases" }];

export default function ChangelogPage() {
  return (
    <div className="flex flex-col gap-10 xl:flex-row xl:items-start">
      <article className="min-w-0 flex-1 space-y-10">
        <header className="space-y-4 border-b-2 border-ink/15 pb-8">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-ink/60">
            Getting Started
          </p>
          <h1 className="text-4xl font-black tracking-tight text-ink sm:text-5xl">
            Changelog
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-ink/75 sm:text-lg">
            Every release, component suite, and fix shipped in Sero UI.
          </p>
        </header>

        <section id="releases" className="scroll-mt-24">
          <ChangelogFeed />
        </section>
      </article>

      <Toc items={tocItems} />
    </div>
  );
}
