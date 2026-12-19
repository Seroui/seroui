import type { Metadata } from "next";
import { DarkModeSandbox } from "../../../_components/docs/dark-mode-sandbox";
import { Toc } from "../../../_components/docs/toc";

export const metadata: Metadata = {
  title: "Dark Mode & Scoping",
  description:
    "Switch Sero UI themes globally on <html>, nest scoped sections across all 6 themes, and persist preferences without flash.",
};

const tocItems = [
  { id: "sandbox", label: "Nested sandbox" },
  { id: "matrix", label: "All 6 themes" },
  { id: "persistence", label: "Zero-flash setup" },
];

export default function DarkModeScopingPage() {
  return (
    <div className="flex flex-col gap-10 xl:flex-row xl:items-start">
      <article className="min-w-0 flex-1 space-y-10">
        <header className="space-y-4 border-b-2 border-ink/15 pb-8">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-ink/60">
            Customization
          </p>
          <h1 className="text-4xl font-black tracking-tight text-ink sm:text-5xl">
            Dark Mode &amp; Scoping
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-ink/75 sm:text-lg">
            Apply any of the 6 themes globally on{" "}
            <code className="font-mono text-sm">&lt;html&gt;</code>, nest
            different themes inside a single page, and persist user preference
            with zero hydration flash.
          </p>
        </header>

        <DarkModeSandbox />
      </article>
      <Toc items={tocItems} />
    </div>
  );
}
