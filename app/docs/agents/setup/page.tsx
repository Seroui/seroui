import type { Metadata } from "next";
import { CopyCommand } from "../../../_components/copy-command";
import { CodeBlock } from "../../../_components/docs/code-block";
import { Toc } from "../../../_components/docs/toc";

export const metadata: Metadata = {
  title: "Agent Setup",
  description:
    "How Sero UI setup installs native instruction files and a shared guide for OpenCode, Claude Code, Codex, Freebuff, Gemini CLI, and Cursor.",
};

const tocItems = [
  { id: "what-setup-does", label: "What setup does" },
  { id: "select-agents", label: "Select agents" },
  { id: "supported-agents", label: "Supported agents" },
  { id: "files", label: "Files created" },
  { id: "prompt-flow", label: "How a prompt flows" },
  { id: "updates", label: "Safe updates" },
  { id: "limits", label: "What it does not do" },
];

const agents = [
  {
    name: "OpenCode",
    native: ".opencode/skills/sero-ui/SKILL.md",
    root: "AGENTS.md",
    invoke: "Load `sero-ui` or mention `@sero-ui`",
  },
  {
    name: "Claude Code",
    native: ".claude/skills/sero-ui/SKILL.md",
    root: "CLAUDE.md",
    invoke: "Use `/sero-ui`",
  },
  {
    name: "Codex",
    native: ".agents/skills/sero-ui/SKILL.md",
    root: "AGENTS.md",
    invoke: "Mention `$sero-ui`",
  },
  {
    name: "Freebuff",
    native: ".agents/skills/sero-ui/SKILL.md",
    root: "AGENTS.md",
    invoke: "Use `/sero-ui`",
  },
  {
    name: "Gemini CLI",
    native: ".gemini/skills/sero-ui/SKILL.md",
    root: "GEMINI.md",
    invoke: "Ask it to activate the `sero-ui` skill",
  },
  {
    name: "Cursor",
    native: ".cursor/rules/sero-ui.mdc",
    root: "AGENTS.md",
    invoke: "The `sero-ui` rule applies when relevant",
  },
];

const installedTree = `project/
├── sero.config.json
├── AGENTS.md / CLAUDE.md / GEMINI.md
├── .opencode/skills/sero-ui/SKILL.md
├── .claude/skills/sero-ui/SKILL.md
├── .agents/skills/sero-ui/SKILL.md
├── .gemini/skills/sero-ui/SKILL.md
├── .cursor/rules/sero-ui.mdc
└── .sero/
    ├── install-manifest.json
    ├── agent-guide.json
    └── skills/
        └── sero-ui/
            ├── SKILL.md
            └── references/
                ├── project.md
                ├── themes.md
                ├── components.md
                ├── accessibility.md
                ├── motion.md
                ├── testing.md
                ├── security.md
                ├── prompts.md
                └── troubleshooting.md`;

const promptExample = `need to add the breadcrumb to the product details page`;

const promptTrace = `Root instruction file (AGENTS.md for OpenCode)
  -> .opencode/skills/sero-ui/SKILL.md
  -> .sero/skills/sero-ui/SKILL.md
  -> project.md, components.md, themes.md,
     accessibility.md, testing.md
  -> project source code and checks`;

const promptBlock = `Which coding agents do you use? (space = select, enter = next)
  [x] OpenCode
  [ ] Claude Code
  [ ] Freebuff
  [ ] Gemini CLI
  [ ] Codex
  [ ] Cursor`;

export default function AgentSetupPage() {
  return (
    <div className="flex flex-col gap-10 xl:flex-row xl:items-start">
      <article className="min-w-0 flex-1 space-y-12">
        <header className="space-y-4 border-b-2 border-ink/15 pb-8">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-ink/60">
            AI Agents
          </p>
          <h1 className="text-4xl font-black tracking-tight text-ink sm:text-5xl">
            Agent Setup
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-ink/75 sm:text-lg">
            Choose your coding agents during Sero UI setup. The installer adds a
            native instruction entry and a shared guide so each selected agent
            knows how to build, test, and review Sero UI interfaces in your
            project.
          </p>
        </header>

        <section id="what-setup-does" className="scroll-mt-24 space-y-4">
          <h2 className="text-2xl font-black tracking-tight text-ink">
            What setup does
          </h2>
          <p className="text-sm font-medium leading-relaxed text-ink/75">
            Agent setup writes local instructions. It does not start an agent,
            run an MCP server, or install a component runtime. The selected
            agents keep using the tools and permissions you already gave them.
          </p>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                title: "Native entry",
                body: "Each selected agent gets a file in the location it already discovers, such as .claude/skills or .opencode/skills.",
              },
              {
                title: "One shared guide",
                body: "All agents read the same workflow and references under .sero/skills/sero-ui, so their rules do not drift apart.",
              },
              {
                title: "Project values",
                body: "sero.config.json records the chosen font, script, style preset, and accessibility requirements for the agent to follow.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="border-2 border-ink bg-white p-4 shadow-[4px_4px_0_0_#0a0a0a]"
              >
                <p className="font-mono text-xs font-black uppercase tracking-wider text-ink">
                  {item.title}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink/75">{item.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="select-agents" className="scroll-mt-24 space-y-4">
          <h2 className="text-2xl font-black tracking-tight text-ink">
            Select agents in the CLI
          </h2>
          <p className="text-sm font-medium leading-relaxed text-ink/75">
            Run the installer from your project and use space to select one or
            more agents, then Enter to continue.
          </p>
          <div className="space-y-1.5">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
              Run the setup wizard
            </p>
            <CopyCommand command="npx sero-ui init" />
          </div>
          <CodeBlock code={promptBlock} label="Agent selection prompt" />
        </section>

        <section id="supported-agents" className="scroll-mt-24 space-y-4">
          <h2 className="text-2xl font-black tracking-tight text-ink">
            Supported agents
          </h2>
          <p className="text-sm font-medium leading-relaxed text-ink/75">
            Only the rows you select are installed. Codex and Freebuff share a
            native skill location, so setup writes that file once.
          </p>
          <div className="overflow-x-auto border-2 border-ink bg-white shadow-[4px_4px_0_0_#0a0a0a]">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b-2 border-ink bg-paper font-mono text-xs uppercase tracking-wider">
                  <th className="px-4 py-3 font-bold">Agent</th>
                  <th className="px-4 py-3 font-bold">Native instruction file</th>
                  <th className="px-4 py-3 font-bold">Root entry</th>
                  <th className="px-4 py-3 font-bold">Invoke</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/15">
                {agents.map((agent) => (
                  <tr key={agent.name}>
                    <td className="whitespace-nowrap px-4 py-3 font-bold text-ink">{agent.name}</td>
                    <td className="break-all px-4 py-3 font-mono text-xs text-ink/80">{agent.native}</td>
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-ink/80">{agent.root}</td>
                    <td className="px-4 py-3 text-ink/80">{agent.invoke}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="border-l-4 border-saffron bg-white px-4 py-3 text-sm leading-relaxed text-muted">
            A file only helps when the agent reads its native location. Sero UI
            installs to the paths listed above rather than relying on a
            generically named file.
          </p>
        </section>

        <section id="files" className="scroll-mt-24 space-y-4">
          <h2 className="text-2xl font-black tracking-tight text-ink">
            Files created
          </h2>
          <CodeBlock code={installedTree} label="Installed files for all supported agents" />
          <p className="text-sm font-medium leading-relaxed text-ink/75">
            A root entry file is created only when selected agents need it. If{" "}
            <code className="border border-ink/20 bg-white px-1 font-mono text-[13px]">AGENTS.md</code>,{" "}
            <code className="border border-ink/20 bg-white px-1 font-mono text-[13px]">CLAUDE.md</code>, or{" "}
            <code className="border border-ink/20 bg-white px-1 font-mono text-[13px]">GEMINI.md</code>{" "}
            already exists, setup asks before appending a managed block. Existing
            content is kept.
          </p>
        </section>

        <section id="prompt-flow" className="scroll-mt-24 space-y-4">
          <h2 className="text-2xl font-black tracking-tight text-ink">
            How a prompt flows
          </h2>
          <p className="text-sm font-medium leading-relaxed text-ink/75">
            For example, a developer using OpenCode types a request in the
            project. The files are read in this order:
          </p>
          <CodeBlock code={promptTrace} label="Request flow for OpenCode" />
          <div className="space-y-1.5">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
              Example prompt
            </p>
            <CodeBlock code={promptExample} label="Prompt" />
          </div>
          <ol className="list-decimal space-y-3 pl-5 text-sm leading-relaxed text-ink/75">
            <li>
              OpenCode sees <code className="font-mono text-[13px]">AGENTS.md</code> and is pointed
              at the <code className="font-mono text-[13px]">sero-ui</code> skill.
            </li>
            <li>
              The native skill sends it to the shared guide under{" "}
              <code className="font-mono text-[13px]">.sero/skills/sero-ui/</code>.
            </li>
            <li>
              The shared guide reads <code className="font-mono text-[13px]">sero.config.json</code>,
              selects the relevant references, and tells the agent to inspect the
              real project before coding.
            </li>
            <li>
              The agent reuses installed components or reports that the requested
              component does not exist. It does not invent imports.
            </li>
            <li>
              It runs the project&apos;s existing checks and reports exact
              commands, results, and any checks it could not perform.
            </li>
          </ol>
        </section>

        <section id="updates" className="scroll-mt-24 space-y-4">
          <h2 className="text-2xl font-black tracking-tight text-ink">
            Safe updates
          </h2>
          <p className="text-sm font-medium leading-relaxed text-ink/75">
            The installer records what it wrote in{" "}
            <code className="border border-ink/20 bg-white px-1 font-mono text-[13px]">.sero/install-manifest.json</code>.
            The manifest is for the installer, not for the agent.
          </p>
          <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink/75">
            <li>Untouched generated files are updated on a later setup run.</li>
            <li>Files you edited are skipped and listed, so local changes survive.</li>
            <li>The managed block in a root instruction file updates only while its checksum matches.</li>
            <li>An existing root file without a managed block is changed only after you confirm.</li>
            <li>Deselecting an agent does not delete its files or root block.</li>
          </ul>
        </section>

        <section id="limits" className="scroll-mt-24 space-y-4">
          <h2 className="text-2xl font-black tracking-tight text-ink">
            What it does not do
          </h2>
          <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink/75">
            <li>It does not install a test framework or change your existing one.</li>
            <li>It does not add component source code or guarantee a documented component is available.</li>
            <li>It does not add packages, change your lockfile, or commit files.</li>
            <li>It does not make a file discoverable by an agent that does not read that location.</li>
            <li>It does not replace your project instructions or permissions.</li>
          </ul>
          <p className="border-l-4 border-saffron bg-white px-4 py-3 text-sm leading-relaxed text-muted">
            Restart an agent session if it does not notice files added by setup.
            See the troubleshooting reference and the{" "}
            <a href="/docs/agents/skill-file" className="font-bold text-ink underline decoration-2 underline-offset-4">
              Skill File
            </a>{" "}
            page for what gets loaded.
          </p>
        </section>
      </article>

      <Toc items={tocItems} />
    </div>
  );
}
