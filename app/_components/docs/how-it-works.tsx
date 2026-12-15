const STEPS = [
  {
    number: "01",
    title: "Install the package",
    body: "Everything it needs is installed with it.",
    command: "npm i @sero-ui/react",
  },
  {
    number: "02",
    title: "Run the CLI",
    body: "Agent files, CSS variables and source directives are written for you.",
    command: "npx sero-ui init",
  },
  {
    number: "03",
    title: "Let your agent build",
    body: "It reads SKILL.md, picks real props, and writes components with your theme.",
    command: '<Button variant="brutalist">',
  },
];

export function HowItWorks() {
  return (
    <ol className="mt-6 space-y-3">
      {STEPS.map((step) => (
        <li
          key={step.number}
          className="flex gap-4 border-2 border-ink bg-white p-5 shadow-[4px_4px_0_0_#0a0a0a]"
        >
          <span className="grid h-10 w-10 shrink-0 place-items-center border-2 border-ink bg-saffron font-mono text-sm font-black">
            {step.number}
          </span>
          <div className="min-w-0 flex-1">
            <h3 className="text-lg font-black tracking-tight">{step.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-muted">
              {step.body}
            </p>
            <div className="mt-3 overflow-hidden border-2 border-ink bg-[#141414]">
              <div className="flex items-center justify-between border-b border-paper/15 px-3 py-1.5">
                <span className="font-mono text-[9px] uppercase tracking-widest text-paper/40">
                  terminal
                </span>
                <span className="flex gap-1" aria-hidden>
                  <span className="h-1.5 w-1.5 rounded-full bg-paper/25" />
                  <span className="h-1.5 w-1.5 rounded-full bg-paper/25" />
                  <span className="h-1.5 w-1.5 rounded-full bg-lime/80" />
                </span>
              </div>
              <p className="overflow-x-auto px-3 py-2.5 font-mono text-[11px] leading-relaxed whitespace-nowrap text-paper/85">
                <span className="mr-1.5 text-lime">$</span>
                {step.command}
              </p>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
