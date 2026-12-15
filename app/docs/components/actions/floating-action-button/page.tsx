import type { Metadata } from "next";
import { FabInteractiveSections } from "../../../../_components/docs/fab-interactive-sections";
import { Toc } from "../../../../_components/docs/toc";

export const metadata: Metadata = {
  title: "Floating Action Button",
  description:
    "Fixed brutalist floating action buttons for WhatsApp, back-to-top, extended CTAs, and speed-dial menus.",
};

const tocItems = [
  { id: "preview", label: "Preview" },
  { id: "usage", label: "Usage" },
  { id: "props", label: "Props" },
];

const propsList = [
  { name: "icon", type: "ReactNode", defaultVal: "required", description: "Icon rendered inside the FAB." },
  { name: "label", type: "string", defaultVal: "—", description: "Visible label when extended, or aria-label." },
  { name: "position", type: '"bottom-right" | "bottom-left"', defaultVal: '"bottom-right"', description: "Fixed corner placement." },
  { name: "extended", type: "boolean", defaultVal: "false", description: "Shows icon + label pill." },
  { name: "showAfter", type: "number", defaultVal: "0", description: "Scroll px threshold before appearing." },
  { name: "motion", type: "boolean", defaultVal: "true", description: "Enables entrance, hover, and speed-dial fan-out." },
];

export default function FabPage() {
  return (
    <div className="flex flex-col gap-10 xl:flex-row xl:items-start">
      <article className="min-w-0 flex-1 space-y-12">
        <header className="space-y-4 border-b-2 border-ink/15 pb-8">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-ink/60">
            Components / Actions
          </p>
          <h1 className="text-4xl font-black tracking-tight text-ink sm:text-5xl">
            Floating Action Button
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-ink/75 sm:text-lg">
            Fixed-position brutalist action buttons for WhatsApp support,
            back-to-top, extended Sinhala-safe CTAs, and speed-dial menus.
          </p>
        </header>

        <FabInteractiveSections />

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
