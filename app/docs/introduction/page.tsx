import type { Metadata } from "next";
import { CopyCommand } from "../../_components/copy-command";
import { FileCard } from "../../_components/docs/file-card";
import { HowItWorks } from "../../_components/docs/how-it-works";
import { InitDemo } from "../../_components/docs/init-demo";
import { SinhalaSpecimen } from "../../_components/docs/sinhala-specimen";
import { ThemePreview } from "../../_components/docs/theme-preview";
import { Toc } from "../../_components/docs/toc";

export const metadata: Metadata = {
  title: "Introduction",
  description:
    "Sero UI by Vertexcore AI is a Sri Lanka–first animated React and Tailwind CSS component library with Bold & Clean themes, AI-native setup, and Sinhala & Tamil localization.",
};

const tocItems = [
  { id: "demo", label: "Init demo" },
  { id: "what-is", label: "What is Sero UI?" },
  { id: "agent-files", label: "Why AI-native?" },
  { id: "how-it-works", label: "How it works" },
  { id: "themes", label: "Two themes" },
  { id: "localization", label: "Sinhala & Tamil" },
  { id: "next", label: "What's next" },
];

const badges = ["MIT licensed", "AI-native", "Sinhala · Tamil · EN"];

const skillFile = `---
name: sero-ui
description: Build, style, test, and review Sero UI interfaces
in this project.
metadata:
  kit-version: "0.1.0"
---

# Sero UI

## Before changing code
1. Read sero.config.json and references/project.md.
2. Inspect the actual Sero UI files available in this project.
3. Read only the references needed for the task.

## Task routing
| Request                    | Read                    |
| -------------------------- | ----------------------- |
| Theme, colours, typography | references/themes.md    |
| Add or compose a component | references/components.md|
| Keyboard, focus, scripts   | references/accessibility.md |
| Tests and checks           | references/testing.md   |`;

const agentsFile = `<!-- sero-ui-agent-kit:start -->
## Sero UI agent kit

This project uses Sero UI. Before creating, changing, or reviewing UI,
read \`.sero/skills/sero-ui/SKILL.md\` and follow only the references
needed for the task.

- OpenCode: load the \`sero-ui\` skill (or mention \`@sero-ui\`).
- Claude Code: use \`/sero-ui\`.

This block is maintained by the Sero UI installer. Edit outside the
markers instead of editing inside them.
<!-- sero-ui-agent-kit:end -->`;

const llmsFile = `# Sero UI

> Sri Lanka-first React and Next.js component library by Vertexcore AI.

## Start here
- [Introduction](https://seroui.dev/docs/introduction): What Sero UI is.
- [Installation](https://seroui.dev/docs/installation): Install and run setup.

## AI Agents
- [Agent Setup](https://seroui.dev/docs/agents/setup): Supported agents and installed files.
- [Skill File](https://seroui.dev/docs/agents/skill-file): How the installed guide works.

## Components
- [Button](https://seroui.dev/docs/components/actions/buttons)
- [Breadcrumb](https://seroui.dev/docs/components/navigation/breadcrumb)
...`;

export default function IntroductionPage() {
  return (
    <div className="grid gap-12 xl:grid-cols-[minmax(0,1fr)_12rem]">
      <article className="sero-rise min-w-0 max-w-3xl">
        <header>
          <p className="inline-block border-2 border-ink bg-white px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-widest">
            Getting Started
          </p>
          <h1 className="mt-4 text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl">
            Introduction
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            Sero UI is an animated component library built for{" "}
            <strong className="font-black text-ink">
              AI-assisted development
            </strong>
            . Your agent installs the package, reads the skill file, and builds
            with typed props — no source code to copy.
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {badges.map((badge) => (
              <span
                key={badge}
                className="border-2 border-ink bg-white px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-widest"
              >
                {badge}
              </span>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <CopyCommand command="npx sero-ui init" />
            <a
              href="#agent-files"
              className="border-2 border-ink bg-saffron px-4 py-2 text-sm font-black uppercase tracking-wide shadow-[4px_4px_0_0_#0a0a0a] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_#0a0a0a] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none"
            >
              Read the skill ↓
            </a>
          </div>
        </header>

        <div className="mt-10">
          <InitDemo />
        </div>

        <div className="mt-14 space-y-14">
          <section id="what-is" className="scroll-mt-24">
            <h2 className="text-2xl font-black tracking-tight sm:text-3xl">
              What is Sero UI?
            </h2>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-muted">
              <p>
                Built by{" "}
                <strong className="font-bold text-ink">Vertexcore AI</strong>,
                Sero UI is a Sri Lanka–first component library with typed props
                and two built-in looks —{" "}
                <strong className="font-bold text-ink">Lanka Brutal</strong>, our
                own warm-paper spin on Neo-Brutalism with thick ink borders and
                hard shadows, and{" "}
                <strong className="font-bold text-ink">Clean</strong>, a quiet
                Ceylon editorial style on warm stone with espresso-ink actions
                and layered ambient depth for product screens. One{" "}
                <code className="border border-ink/20 bg-white px-1 font-mono text-[13px]">
                  data-theme
                </code>{" "}
                attribute switches between them.
              </p>
              <p>
                Localization is first-class too: grapheme-safe Sinhala and Tamil
                typography, NIC validation, +94 phone numbers, LKR formatting,
                and a tri-lingual switcher ship as modular utilities while the
                core library stays general purpose.
              </p>
            </div>
          </section>

          <section id="agent-files" className="scroll-mt-24">
            <h2 className="text-2xl font-black tracking-tight sm:text-3xl">
              Why AI-native?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Most component libraries expect you to paste documentation into a
              chat. Sero UI writes instructions into your project instead. One
              setup writes your configuration, a shared agent guide, and a native
              entry for each coding agent you select.
            </p>

            <div className="mt-6 space-y-3">
              <FileCard
                name=".sero/skills/sero-ui/SKILL.md"
                purpose="Shared workflow. It reads your configuration, routes the agent to focused references, and sets verification rules. Every selected agent uses this same guide."
                code={skillFile}
              />
              <FileCard
                name="AGENTS.md / CLAUDE.md / GEMINI.md"
                purpose="The native entry for each selected agent points to the shared guide. Existing root files are kept; setup only appends a marked block with your confirmation."
                code={agentsFile}
              />
              <FileCard
                name="llms.txt (docs site)"
                purpose="Served at seroui.dev/llms.txt as an index of documentation pages for language models. It is separate from the agent skill and is not generated into your project root."
                code={llmsFile}
              />
            </div>

            <p className="mt-4 border-l-4 border-saffron bg-white px-4 py-3 text-sm leading-relaxed text-muted">
              A native entry plus one shared guide is deliberate: the entry is
              placed where the agent already looks, while themes, accessibility,
              testing, and security rules stay consistent across agents. Read{" "}
              <a href="/docs/agents/setup" className="font-bold text-ink underline decoration-2 underline-offset-4">
                Agent Setup
              </a>{" "}
              and{" "}
              <a href="/docs/agents/skill-file" className="font-bold text-ink underline decoration-2 underline-offset-4">
                Skill File
              </a>{" "}
              for the full flow.
            </p>
          </section>

          <section id="how-it-works" className="scroll-mt-24">
            <h2 className="text-2xl font-black tracking-tight sm:text-3xl">
              How it works
            </h2>
            <HowItWorks />
          </section>

          <section id="themes" className="scroll-mt-24">
            <h2 className="text-2xl font-black tracking-tight sm:text-3xl">
              Two themes, one API
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Components read semantic tokens from the root{" "}
              <code className="border border-ink/20 bg-white px-1 font-mono text-[13px]">
                data-theme
              </code>{" "}
              attribute, so switching between Lanka Brutal and Clean never means
              a second import. Try it:
            </p>
            <div className="mt-6">
              <ThemePreview />
            </div>
          </section>

          <section id="localization" className="scroll-mt-24">
            <h2 className="text-2xl font-black tracking-tight sm:text-3xl">
              Sinhala &amp; Tamil typography
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Sinhala and Tamil letters are abugida clusters, not single code
              units. Splitting by character breaks{" "}
              <span lang="si" className="font-sinhala text-[15px] font-bold text-ink">
                ක්‍ර
              </span>
              ,{" "}
              <span lang="si" className="font-sinhala text-[15px] font-bold text-ink">
                ශ්‍රී
              </span>
              , and{" "}
              <span lang="ta" className="font-tamil text-[15px] font-bold text-ink">
                ஸ்ரீ
              </span>{" "}
              into loose pieces mid-animation. Sero UI segments by grapheme
              cluster with{" "}
              <code className="border border-ink/20 bg-white px-1 font-mono text-[13px]">
                Intl.Segmenter
              </code>{" "}
              and pairs real Sinhala &amp; Tamil typefaces with safe vertical
              line-height guards:
            </p>
            <div className="mt-6">
              <SinhalaSpecimen />
            </div>
            <p className="mt-4 border-l-4 border-saffron bg-white px-4 py-3 text-sm leading-relaxed text-muted">
              Sinhala and Tamil ship together from day one—tested with{" "}
              <code className="border border-ink/20 bg-paper px-1 font-mono text-[12px]">
                lang=&quot;si&quot;
              </code>{" "}
              and{" "}
              <code className="border border-ink/20 bg-paper px-1 font-mono text-[12px]">
                lang=&quot;ta&quot;
              </code>{" "}
              line-height and ligature protections.
            </p>
          </section>

          <section id="next" className="scroll-mt-24">
            <div className="flex flex-col justify-between gap-4 border-4 border-ink bg-ink p-6 text-paper shadow-[8px_8px_0_0_#0a0a0a] sm:flex-row sm:items-center">
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-lime">
                  Next
                </p>
                <h2 className="mt-2 text-2xl font-black tracking-tight">
                  Installation
                </h2>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-paper/70">
                  Wire Sero UI into your app in a couple of minutes. This page is
                  being written.
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-2 self-start border-2 border-paper/30 px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-widest text-paper/60 sm:self-center">
                Soon
              </span>
            </div>
          </section>
        </div>
      </article>

      <Toc items={tocItems} />
    </div>
  );
}
