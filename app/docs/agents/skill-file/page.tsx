import type { Metadata } from "next";
import { CodeBlock } from "../../../_components/docs/code-block";
import { Toc } from "../../../_components/docs/toc";

export const metadata: Metadata = {
  title: "Skill File",
  description:
    "How the native Sero UI SKILL.md, the shared guide, and task reference files work together to give coding agents project-specific instructions.",
};

const tocItems = [
  { id: "layers", label: "Two layers, two jobs" },
  { id: "frontmatter", label: "Frontmatter" },
  { id: "shared-guide", label: "Shared guide" },
  { id: "references", label: "Reference files" },
  { id: "loading", label: "Progressive loading" },
  { id: "boundaries", label: "Boundaries" },
];

const layerTree = `project/
├── .claude/skills/sero-ui/SKILL.md       # native adapter
├── .opencode/skills/sero-ui/SKILL.md     # native adapter
├── .agents/skills/sero-ui/SKILL.md       # native adapter
└── .sero/skills/sero-ui/
    ├── SKILL.md                          # shared guide
    └── references/                       # detailed rules`;

const frontmatter = `---
name: sero-ui
description: Build, style, test, and review Sero UI interfaces in this project.
metadata:
  kit-version: "0.1.0"
---

# Sero UI for OpenCode

This is the OpenCode entry point for the project's Sero UI guide.

1. Read \`.sero/skills/sero-ui/SKILL.md\` from the project root.
2. Use \`sero.config.json\` as the project's Sero setup.
3. Inspect actual installed components before referring to them.`;

const routingTable = `| Request | Read |
| --- | --- |
| Project setup, configuration, where files live | references/project.md |
| Theme, colours, typography, tokens, preset changes | references/themes.md |
| Add, change, or compose a component | references/components.md |
| Keyboard, focus, screen readers, RTL, Sinhala or Tamil | references/accessibility.md |
| Animation, transitions, reduced motion | references/motion.md |
| Write tests, run checks, prove the change works | references/testing.md |
| Untrusted content, secrets, packages, scripts | references/security.md |
| Example prompts and expected behaviour | references/prompts.md |
| Setup or agent integration is not working | references/troubleshooting.md |`;

const references = [
  {
    file: "project.md",
    purpose: "Config, framework boundaries, import aliases, package manager, and what to inspect first.",
  },
  {
    file: "themes.md",
    purpose: "Presets, semantic tokens, contrast, typography, dark mode, and reviewing a theme change.",
  },
  {
    file: "components.md",
    purpose: "Real component APIs, composition, accessible primitives, forms, and localisation.",
  },
  {
    file: "accessibility.md",
    purpose: "Keyboard, focus, touch targets, labels, announcements, Sinhala and Tamil, and right-to-left scripts.",
  },
  {
    file: "motion.md",
    purpose: "Reduced motion, timing, safe properties, exit behaviour, and manual verification.",
  },
  {
    file: "testing.md",
    purpose: "Discover the existing runner, write useful tests, run checks, and report honestly.",
  },
  {
    file: "security.md",
    purpose: "Secrets, packages and scripts, untrusted HTML, URLs, uploads, and safe file changes.",
  },
  {
    file: "prompts.md",
    purpose: "Common request types and the expected workflow for each one.",
  },
  {
    file: "troubleshooting.md",
    purpose: "Missing agents, skipped files, edited blocks, and references to unavailable features.",
  },
];

const promptExample = `Use the sero-ui skill to add a pricing card to the plans page.
It must support Sinhala labels and use the configured style.`;

const loadedExample = `Loaded for this request:
  sero.config.json
  references/project.md
  references/components.md
  references/themes.md
  references/accessibility.md
  references/testing.md

Not needed unless the task changes:
  references/motion.md       (no animation requested)
  references/security.md     (no untrusted content or external links)
  references/troubleshooting.md`;

export default function SkillFilePage() {
  return (
    <div className="flex flex-col gap-10 xl:flex-row xl:items-start">
      <article className="min-w-0 flex-1 space-y-12">
        <header className="space-y-4 border-b-2 border-ink/15 pb-8">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-ink/60">
            AI Agents
          </p>
          <h1 className="text-4xl font-black tracking-tight text-ink sm:text-5xl">
            Skill File
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-ink/75 sm:text-lg">
            Sero UI gives your agent a short native entry and a shared skill
            guide. The entry tells the agent where to start; the shared guide
            routes it to the right rules for each task.
          </p>
        </header>

        <section id="layers" className="scroll-mt-24 space-y-4">
          <h2 className="text-2xl font-black tracking-tight text-ink">
            Two layers, two jobs
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                title: "Native adapter",
                path: ".claude/skills/sero-ui/SKILL.md",
                body: "Lives where the agent already discovers skills or rules. It points to the shared guide and adds tool-specific working conventions.",
              },
              {
                title: "Shared guide",
                path: ".sero/skills/sero-ui/SKILL.md",
                body: "The common workflow used by every agent: inspect the project, choose references, follow rules, verify, and report.",
              },
              {
                title: "References",
                path: ".sero/skills/sero-ui/references/",
                body: "Focused rules for themes, components, accessibility, motion, testing, security, prompts, and troubleshooting. Loaded only when needed.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex flex-col border-2 border-ink bg-white p-4 shadow-[4px_4px_0_0_#0a0a0a]"
              >
                <p className="font-mono text-xs font-black uppercase tracking-wider text-ink">
                  {item.title}
                </p>
                <p className="mt-1 break-all font-mono text-[11px] text-ink/60">{item.path}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink/75">{item.body}</p>
              </div>
            ))}
          </div>
          <CodeBlock code={layerTree} label="Guide layout" />
          <p className="text-sm font-medium leading-relaxed text-ink/75">
            Adapters stay thin on purpose. Six agents do not need six versions of
            the theme, accessibility, and testing rules.
          </p>
        </section>

        <section id="frontmatter" className="scroll-mt-24 space-y-4">
          <h2 className="text-2xl font-black tracking-tight text-ink">
            Frontmatter and entry instructions
          </h2>
          <p className="text-sm font-medium leading-relaxed text-ink/75">
            Every skill file starts with YAML frontmatter and a short body.{" "}
            <code className="border border-ink/20 bg-white px-1 font-mono text-[13px]">name</code>{" "}
            matches the skill directory;{" "}
            <code className="border border-ink/20 bg-white px-1 font-mono text-[13px]">description</code>{" "}
            tells the agent when the skill is relevant.
          </p>
          <CodeBlock code={frontmatter} filename=".opencode/skills/sero-ui/SKILL.md" />
          <p className="text-sm font-medium leading-relaxed text-ink/75">
            The body does not repeat the Sero UI rules. It sends the agent to the
            shared guide and explains how that agent should work: inspect files,
            run checks with its own tools, and never claim an unseen command
            passed.
          </p>
        </section>

        <section id="shared-guide" className="scroll-mt-24 space-y-4">
          <h2 className="text-2xl font-black tracking-tight text-ink">
            What the shared guide contains
          </h2>
          <p className="text-sm font-medium leading-relaxed text-ink/75">
            The shared{" "}
            <code className="border border-ink/20 bg-white px-1 font-mono text-[13px]">SKILL.md</code>{" "}
            is loaded after the native entry. It tells the agent to:
          </p>
          <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink/75">
            <li>Read <code className="font-mono text-[13px]">sero.config.json</code> and the project reference before changing code.</li>
            <li>Inspect the real installed components and the closest existing page before writing a variant.</li>
            <li>Use only the references needed for the current task.</li>
            <li>Stay inside the requested scope and reuse existing tokens and components.</li>
            <li>Run the project&apos;s actual checks and report what was and was not verified.</li>
          </ul>
          <p className="text-sm font-medium leading-relaxed text-ink/75">
            Its task routing table is the core of the workflow:
          </p>
          <CodeBlock code={routingTable} filename=".sero/skills/sero-ui/SKILL.md (excerpt)" />
        </section>

        <section id="references" className="scroll-mt-24 space-y-4">
          <h2 className="text-2xl font-black tracking-tight text-ink">
            Reference files
          </h2>
          <p className="text-sm font-medium leading-relaxed text-ink/75">
            References hold the detailed rules. The agent opens one when the
            routing table sends it there, rather than loading every rule for
            every request.
          </p>
          <div className="overflow-x-auto border-2 border-ink bg-white shadow-[4px_4px_0_0_#0a0a0a]">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b-2 border-ink bg-paper font-mono text-xs uppercase tracking-wider">
                  <th className="px-4 py-3 font-bold">Reference</th>
                  <th className="px-4 py-3 font-bold">Used for</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/15">
                {references.map((reference) => (
                  <tr key={reference.file}>
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-xs font-bold text-ink">
                      {reference.file}
                    </td>
                    <td className="px-4 py-3 leading-relaxed text-ink/80">{reference.purpose}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section id="loading" className="scroll-mt-24 space-y-4">
          <h2 className="text-2xl font-black tracking-tight text-ink">
            Progressive loading
          </h2>
          <ol className="list-decimal space-y-3 pl-5 text-sm leading-relaxed text-ink/75">
            <li>The agent sees the skill name and description in its available skills list.</li>
            <li>When a task matches, it loads the native <code className="font-mono text-[13px]">SKILL.md</code>.</li>
            <li>The native entry sends it to the shared guide under <code className="font-mono text-[13px]">.sero/skills/sero-ui/</code>.</li>
            <li>The shared guide selects and reads only the references needed for the task.</li>
          </ol>
          <div className="space-y-1.5">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
              Example request
            </p>
            <CodeBlock code={promptExample} label="Prompt" />
          </div>
          <CodeBlock code={loadedExample} label="What the agent loads" />
          <p className="text-sm font-medium leading-relaxed text-ink/75">
            The agent still inspects the project with its own tools. Loading a
            reference does not give it a component list it can trust blindly.
          </p>
        </section>

        <section id="boundaries" className="scroll-mt-24 space-y-4">
          <h2 className="text-2xl font-black tracking-tight text-ink">
            What the skill does not do
          </h2>
          <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink/75">
            <li>It does not replace your project instructions or agent permissions.</li>
            <li>It does not hard-code a component catalogue; the agent checks what is installed.</li>
            <li>It does not install a test stack, packages, or component source by itself.</li>
            <li>It does not run code. It is Markdown instructions that the agent reads and follows.</li>
            <li>It does not guarantee identical wording across agents; only the shared rules are identical.</li>
          </ul>
          <p className="border-l-4 border-saffron bg-white px-4 py-3 text-sm leading-relaxed text-muted">
            To see where each file is installed and how a request moves through
            it, read{" "}
            <a href="/docs/agents/setup" className="font-bold text-ink underline decoration-2 underline-offset-4">
              Agent Setup
            </a>
            .
          </p>
        </section>
      </article>

      <Toc items={tocItems} />
    </div>
  );
}
