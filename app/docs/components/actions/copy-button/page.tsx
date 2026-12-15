import type { Metadata } from "next";
import { CopyButtonInteractiveSections } from "../../../../_components/docs/copy-button-interactive-sections";
import { Toc } from "../../../../_components/docs/toc";

export const metadata: Metadata = {
  title: "Copy Button",
  description:
    "Clipboard copy buttons for code blocks, install commands, API keys, and AI agent prompts.",
};

const tocItems = [
  { id: "preview", label: "Preview" },
  { id: "usage", label: "Usage" },
  { id: "props", label: "Props" },
];

const propsList = [
  { name: "value", type: "string", defaultVal: "required", description: "Text to copy to clipboard." },
  { name: "timeout", type: "number", defaultVal: "2000", description: "Milliseconds before resetting from ✓ back to copy icon." },
  { name: "iconOnly", type: "boolean", defaultVal: "false", description: "Renders a compact square icon button." },
  { name: "onCopy", type: "() => void", defaultVal: "—", description: "Callback fired after successful copy." },
  { name: "motion", type: "boolean", defaultVal: "true", description: "Enables icon swap bounce and press animation." },
];

export default function CopyButtonPage() {
  return (
    <div className="flex flex-col gap-10 xl:flex-row xl:items-start">
      <article className="min-w-0 flex-1 space-y-12">
        <header className="space-y-4 border-b-2 border-ink/15 pb-8">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-ink/60">
            Components / Actions
          </p>
          <h1 className="text-4xl font-black tracking-tight text-ink sm:text-5xl">
            Copy Button
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-ink/75 sm:text-lg">
            One-click clipboard buttons with aria-live feedback for install
            commands, API keys, links, and AI prompts.
          </p>
        </header>

        <CopyButtonInteractiveSections />

        <section id="props" className="scroll-mt-24 space-y-4">
          <h2 className="text-2xl font-black tracking-tight text-ink">Props</h2>
          <div className="overflow-x-auto border-2 border-ink bg-white shadow-[4px_4px_0_0_#0a0a0a]">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b-2 border-ink bg-paper font-mono text-xs uppercase tracking-wider">
                  <th className="px-4 py-3 font-bold">Prop</th>
                  <th className="px-4 py-3 font-bold">Type</th>
                  <th className="px-4 py-3 font-bold">Default</th>
                  <th className="px-4 py-3 font-bold">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/15">
                {propsList.map((prop) => (
                  <tr key={prop.name}>
                    <td className="px-4 py-3 font-mono font-bold text-ink">{prop.name}</td>
                    <td className="px-4 py-3 font-mono text-xs text-ink/80">{prop.type}</td>
                    <td className="px-4 py-3 font-mono text-xs text-ink/60">{prop.defaultVal}</td>
                    <td className="px-4 py-3 text-ink/80">{prop.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </article>
      <Toc items={tocItems} />
    </div>
  );
}
