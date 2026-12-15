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
            <p className="mt-3 overflow-x-auto border-2 border-ink bg-paper px-3 py-2 font-mono text-[11px] leading-relaxed whitespace-nowrap">
              <span className="mr-1.5 text-muted">$</span>
              {step.command}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}
