import type { Metadata } from "next";
import { ButtonGroupsInteractiveSections } from "../../../../_components/docs/button-groups-interactive-sections";
import { Toc } from "../../../../_components/docs/toc";

export const metadata: Metadata = {
  title: "Button Groups",
  description:
    "Joined button sets for segmented controls, multi-select toolbars, quantity steppers, pagination, and language switchers.",
};

const tocItems = [
  { id: "preview", label: "Preview" },
  { id: "usage", label: "Usage" },
  { id: "props", label: "Props" },
];

const propsList = [
  {
    name: "mode",
    type: '"single" | "multiple" | "none"',
    defaultVal: '"none"',
    description: "Segmented radio, multi-select toggle, or independent buttons.",
  },
  {
    name: "variant",
    type: '"solid" | "outline" | "ghost"',
    defaultVal: '"outline"',
    description: "Visual style adapting to Bold or Clean theme.",
  },
  {
    name: "size",
    type: '"sm" | "md" | "lg"',
    defaultVal: '"md"',
    description: "Controls padding and font size across the group.",
  },
  {
    name: "orientation",
    type: '"horizontal" | "vertical"',
    defaultVal: '"horizontal"',
    description: "Layout direction of the joined buttons.",
  },
  {
    name: "value / defaultValue",
    type: "string | string[]",
    defaultVal: "—",
    description: "Controlled or uncontrolled active selection.",
  },
  {
    name: "attached",
    type: "boolean",
    defaultVal: "true",
    description: "Joins buttons with shared borders or adds spacing.",
  },
  {
    name: "motion",
    type: "boolean",
    defaultVal: "true",
    description: "Enables sliding highlight and press transitions.",
  },
];

export default function ButtonGroupsPage() {
  return (
    <div className="flex flex-col gap-10 xl:flex-row xl:items-start">
      <article className="min-w-0 flex-1 space-y-12">
        <header className="space-y-4 border-b-2 border-ink/15 pb-8">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-ink/60">
            Components / Actions
          </p>
          <h1 className="text-4xl font-black tracking-tight text-ink sm:text-5xl">
            Button Groups
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-ink/75 sm:text-lg">
            Joined button sets for segmented controls, multi-select toolbars,
            quantity steppers, split actions, and language switchers.
          </p>
        </header>

        <ButtonGroupsInteractiveSections />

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
                    <td className="px-4 py-3 font-mono font-bold text-ink">
                      {prop.name}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-ink/80">
                      {prop.type}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-ink/60">
                      {prop.defaultVal}
                    </td>
                    <td className="px-4 py-3 text-ink/80">
                      {prop.description}
                    </td>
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
