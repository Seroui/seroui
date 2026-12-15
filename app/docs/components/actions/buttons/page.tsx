import type { Metadata } from "next";
import { ButtonsInteractiveSections } from "../../../../_components/docs/buttons-interactive-sections";
import { Toc } from "../../../../_components/docs/toc";

export const metadata: Metadata = {
  title: "Buttons",
  description:
    "Tactile, theme-aware buttons with Bold and Clean modes, sizes, and built-in loading states.",
};

const tocItems = [
  { id: "preview", label: "Preview" },
  { id: "usage", label: "Usage" },
  { id: "props", label: "Props" },
];

const propsList = [
  {
    name: "variant",
    type: '"primary" | "secondary" | "brutalist" | "ghost"',
    defaultVal: '"primary"',
    description: "Visual style adapting to Bold or Clean theme.",
  },
  {
    name: "size",
    type: '"sm" | "md" | "lg"',
    defaultVal: '"md"',
    description: "Controls padding and font size.",
  },
  {
    name: "loading",
    type: "boolean",
    defaultVal: "false",
    description: "Shows a spinner and disables interaction while pending.",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultVal: "false",
    description: "Prevents clicks and dims the button.",
  },
  {
    name: "className",
    type: "string",
    defaultVal: "—",
    description: "Optional Tailwind classes to override colors or spacing.",
  },
];

export default function ButtonsPage() {
  return (
    <div className="flex flex-col gap-10 xl:flex-row xl:items-start">
      <article className="min-w-0 flex-1 space-y-12">
        <header className="space-y-4 border-b-2 border-ink/15 pb-8">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-ink/60">
            Components / Actions
          </p>
          <h1 className="text-4xl font-black tracking-tight text-ink sm:text-5xl">
            Buttons
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-ink/75 sm:text-lg">
            Tactile, theme-aware buttons with crisp press feedback, four
            variants, three sizes, and a built-in loading state.
          </p>
        </header>

        <ButtonsInteractiveSections />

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
