import type { Metadata } from "next";
import { CopyCommand } from "../../_components/copy-command";
import { GeneratedFilesCards } from "../../_components/docs/generated-files-cards";
import { InstallMotionDemo } from "../../_components/docs/install-motion-demo";
import { Toc } from "../../_components/docs/toc";

export const metadata: Metadata = {
  title: "Installation",
  description:
    "Install Sero UI via npm and run the interactive Lanka Brutal CLI installer to configure fonts, themes, and AI coding agents.",
};

const tocItems = [
  { id: "quick-install", label: "Quick install" },
  { id: "walkthrough", label: "CLI walkthrough" },
  { id: "generated-files", label: "Generated files" },
];

export default function InstallationPage() {
  return (
    <div className="flex flex-col gap-10 xl:flex-row xl:items-start">
      <article className="min-w-0 flex-1 space-y-12">
        <header className="space-y-4 border-b-2 border-ink/15 pb-8">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-ink/60">
            Getting Started
          </p>
          <h1 className="text-4xl font-black tracking-tight text-ink sm:text-5xl">
            Installation
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-ink/75 sm:text-lg">
            Install <code className="border border-ink/20 bg-white px-1.5 py-0.5 font-mono text-sm">@sero-ui/react</code> and run the interactive CLI to pick your coding agents, script family, font, and Lanka Brutal starter modules.
          </p>
        </header>

        <section id="quick-install" className="scroll-mt-24 space-y-4">
          <h2 className="text-2xl font-black tracking-tight text-ink">
            1. Quick install
          </h2>
          <p className="text-sm font-medium text-ink/75">
            Install the package, then run the interactive CLI in your project:
          </p>
          <div className="space-y-4">
            <div className="space-y-1.5">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
                Install package (npm)
              </p>
              <CopyCommand command="npm install @sero-ui/react" />
            </div>

            <div className="space-y-1.5">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
                Run CLI installer (npx)
              </p>
              <CopyCommand command="npx sero-ui init" />
            </div>

            <div className="space-y-1.5">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
                Linux / Ubuntu (apt — Node.js &amp; npm)
              </p>
              <CopyCommand command="sudo apt update && sudo apt install -y nodejs npm" />
            </div>
          </div>
        </section>

        <section id="walkthrough" className="scroll-mt-24 space-y-4">
          <h2 className="text-2xl font-black tracking-tight text-ink">
            2. Interactive CLI walkthrough
          </h2>
          <p className="text-sm font-medium text-ink/75">
            Watch every step of the installer — from choosing your AI coding
            agents (<code className="font-mono">Space</code> to select,{" "}
            <code className="font-mono">Enter</code> to confirm) to generating
            your <code className="font-mono">sero.config.json</code>.
          </p>
          <InstallMotionDemo />
        </section>

        <section id="generated-files" className="scroll-mt-24 space-y-4">
          <h2 className="text-2xl font-black tracking-tight text-ink">
            3. What gets generated
          </h2>
          <GeneratedFilesCards />
        </section>
      </article>

      <Toc items={tocItems} />
    </div>
  );
}
