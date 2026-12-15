import { CopyCommand } from "./_components/copy-command";

const navLinks = [
  { label: "Components", href: "#components" },
  { label: "Themes", href: "#themes" },
  { label: "Sinhala", href: "#sinhala" },
  { label: "Agents", href: "#agents" },
  { label: "Install", href: "#install" },
];

const marqueeWords = [
  "Button",
  "Dock",
  "BentoGrid",
  "TextReveal",
  "Marquee",
  "Toast",
  "SinhalaTextReveal",
  "SinglishInput",
  "NICValidator",
  "LKRFormatter",
  "LangSwitcher",
];

const pillars = [
  {
    number: "01",
    title: "AI-agent native",
    body: "Run npx sero-ui init and Sero UI writes .claude/skills/SKILL.md, updates AGENTS.md, and drops llms.txt at the root. Your agent reads the real props, not a blog post.",
    accent: "bg-saffron",
    tag: "SKILL.md",
  },
  {
    number: "02",
    title: "Motion first",
    body: "Spring physics on every interaction: elastic buttons, distance-scaled docks, shared-layout tabs. All of it respects prefers-reduced-motion out of the box.",
    accent: "bg-teal",
    tag: "motion",
  },
  {
    number: "03",
    title: "Sri Lanka first",
    body: "Intl.Segmenter keeps ක්‍ර and ශ්‍රී intact. No .split(\"\") anywhere. NIC checks, +94 phone numbers, districts, LKR currency, and tri-lingual switch.",
    accent: "bg-lime",
    tag: "සිංහල",
  },
];

type ComponentEntry = { name: string; note: string };

const groups: {
  id: string;
  title: string;
  blurb: string;
  items: ComponentEntry[];
}[] = [
  {
    id: "A",
    title: "Basics & navigation",
    blurb: "Structure and wayfinding.",
    items: [
      { name: "Button", note: "Elastic hover, brutalist press, loading state" },
      { name: "Navbar", note: "Scroll blur, sticky header, mobile drawer" },
      { name: "Dock", note: "Distance-based spring magnification" },
      { name: "Tabs", note: "Shared layout pill indicator" },
    ],
  },
  {
    id: "B",
    title: "Display & feedback",
    blurb: "Content, cards and messages.",
    items: [
      { name: "Card", note: "Cursor-tracking spotlight, shadow shift" },
      { name: "BentoGrid", note: "Tilt cards, staggered viewport reveal" },
      { name: "TextReveal", note: "Scroll-driven word and character reveal" },
      { name: "Marquee", note: "Seamless ticker, pause on hover" },
      { name: "Modal / Drawer", note: "Scale spring, drag to dismiss" },
      { name: "Toast", note: "Stacked alerts, swipe to dismiss" },
    ],
  },
  {
    id: "C",
    title: "Sri Lankan & Sinhala suite",
    blurb: "The reason this library exists.",
    items: [
      { name: "SinhalaTextReveal", note: "Grapheme-safe animation with Intl.Segmenter" },
      { name: "SinglishInput", note: "\"ayubowan\" becomes ආයුබෝවන්" },
      { name: "NICValidator", note: "Old 9-digit and new 12-digit NIC" },
      { name: "LKRFormatter", note: "රු. 1,500.00 and Sinhala dates" },
      { name: "LangSwitcher", note: "සිං / த / EN pill toggle" },
    ],
  },
];

const accents = ["bg-saffron", "bg-lime", "bg-teal", "bg-pink", "bg-white"];

export default function Home() {
  return (
    <div id="top" className="min-h-screen bg-paper text-ink">
      <Header />
      <main>
        <Hero />
        <WordStrip />
        <Pillars />
        <ComponentIndex />
        <Themes />
        <SinhalaSuite />
        <AgentSection />
        <Install />
      </main>
      <Footer />
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b-4 border-ink bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <a href="#top" className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center border-2 border-ink bg-saffron text-lg font-black shadow-[3px_3px_0_0_#0a0a0a]">
            S
          </span>
          <span className="text-lg font-black tracking-tight">Sero UI</span>
          <span className="hidden border-2 border-ink bg-lime px-1.5 py-0.5 font-mono text-[10px] font-bold sm:block">
            v0.1.0
          </span>
        </a>

        <nav aria-label="Main" className="hidden items-center md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="border-2 border-transparent px-3 py-1.5 text-sm font-bold transition hover:border-ink hover:bg-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#install"
          className="border-2 border-ink bg-teal px-4 py-2 text-sm font-black shadow-[4px_4px_0_0_#0a0a0a] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_#0a0a0a]"
        >
          Get started →
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="sero-grid border-b-4 border-ink">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
        <div className="sero-rise">
          <p className="inline-flex flex-wrap items-center gap-2">
            <span className="border-2 border-ink bg-white px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-widest">
              MIT licensed
            </span>
            <span className="border-2 border-ink bg-saffron px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-widest">
              Tailwind v4
            </span>
            <span className="border-2 border-ink bg-pink px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-widest">
              Motion
            </span>
          </p>

          <h1 className="mt-6 text-5xl font-black leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
            Bold components
            <br />
            that speak{" "}
            <span className="font-sinhala bg-lime px-2 decoration-4 underline decoration-ink underline-offset-4">
              සිංහල
            </span>
            .
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            Sero UI is an animated React and Tailwind CSS library with two looks —{" "}
            <strong className="font-black text-ink">Lanka Brutal</strong> and{" "}
            <strong className="font-black text-ink">Clean</strong> — plus agent-ready
            setup and Sinhala-safe text handling.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#install"
              className="border-2 border-ink bg-saffron px-6 py-3 text-sm font-black uppercase tracking-wide shadow-[6px_6px_0_0_#0a0a0a] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[8px_8px_0_0_#0a0a0a] active:translate-x-[6px] active:translate-y-[6px] active:shadow-none"
            >
              Install Sero UI
            </a>
            <a
              href="#components"
              className="border-2 border-ink bg-white px-6 py-3 text-sm font-black uppercase tracking-wide shadow-[6px_6px_0_0_#0a0a0a] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[8px_8px_0_0_#0a0a0a] active:translate-x-[6px] active:translate-y-[6px] active:shadow-none"
            >
              Browse components
            </a>
            <CopyCommand command="npx sero-ui init" className="shadow-[6px_6px_0_0_#0a0a0a]" />
          </div>

          <dl className="mt-10 grid max-w-lg grid-cols-3 border-2 border-ink bg-white">
            {[
              { value: "15", label: "Components" },
              { value: "2", label: "Themes" },
              { value: "3", label: "Languages" },
            ].map((stat, index) => (
              <div
                key={stat.label}
                className={`px-4 py-3 ${index > 0 ? "border-l-2 border-ink" : ""}`}
              >
                <dt className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted">
                  {stat.label}
                </dt>
                <dd className="text-2xl font-black">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative">
          <span className="animate-float absolute -right-3 -top-5 z-10 border-2 border-ink bg-lime px-3 py-1.5 font-mono text-[10px] font-black uppercase tracking-widest shadow-[3px_3px_0_0_#0a0a0a]">
            Lanka Brutal
          </span>

          <div className="border-4 border-ink bg-white shadow-[12px_12px_0_0_#0a0a0a]">
            <div className="flex items-center gap-1.5 border-b-4 border-ink bg-ink px-3 py-2">
              <span className="h-2.5 w-2.5 bg-pink" />
              <span className="h-2.5 w-2.5 bg-saffron" />
              <span className="h-2.5 w-2.5 bg-lime" />
              <span className="ml-2 font-mono text-[11px] text-paper/70">preview.tsx</span>
            </div>

            <div className="space-y-5 p-6">
              <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted">
                SinhalaTextReveal · fade
              </p>
              <p className="font-sinhala text-4xl font-bold leading-snug">ආයුබෝවන්</p>

              <div className="space-y-2">
                <div className="h-2 w-full bg-ink" />
                <div className="h-2 w-11/12 bg-ink/80" />
                <div className="h-2 w-8/12 bg-ink/60" />
              </div>

              <div className="flex flex-wrap gap-2">
                <span className="border-2 border-ink bg-saffron px-4 py-2 text-sm font-black shadow-[3px_3px_0_0_#0a0a0a]">
                  ඇතුල් වෙන්න
                </span>
                <span className="border-2 border-ink bg-white px-4 py-2 text-sm font-black">
                  කියවන්න
                </span>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between border-2 border-ink bg-paper px-3 py-2">
                  <span className="font-mono text-xs">927654321V</span>
                  <span className="border-2 border-ink bg-lime px-1.5 py-0.5 text-[10px] font-black uppercase">
                    valid
                  </span>
                </div>
                <div className="flex items-center justify-between border-2 border-ink bg-paper px-3 py-2">
                  <span className="text-xs font-bold uppercase tracking-widest text-muted">
                    LKR
                  </span>
                  <span className="text-sm font-black">රු. 1,500.00</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function WordStrip() {
  return (
    <div className="marquee overflow-hidden border-b-4 border-ink bg-saffron py-3">
      <div className="animate-marquee flex w-max">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
            {marqueeWords.map((word) => (
              <li
                key={`${copy}-${word}`}
                className="flex items-center gap-6 whitespace-nowrap px-6 font-mono text-sm font-bold uppercase tracking-widest"
              >
                {word}
                <span aria-hidden>★</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

function Pillars() {
  return (
    <section className="border-b-4 border-ink py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          kicker="Why Sero"
          title="Three pillars, no filler"
          body="Every component is built around the same three rules."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {pillars.map((pillar) => (
            <article
              key={pillar.number}
              className="flex flex-col border-2 border-ink bg-white p-6 shadow-[6px_6px_0_0_#0a0a0a] transition hover:-translate-y-1 hover:shadow-[8px_10px_0_0_#0a0a0a]"
            >
              <div className="flex items-start justify-between">
                <span className="font-mono text-xs font-bold text-muted">{pillar.number}</span>
                <span
                  className={`border-2 border-ink px-2 py-0.5 font-mono text-[10px] font-black uppercase tracking-widest ${pillar.accent}`}
                >
                  {pillar.tag}
                </span>
              </div>
              <h3 className="mt-6 text-2xl font-black tracking-tight">{pillar.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{pillar.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ComponentIndex() {
  return (
    <section id="components" className="border-b-4 border-ink bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          kicker="Component index"
          title="Fifteen pieces, all animated"
          body="v1 scope. Each entry ships with typed props, a theme-aware style, and reduced-motion support."
        />

        <div className="space-y-12">
          {groups.map((group) => (
            <div key={group.id}>
              <div className="mb-5 flex flex-wrap items-end justify-between gap-2 border-b-2 border-ink pb-2">
                <h3 className="text-xl font-black tracking-tight">
                  <span className="mr-2 font-mono text-sm text-muted">Group {group.id}</span>
                  {group.title}
                </h3>
                <p className="font-mono text-[11px] uppercase tracking-widest text-muted">
                  {group.blurb}
                </p>
              </div>

              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {group.items.map((item, index) => (
                  <li
                    key={item.name}
                    className="group flex items-start gap-3 border-2 border-ink bg-paper p-4 transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_0_#0a0a0a]"
                  >
                    <span
                      className={`mt-0.5 grid h-8 w-8 shrink-0 place-items-center border-2 border-ink font-mono text-xs font-black ${accents[index % accents.length]}`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>
                      <span className="block font-mono text-sm font-bold">{item.name}</span>
                      <span className="mt-1 block text-[13px] leading-snug text-muted">
                        {item.note}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Themes() {
  return (
    <section id="themes" className="border-b-4 border-ink py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          kicker="Two looks"
          title="Pick a personality"
          body="Set data-theme on the root and every component follows. No second import."
        />

        <div className="grid gap-8 md:grid-cols-2">
          <article className="border-4 border-ink bg-paper shadow-[10px_10px_0_0_#0a0a0a]">
            <div className="flex items-center justify-between border-b-4 border-ink bg-ink px-4 py-2">
              <span className="font-mono text-xs font-black uppercase tracking-widest text-paper">
                data-theme=&quot;bold&quot;
              </span>
              <span className="font-mono text-[10px] uppercase tracking-widest text-lime">01</span>
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-black tracking-tight">Lanka Brutal</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Warm saffron, thick ink borders, hard offset shadows, raw geometry. Made to be
                seen from across the room.
              </p>
              <div className="mt-5 flex gap-2">
                <span className="h-9 w-9 border-2 border-ink bg-saffron" />
                <span className="h-9 w-9 border-2 border-ink bg-pink" />
                <span className="h-9 w-9 border-2 border-ink bg-lime" />
                <span className="h-9 w-9 border-2 border-ink bg-ink" />
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <span className="border-2 border-ink bg-saffron px-5 py-2.5 text-sm font-black shadow-[4px_4px_0_0_#0a0a0a]">
                  Action
                </span>
                <span className="border-2 border-ink bg-white px-5 py-2.5 text-sm font-black">
                  Second
                </span>
              </div>
            </div>
          </article>

          <article className="rounded-none border-4 border-ink bg-white shadow-[10px_10px_0_0_#0a0a0a]">
            <div className="flex items-center justify-between border-b-4 border-ink bg-teal px-4 py-2">
              <span className="font-mono text-xs font-black uppercase tracking-widest">
                data-theme=&quot;clean&quot;
              </span>
              <span className="font-mono text-[10px] uppercase tracking-widest">02</span>
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-black tracking-tight">Clean</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Vibrant cyan teal, thin borders, soft depth, fluid shapes. Built for dashboards
                and product screens.
              </p>
              <div className="mt-5 flex gap-2">
                <span className="h-9 w-9 rounded-full bg-teal" />
                <span className="h-9 w-9 rounded-full bg-teal/60" />
                <span className="h-9 w-9 rounded-full bg-teal/30" />
                <span className="h-9 w-9 rounded-full border border-ink/10 bg-paper" />
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <span className="rounded-lg bg-teal px-5 py-2.5 text-sm font-semibold text-white shadow-sm">
                  Action
                </span>
                <span className="rounded-lg border border-ink/15 bg-white px-5 py-2.5 text-sm font-semibold">
                  Second
                </span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

function SinhalaSuite() {
  return (
    <section id="sinhala" className="sero-grid border-b-4 border-ink py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          kicker="Sri Lankan suite"
          title="Sinhala that never breaks"
          body="Complex conjuncts and vowel signs stay whole, because nothing is split by character."
        />

        <div className="grid gap-4 md:grid-cols-2">
          <div className="border-2 border-ink bg-white p-6 shadow-[6px_6px_0_0_#0a0a0a] md:col-span-2">
            <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted">
              SinhalaTextReveal
            </p>
            <p className="font-sinhala mt-3 text-3xl font-bold leading-relaxed sm:text-4xl">
              ශ්‍රී ලංකාවේ ව්‍යාපාර සඳහා තැනූ පළමු component library.
            </p>
            <p className="mt-3 text-sm text-muted">
              Split into graphemes with Intl.Segmenter, so ක්‍ර, ශ්‍රී and ශ්‍රී ලංකා animate as one
              unit.
            </p>
          </div>

          <div className="border-2 border-ink bg-saffron p-6 shadow-[6px_6px_0_0_#0a0a0a]">
            <p className="font-mono text-[10px] font-bold uppercase tracking-widest">
              SinglishInput
            </p>
            <p className="mt-3 font-mono text-lg font-bold">&quot;ayubowan&quot;</p>
            <p className="mt-1 text-center text-2xl" aria-hidden>
              ↓
            </p>
            <p className="font-sinhala mt-1 text-3xl font-bold">ආයුබෝවන්</p>
            <p className="mt-3 text-sm">Type phonetically. Get Sinhala Unicode as you type.</p>
          </div>

          <div className="border-2 border-ink bg-white p-6 shadow-[6px_6px_0_0_#0a0a0a]">
            <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted">
              NICValidator · LKRFormatter
            </p>
            <div className="mt-3 space-y-2">
              <div className="flex items-center justify-between border-2 border-ink bg-paper px-3 py-2">
                <span className="font-mono text-sm">199512345678</span>
                <span className="border-2 border-ink bg-lime px-2 py-0.5 text-[10px] font-black uppercase">
                  valid
                </span>
              </div>
              <div className="flex items-center justify-between border-2 border-ink bg-paper px-3 py-2">
                <span className="font-mono text-sm">රු. 12,500.00</span>
                <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
                  LKR
                </span>
              </div>
            </div>
            <p className="mt-3 text-sm text-muted">
              Old and new NIC formats, birth year, gender, +94 phone, and district select.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

const skillSnippet = `# Sero UI Coding Skill (v1.0.0)
## Core Rules
1. Use Tailwind CSS and Motion. Toggle with
   data-theme="bold" or data-theme="clean".
2. NEVER split Sinhala with .split("").
   Use <SinhalaTextReveal> or Intl.Segmenter.

## Component Signatures
- Button: variant "primary" | "secondary"
  | "brutalist" | "ghost", loading
- SinhalaTextReveal: text, variant "fade"
  | "spring-up", delay
- SinglishInput: label, onValueChange`;

function AgentSection() {
  return (
    <section id="agents" className="border-b-4 border-ink bg-ink py-16 text-paper lg:py-20">
      <div className="mx-auto grid max-w-6xl items-start gap-10 px-5 lg:grid-cols-2">
        <div>
          <p className="inline-block border-2 border-paper/30 bg-paper/10 px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-lime">
            Agent setup
          </p>
          <h2 className="mt-5 text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl">
            Your agent already knows the props.
          </h2>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-paper/70">
            One command writes the skill file, the project rules, and llms.txt. Claude Code,
            OpenCode, Cursor and Copilot then scaffold layouts from the real signatures — no
            copy-paste, no drift.
          </p>

          <ul className="mt-8 space-y-3">
            {[
              ".claude/skills/sero-ui/SKILL.md",
              "CLAUDE.md and AGENTS.md updated",
              "llms.txt at the project root",
            ].map((item) => (
              <li key={item} className="flex items-center gap-3">
                <span className="grid h-6 w-6 shrink-0 place-items-center border-2 border-paper bg-lime font-black text-ink">
                  ✓
                </span>
                <span className="font-mono text-sm text-paper/90">{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <CopyCommand
              command="npx sero-ui init"
              label="npx sero-ui init"
              className="shadow-[4px_4px_0_0_#ffb703]"
            />
          </div>
        </div>

        <div className="border-4 border-paper shadow-[10px_10px_0_0_#ffb703]">
          <div className="flex items-center justify-between border-b-4 border-paper bg-saffron px-3 py-2 text-ink">
            <span className="font-mono text-[11px] font-black uppercase tracking-widest">
              SKILL.md
            </span>
            <span className="font-mono text-[10px] font-bold uppercase tracking-widest">
              generated
            </span>
          </div>
          <pre className="overflow-x-auto bg-[#141414] p-4 font-mono text-[11px] leading-relaxed text-paper/85 sm:text-xs">
            <code>{skillSnippet}</code>
          </pre>
        </div>
      </div>
    </section>
  );
}

const steps = [
  {
    number: "01",
    title: "Install the package",
    body: "React, Motion, clsx and tailwind-merge go in with it.",
    code: "npm i @sero-ui/react motion clsx tailwind-merge",
  },
  {
    number: "02",
    title: "Run the CLI",
    body: "CSS variables, @source directives and agent files are written for you.",
    code: "npx sero-ui init",
  },
  {
    number: "03",
    title: "Pick a theme",
    body: "Add data-theme to the html tag and start building.",
    code: '<html data-theme="bold">',
  },
];

function Install() {
  return (
    <section id="install" className="border-b-4 border-ink py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          kicker="Install"
          title="Three steps, about a minute"
          body="Works with Next.js, Vite and any React 19 app that uses Tailwind CSS v4."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((step) => (
            <article key={step.number} className="border-2 border-ink bg-white p-6 shadow-[6px_6px_0_0_#0a0a0a]">
              <span className="grid h-10 w-10 place-items-center border-2 border-ink bg-saffron font-mono text-sm font-black">
                {step.number}
              </span>
              <h3 className="mt-5 text-xl font-black tracking-tight">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{step.body}</p>
              <p className="mt-4 overflow-x-auto border-2 border-ink bg-paper px-3 py-2 font-mono text-[11px] font-medium whitespace-nowrap">
                {step.code}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-4 border-ink bg-teal px-6 py-6 shadow-[8px_8px_0_0_#0a0a0a] sm:flex-row sm:items-center">
          <div>
            <p className="text-2xl font-black tracking-tight">Ready to build?</p>
            <p className="mt-1 text-sm font-medium">MIT licensed. Free forever. Sri Lankan by design.</p>
          </div>
          <a
            href="#components"
            className="border-2 border-ink bg-white px-6 py-3 text-sm font-black uppercase tracking-wide shadow-[5px_5px_0_0_#0a0a0a] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[7px_7px_0_0_#0a0a0a] active:translate-x-[5px] active:translate-y-[5px] active:shadow-none"
          >
            Explore components
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-ink py-12 text-paper">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-col justify-between gap-8 sm:flex-row">
          <div>
            <div className="flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center border-2 border-paper bg-saffron font-black text-ink">
                S
              </span>
              <span className="text-lg font-black tracking-tight">Sero UI</span>
            </div>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-paper/60">
              Animated React components with a Sri Lankan accent. Open source under MIT.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-10 gap-y-6">
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-paper/40">
                Library
              </p>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <a className="hover:text-saffron" href="#components">
                    Components
                  </a>
                </li>
                <li>
                  <a className="hover:text-saffron" href="#themes">
                    Themes
                  </a>
                </li>
                <li>
                  <a className="hover:text-saffron" href="#sinhala">
                    Sinhala suite
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-paper/40">
                Build
              </p>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <a className="hover:text-saffron" href="#agents">
                    Agent setup
                  </a>
                </li>
                <li>
                  <a className="hover:text-saffron" href="#install">
                    Installation
                  </a>
                </li>
                <li>
                  <a className="hover:text-saffron" href="#top">
                    Back to top
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 border-t-2 border-paper/15 pt-5 font-mono text-[11px] text-paper/50 sm:flex-row">
          <p>© 2026 Sero UI · MIT License</p>
          <p>Made in Sri Lanka · Next.js, Tailwind CSS and Motion</p>
        </div>
      </div>
    </footer>
  );
}

function SectionHeading({
  kicker,
  title,
  body,
}: {
  kicker: string;
  title: string;
  body: string;
}) {
  return (
    <div className="mb-10 max-w-2xl">
      <p className="inline-block border-2 border-ink bg-white px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-widest">
        {kicker}
      </p>
      <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight sm:text-4xl">
        {title}
      </h2>
      <p className="mt-3 text-base leading-relaxed text-muted">{body}</p>
    </div>
  );
}
