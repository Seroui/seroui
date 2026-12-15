import type { Metadata } from "next";
import { DropdownMenuInteractiveSections } from "../../../../_components/docs/dropdown-menu-interactive-sections";
import { Toc } from "../../../../_components/docs/toc";

export const metadata: Metadata = {
  title: "Dropdown Menu",
  description:
    "Accessible brutalist dropdown menus with icons, shortcuts, user menus, checkboxes, and radio items.",
};

const tocItems = [
  { id: "preview", label: "Preview" },
  { id: "usage", label: "Usage" },
  { id: "props", label: "Props" },
];

const propsList = [
  { name: "open / defaultOpen", type: "boolean", defaultVal: "false", description: "Controlled or uncontrolled open state." },
  { name: "align", type: '"start" | "center" | "end"', defaultVal: '"start"', description: "Horizontal alignment relative to trigger." },
  { name: "side", type: '"top" | "bottom" | "left" | "right"', defaultVal: '"bottom"', description: "Preferred side to open." },
  { name: "closeOnSelect", type: "boolean", defaultVal: "true", description: "Closes menu when an item is selected." },
  { name: "motion", type: "boolean", defaultVal: "true", description: "Enables scale + fade and chevron rotation." },
];

export default function DropdownMenuPage() {
  return (
    <div className="flex flex-col gap-10 xl:flex-row xl:items-start">
      <article className="min-w-0 flex-1 space-y-12">
        <header className="space-y-4 border-b-2 border-ink/15 pb-8">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-ink/60">
            Components / Actions
          </p>
          <h1 className="text-4xl font-black tracking-tight text-ink sm:text-5xl">
            Dropdown Menu
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-ink/75 sm:text-lg">
            Keyboard-navigable menus with icons, shortcuts, user profiles,
            checkboxes, and radio groups.
          </p>
        </header>

        <DropdownMenuInteractiveSections />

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
