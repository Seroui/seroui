import type { Metadata } from "next";
import { CopyCommand } from "../../../_components/copy-command";
import { CodeBlock } from "../../../_components/docs/code-block";
import { Toc } from "../../../_components/docs/toc";

export const metadata: Metadata = {
  title: "llms.txt",
  description:
    "The Sero UI llms.txt index: what it is, where it is served, and how it differs from the agent skill installed in a project.",
};

const tocItems = [
  { id: "what", label: "What llms.txt is" },
  { id: "endpoint", label: "Sero UI endpoint" },
  { id: "example", label: "Example" },
  { id: "difference", label: "Skill vs index" },
  { id: "project", label: "In your project" },
];

const exampleIndex = `# Sero UI

> Sri Lanka-first React and Next.js component library by Vertexcore AI,
> with Lanka Brutal and Clean themes, Sinhala and Tamil support, and an
> installable agent kit.

## Start here
- [Introduction](https://seroui.dev/docs/introduction): What Sero UI is, themes, localisation, and the agent workflow.
- [Installation](https://seroui.dev/docs/installation): Install the package and run the interactive setup.
- [CLI (init)](https://seroui.dev/docs/cli): Setup commands and generated configuration.

## AI Agents
- [Agent Setup](https://seroui.dev/docs/agents/setup): Supported agents, installed files, safe updates, and how prompts are routed.
- [Skill File](https://seroui.dev/docs/agents/skill-file): How the native SKILL.md, shared guide, and reference files work together.
- [llms.txt](https://seroui.dev/docs/agents/llms-txt): What this index is and how it differs from the installed agent skill.

## Components

### Actions
- [Button](https://seroui.dev/docs/components/actions/buttons)
- [Icon Buttons](https://seroui.dev/docs/components/actions/icon-buttons)
...`;

const compareRows = [
  {
    question: "What is it?",
    index: "A Markdown index of documentation links for language models and docs tools.",
    skill: "A local workflow that tells a coding agent how to work in this project.",
  },
  {
    question: "Where does it live?",
    index: "Served by the Sero UI docs site at /llms.txt.",
    skill: "Installed in your project at the location your agent reads, such as .claude/skills/sero-ui/SKILL.md.",
  },
  {
    question: "Who loads it?",
    index: "A person, crawler, or agent that is given the docs URL or looks for the convention.",
    skill: "The selected coding agent, through its own skill or rule discovery.",
  },
  {
    question: "Does it replace the other?",
    index: "No. It helps an agent find documentation pages.",
    skill: "No. It guides implementation and verification inside a project.",
  },
];

export default function LlmsTxtPage() {
  return (
    <div className="flex flex-col gap-10 xl:flex-row xl:items-start">
      <article className="min-w-0 flex-1 space-y-12">
        <header className="space-y-4 border-b-2 border-ink/15 pb-8">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-ink/60">
            AI Agents
          </p>
          <h1 className="text-4xl font-black tracking-tight text-ink sm:text-5xl">
            llms.txt
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-ink/75 sm:text-lg">
            A plain-text index that introduces the Sero UI documentation to
            language models and links to the pages they need. It is served by
            the docs site and does not replace the agent skill installed in your
            project.
          </p>
        </header>

        <section id="what" className="scroll-mt-24 space-y-4">
          <h2 className="text-2xl font-black tracking-tight text-ink">
            What llms.txt is
          </h2>
          <p className="text-sm font-medium leading-relaxed text-ink/75">
            <code className="border border-ink/20 bg-white px-1 font-mono text-[13px]">llms.txt</code>{" "}
            is a Markdown file that gives a model a short overview and a curated
            set of links to fuller documentation. It is commonly published at a
            website&apos;s root so a tool can read the index first and then fetch
            only the pages it needs.
          </p>
          <p className="text-sm font-medium leading-relaxed text-ink/75">
            It is an index, not a set of instructions. Reading it does not make a
            coding agent follow Sero UI rules inside your repository. That is the
            job of the installed{" "}
            <a href="/docs/agents/skill-file" className="font-bold text-ink underline decoration-2 underline-offset-4">
              Skill File
            </a>
            .
          </p>
        </section>

        <section id="endpoint" className="scroll-mt-24 space-y-4">
          <h2 className="text-2xl font-black tracking-tight text-ink">
            Sero UI endpoint
          </h2>
          <p className="text-sm font-medium leading-relaxed text-ink/75">
            The docs site serves the index as plain text:
          </p>
          <div className="space-y-1.5">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
              Fetch the index
            </p>
            <CopyCommand command="curl https://seroui.dev/llms.txt" />
          </div>
          <p className="text-sm font-medium leading-relaxed text-ink/75">
            The index is built from the same navigation data as this docs site,
            so pages appear in it only when the docs mark them as available. It
            contains a summary, the main getting-started and agent pages, and
            links to shipped component pages.
          </p>
        </section>

        <section id="example" className="scroll-mt-24 space-y-4">
          <h2 className="text-2xl font-black tracking-tight text-ink">
            Example
          </h2>
          <p className="text-sm font-medium leading-relaxed text-ink/75">
            An abbreviated view of the generated file:
          </p>
          <CodeBlock code={exampleIndex} filename="/llms.txt (excerpt)" />
          <p className="text-sm font-medium leading-relaxed text-ink/75">
            The real file includes every component page currently linked by the
            docs navigation. The docs page you are reading is included under AI
            Agents.
          </p>
        </section>

        <section id="difference" className="scroll-mt-24 space-y-4">
          <h2 className="text-2xl font-black tracking-tight text-ink">
            Skill file vs llms.txt
          </h2>
          <p className="text-sm font-medium leading-relaxed text-ink/75">
            They solve different problems and are not installed in the same
            place.
          </p>
          <div className="overflow-x-auto border-2 border-ink bg-white shadow-[4px_4px_0_0_#0a0a0a]">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b-2 border-ink bg-paper font-mono text-xs uppercase tracking-wider">
                  <th className="px-4 py-3 font-bold">Question</th>
                  <th className="px-4 py-3 font-bold">llms.txt</th>
                  <th className="px-4 py-3 font-bold">SKILL.md</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/15">
                {compareRows.map((row) => (
                  <tr key={row.question}>
                    <td className="whitespace-nowrap px-4 py-3 font-bold text-ink">{row.question}</td>
                    <td className="px-4 py-3 leading-relaxed text-ink/80">{row.index}</td>
                    <td className="px-4 py-3 leading-relaxed text-ink/80">{row.skill}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section id="project" className="scroll-mt-24 space-y-4">
          <h2 className="text-2xl font-black tracking-tight text-ink">
            In your project
          </h2>
          <p className="text-sm font-medium leading-relaxed text-ink/75">
            Sero UI setup does not create an{" "}
            <code className="border border-ink/20 bg-white px-1 font-mono text-[13px]">llms.txt</code>{" "}
            in your application&apos;s project root. That file is a docs-site
            index, and an application may already have its own{" "}
            <code className="border border-ink/20 bg-white px-1 font-mono text-[13px]">llms.txt</code>{" "}
            for its own website.
          </p>
          <p className="border-l-4 border-saffron bg-white px-4 py-3 text-sm leading-relaxed text-muted">
            For implementation work inside your project, use the installed agent
            guide under{" "}
            <code className="font-mono text-[12px] text-ink">.sero/skills/sero-ui/</code>.
            Point an agent at{" "}
            <code className="font-mono text-[12px] text-ink">/llms.txt</code> when
            it needs to discover Sero UI documentation pages on the web, not when
            it needs your project&apos;s theme, font, or accessibility rules.
          </p>
        </section>
      </article>

      <Toc items={tocItems} />
    </div>
  );
}
