import type { Metadata } from "next";
import { IconButtonsInteractiveSections } from "../../../../_components/docs/icon-buttons-interactive-sections";
import { Toc } from "../../../../_components/docs/toc";

export const metadata: Metadata = {
  title: "Icon Buttons",
  description:
    "Categorized, animated icon buttons for social media, media controls, and utility actions.",
};

const tocItems = [
  { id: "preview", label: "Preview" },
  { id: "usage", label: "Usage" },
  { id: "props", label: "Props" },
];

const propsList = [
  {
    name: "aria-label",
    type: "string",
    defaultVal: "required",
    description: "Accessible label describing the icon action.",
  },
  {
    name: "variant",
    type: '"primary" | "secondary" | "brutalist" | "ghost"',
    defaultVal: '"primary"',
    description: "Visual style adapting to Bold or Clean theme.",
  },
  {
    name: "motion",
    type: "boolean",
    defaultVal: "true",
    description: "Enables hover/press micro-animations.",
  },
  {
    name: "className",
    type: "string",
    defaultVal: "—",
    description: "Optional Tailwind classes to override colors or size.",
  },
];

export default function IconButtonsPage() {
  return (
    <div className="flex flex-col gap-10 xl:flex-row xl:items-start">
      <article className="min-w-0 flex-1 space-y-12">
        <header className="space-y-4 border-b-2 border-ink/15 pb-8">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-ink/60">
            Components / Actions
          </p>
          <h1 className="text-4xl font-black tracking-tight text-ink sm:text-5xl">
            Icon Buttons
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-ink/75 sm:text-lg">
            Categorized, animated icon buttons for social media, media
            engagement, and utility actions with Bold and Clean themes.
          </p>
        </header>

        <IconButtonsInteractiveSections />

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
