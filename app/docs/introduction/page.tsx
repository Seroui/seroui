import type { Metadata } from "next";
import { CopyCommand } from "../../_components/copy-command";
import { FileCard } from "../../_components/docs/file-card";
import { HowItWorks } from "../../_components/docs/how-it-works";
import { InitDemo } from "../../_components/docs/init-demo";
import { ThemePreview } from "../../_components/docs/theme-preview";
import { SriLankaFlag } from "../../_components/docs/sri-lanka-flag";
import { Toc } from "../../_components/docs/toc";

export const metadata: Metadata = {
  title: "Introduction",
  description:
    "Sero UI is an animated React and Tailwind CSS component library built for AI-assisted development. Your agent installs it, reads the skill file, and builds with typed props.",
};

const tocItems = [
  { id: "demo", label: "Init demo" },
  { id: "what-is", label: "What is Sero UI?" },
  { id: "agent-files", label: "Why AI-native?" },
  { id: "how-it-works", label: "How it works" },
  { id: "themes", label: "Two themes" },
  { id: "localization", label: "Localization" },
  { id: "next", label: "What's next" },
];

const badges = ["MIT licensed", "AI-native", "Typed props"];

const sinhalaSamples = [
  { label: "Button", value: "දැන් මිලදී ගන්න" },
  { label: "Price", value: "රු. 1,500.00" },
  { label: "Date", value: "2026 දෙසැම්බර් 15" },
];

const skillFile = `# Sero UI Coding Skill

## Rules
- Toggle themes with data-theme="bold" | "clean"
- Never split Sinhala with .split("")
- Use Intl.Segmenter for grapheme-safe text

## Signatures
- Button: variant "primary" | "secondary"
  | "brutalist" | "ghost", loading
- SinhalaTextReveal: text, variant, delay
- LKRFormatter: value, locale`;

const agentsFile = `## Sero UI

- Install: npm i @sero-ui/react
- Run: npx sero-ui init
- Theme: data-theme="bold" on <html>
- Sinhala text: use <SinhalaTextReveal>
  or Intl.Segmenter, never .split("")
- Currency: use <LKRFormatter>`;

const llmsFile = `# Sero UI
> Animated React components for AI-assisted development.

## Docs
- Introduction: /docs/introduction
- Components: /docs/components/actions
- Agent setup: /docs/agents/setup
- Skill: /skill.md

## Notes
- Tailwind CSS v4, React 19, MIT licensed
- Themes: bold (Lanka Brutal) and clean`;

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
                Sero UI is a component library with typed props and two built-in
                looks.
                It ships with two looks —{" "}
                <strong className="font-bold text-ink">Lanka Brutal</strong>, a
                warm saffron style with thick ink borders and hard shadows, and{" "}
                <strong className="font-bold text-ink">Clean</strong>, a softer
                teal style for product screens. One{" "}
                <code className="border border-ink/20 bg-white px-1 font-mono text-[13px]">
                  data-theme
                </code>{" "}
                attribute switches between them.
              </p>
              <p>
                Localization is first-class too: grapheme-safe Sinhala text, NIC
                validation, +94 phone numbers, LKR formatting and a tri-lingual
                switcher are available as optional utilities. The core library
                stays general purpose.
              </p>
            </div>
          </section>

          <section id="agent-files" className="scroll-mt-24">
            <h2 className="text-2xl font-black tracking-tight sm:text-3xl">
              Why AI-native?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Most component libraries expect you to paste documentation into a
              chat. Sero UI writes its documentation into your project instead.
              One command creates three files your agent already knows how to
              read.
            </p>

            <div className="mt-6 space-y-3">
              <FileCard
                name=".claude/skills/sero-ui/SKILL.md"
                purpose="Exact props, variants and signatures. Your agent reads this before writing a component."
                code={skillFile}
              />
              <FileCard
                name="AGENTS.md"
                purpose="Always-on project rules. Keeps theme and localization rules in context for every session."
                code={agentsFile}
              />
              <FileCard
                name="llms.txt"
                purpose="A discovery index at the project root, so tools that look for llms.txt find the docs."
                code={llmsFile}
              />
            </div>

            <p className="mt-4 border-l-4 border-saffron bg-white px-4 py-3 text-sm leading-relaxed text-muted">
              Writing both <strong className="text-ink">AGENTS.md</strong> and{" "}
              <strong className="text-ink">SKILL.md</strong> is deliberate:
              always-on rules plus a deep reference covers more than either file
              alone.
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
              Components read the theme from the root element, so switching looks
              never means a second import. Try it:
            </p>
            <div className="mt-6">
              <ThemePreview />
            </div>
          </section>

          <section id="localization" className="scroll-mt-24">
            <h2 className="text-2xl font-black tracking-tight sm:text-3xl">
              Localization, built in
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Sero UI treats text as text, not as ASCII. Animated reveals split by
              grapheme cluster with{" "}
              <code className="border border-ink/20 bg-white px-1 font-mono text-[13px]">
                Intl.Segmenter
              </code>
              , never by character, so Sinhala, Tamil, Arabic and emoji stay whole
              while they animate. Numbers, dates and currency go through native{" "}
              <code className="border border-ink/20 bg-white px-1 font-mono text-[13px]">
                Intl
              </code>{" "}
              formatters for the active locale, and layouts respect right-to-left
              direction without extra setup.
            </p>
            <div className="mt-6 border-2 border-ink bg-white p-6 shadow-[6px_6px_0_0_#0a0a0a]">
              <div className="flex items-center gap-2">
                <span className="grid shrink-0 place-items-center border-2 border-ink bg-paper p-1">
                  <SriLankaFlag className="h-3.5 w-6" />
                </span>
                <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted">
                  Grapheme-safe reveal · fade
                </p>
              </div>
              <p className="font-sinhala mt-3 text-2xl font-bold leading-relaxed sm:text-3xl">
                ශ්‍රී ලංකාවේ ව්‍යාපාර සඳහා තැනූ පළමු component library.
              </p>

              <dl className="mt-5 grid gap-x-6 gap-y-3 border-t-2 border-ink/10 pt-4 sm:grid-cols-3">
                {sinhalaSamples.map((sample) => (
                  <div key={sample.label}>
                    <dt className="font-mono text-[9px] font-bold uppercase tracking-widest text-muted">
                      {sample.label}
                    </dt>
                    <dd className="font-sinhala mt-1 text-base font-bold leading-snug">
                      {sample.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <p className="mt-4 border-t-2 border-ink/10 pt-3 font-mono text-[11px] leading-relaxed text-muted">
                Whole letters only —{" "}
                <span className="font-sinhala text-[13px] font-bold text-ink">
                  ක්‍ර · ශ්‍රී · ලංකාව
                </span>{" "}
                never split mid-stroke while animating.
              </p>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {["Intl.Segmenter", "Intl.NumberFormat", "RTL aware"].map(
                (item) => (
                  <span
                    key={item}
                    className="border-2 border-ink bg-white px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-widest"
                  >
                    {item}
                  </span>
                ),
              )}
              <span className="inline-flex items-center gap-1.5 border-2 border-ink bg-white px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-widest">
                <SriLankaFlag className="h-3 w-5" />
                සිංහල · தமிழ் · English
              </span>
            </div>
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
