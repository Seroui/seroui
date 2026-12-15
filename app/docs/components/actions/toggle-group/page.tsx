import type { Metadata } from "next";
import { ToggleGroupInteractiveSections } from "../../../../_components/docs/toggle-group-interactive-sections";
import { Toc } from "../../../../_components/docs/toc";

export const metadata: Metadata = {
  title: "Toggle Group",
  description:
    "Single and multi-select brutalist toggle groups for toolbars, alignment, and filter chips.",
};

const tocItems = [
  { id: "preview", label: "Preview" },
  { id: "usage", label: "Usage" },
  { id: "props", label: "Props" },
];

const propsList = [
  { name: "type", type: '"single" | "multiple"', defaultVal: '"single"', description: "Whether one or multiple items can be active." },
  { name: "value / defaultValue", type: "string | string[]", defaultVal: "—", description: "Controlled or uncontrolled active value(s)." },
  { name: "orientation", type: '"horizontal" | "vertical"', defaultVal: '"horizontal"', description: "Layout direction." },
  { name: "attached", type: "boolean", defaultVal: "true", description: "Joins items with shared borders or spaces them as chips." },
  { name: "motion", type: "boolean", defaultVal: "true", description: "Enables sliding highlight and press-down." },
];

export default function ToggleGroupPage() {
  return (
    <div className="flex flex-col gap-10 xl:flex-row xl:items-start">
      <article className="min-w-0 flex-1 space-y-12">
        <header className="space-y-4 border-b-2 border-ink/15 pb-8">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-ink/60">
            Components / Actions
          </p>
          <h1 className="text-4xl font-black tracking-tight text-ink sm:text-5xl">
            Toggle Group
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-ink/75 sm:text-lg">
            Single and multi-select toggle sets for editor toolbars, alignment
            controls, and filter chips.
          </p>
        </header>

        <ToggleGroupInteractiveSections />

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
