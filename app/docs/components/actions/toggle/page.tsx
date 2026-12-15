import type { Metadata } from "next";
import { ToggleInteractiveSections } from "../../../../_components/docs/toggle-interactive-sections";
import { Toc } from "../../../../_components/docs/toc";

export const metadata: Metadata = {
  title: "Toggle",
  description:
    "Two-state brutalist toggle buttons with sunk-in pressed states, icon swaps, and aria-pressed support.",
};

const tocItems = [
  { id: "preview", label: "Preview" },
  { id: "usage", label: "Usage" },
  { id: "props", label: "Props" },
];

const propsList = [
  { name: "pressed / defaultPressed", type: "boolean", defaultVal: "false", description: "Controlled or uncontrolled pressed state." },
  { name: "onPressedChange", type: "(pressed: boolean) => void", defaultVal: "—", description: "Callback fired when toggled." },
  { name: "variant", type: '"solid" | "outline" | "ghost"', defaultVal: '"outline"', description: "Visual style." },
  { name: "size", type: '"sm" | "md" | "lg"', defaultVal: '"md"', description: "Controls padding and icon size." },
  { name: "motion", type: "boolean", defaultVal: "true", description: "Enables icon pop and press-down animation." },
];

export default function TogglePage() {
  return (
    <div className="flex flex-col gap-10 xl:flex-row xl:items-start">
      <article className="min-w-0 flex-1 space-y-12">
        <header className="space-y-4 border-b-2 border-ink/15 pb-8">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-ink/60">
            Components / Actions
          </p>
          <h1 className="text-4xl font-black tracking-tight text-ink sm:text-5xl">
            Toggle
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-ink/75 sm:text-lg">
            Two-state buttons for favourites, themes, mute, lock, and formatting
            actions with sunk-in brutalist pressed feedback.
          </p>
        </header>

        <ToggleInteractiveSections />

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
