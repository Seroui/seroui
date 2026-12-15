"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

const PROMPT = `# Checkout button

Build a checkout button with Sero UI.

- label: "Pay now"
- variant: brutalist
- show price`;

const COMMAND = "npx sero-ui init";

const TERMINAL_LINES = [
  "✓ wrote .claude/skills/sero-ui/SKILL.md",
  "✓ wrote AGENTS.md and llms.txt",
  '$ agent "build prompt.md"',
  "→ reading prompt.md",
  "→ reading SKILL.md",
  "✓ created CheckoutButton.tsx",
];

const PREVIEW_STEPS = 4;

function wait(ms: number) {
  return new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    (onChange) => {
      const query = window.matchMedia("(prefers-reduced-motion: reduce)");
      query.addEventListener("change", onChange);
      return () => query.removeEventListener("change", onChange);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}

function Cursor() {
  return (
    <span
      aria-hidden
      className="ml-0.5 inline-block h-3 w-1.5 animate-pulse bg-paper align-middle motion-reduce:animate-none"
    />
  );
}

export function InitDemo() {
  const [prompt, setPrompt] = useState("");
  const [command, setCommand] = useState("");
  const [lineCount, setLineCount] = useState(0);
  const [previewStep, setPreviewStep] = useState(0);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    let cancelled = false;

    async function loop() {
      await wait(0);
      if (cancelled) return;

      if (reduced) {
        setPrompt(PROMPT);
        setCommand(COMMAND);
        setLineCount(TERMINAL_LINES.length);
        setPreviewStep(PREVIEW_STEPS);
        return;
      }

      while (!cancelled) {
        setPrompt("");
        setCommand("");
        setLineCount(0);
        setPreviewStep(0);
        await wait(700);
        if (cancelled) return;

        for (let index = 1; index <= PROMPT.length; index += 1) {
          if (cancelled) return;
          setPrompt(PROMPT.slice(0, index));
          await wait(18);
        }

        await wait(450);
        if (cancelled) return;

        for (let index = 1; index <= COMMAND.length; index += 1) {
          if (cancelled) return;
          setCommand(COMMAND.slice(0, index));
          await wait(45);
        }

        await wait(300);
        if (cancelled) return;

        for (let index = 1; index <= TERMINAL_LINES.length; index += 1) {
          if (cancelled) return;
          setLineCount(index);
          await wait(index === 3 ? 550 : 360);
        }

        await wait(350);
        if (cancelled) return;

        for (let step = 1; step <= PREVIEW_STEPS; step += 1) {
          if (cancelled) return;
          setPreviewStep(step);
          await wait(420);
        }

        await wait(5000);
      }
    }

    void loop();
    return () => {
      cancelled = true;
    };
  }, [reduced]);

  const promptTyping = prompt.length < PROMPT.length;
  const commandTyping = !promptTyping && command.length < COMMAND.length;
  const show = (step: number) => previewStep >= step;

  return (
    <section
      id="demo"
      aria-label="Animated demo: a prompt file instructs Sero UI init and an agent builds a checkout button step by step"
      className="scroll-mt-24"
    >
      <div className="overflow-hidden border-4 border-ink bg-white shadow-[8px_8px_0_0_#0a0a0a]">
        <div className="flex items-center border-b-4 border-ink bg-paper px-4 py-2.5">
          <p className="font-mono text-[11px] font-bold uppercase tracking-widest">
            Prompt → component
          </p>
        </div>

        <div className="grid md:h-[440px] md:grid-cols-2">
          <div className="flex min-h-0 flex-col border-ink md:border-r-4">
            <div className="flex items-center justify-between border-b-2 border-paper/15 bg-[#141414] px-4 py-2">
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-paper/60">
                prompt.md
              </span>
              <span className="font-mono text-[9px] uppercase tracking-widest text-lime">
                {promptTyping ? "typing" : "saved"}
              </span>
            </div>

            <pre className="h-[150px] overflow-hidden whitespace-pre-wrap break-words bg-[#141414] p-4 font-mono text-[11px] leading-relaxed text-paper/85">
              <code>{prompt}</code>
              {promptTyping && <Cursor />}
            </pre>

            <div className="min-h-0 flex-1 overflow-hidden border-t-2 border-paper/15 bg-[#141414] px-4 py-3 font-mono text-[11px] leading-relaxed text-paper/85">
              <p className="mb-2 border-b-2 border-paper/10 pb-2 text-[9px] uppercase tracking-widest text-paper/40">
                terminal
              </p>
              <p className="break-all">
                <span className="text-lime">$</span> <span>{command}</span>
                {commandTyping && <Cursor />}
              </p>
              <ul className="mt-1.5 space-y-1">
                {TERMINAL_LINES.slice(0, lineCount).map((line) => (
                  <li
                    key={line}
                    className={`break-all ${
                      line.startsWith("✓") ? "text-lime" : "text-paper/60"
                    }`}
                  >
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex min-h-[320px] flex-col justify-center border-t-4 border-ink p-5 md:min-h-0 md:border-t-0">
            <div
              className={`transition-all duration-300 ${
                show(1)
                  ? "translate-y-0 opacity-100"
                  : "translate-y-2 opacity-0"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted">
                  CheckoutButton.tsx
                </p>
                <span className="border border-ink/30 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-widest">
                  brutalist
                </span>
              </div>
            </div>

            <div
              className={`mt-3 flex h-[190px] flex-col justify-center border-2 border-ink bg-paper p-5 transition-all duration-300 ${
                show(2)
                  ? "scale-100 opacity-100"
                  : "scale-[0.98] opacity-0"
              }`}
            >
              <div
                className={`transition-all duration-300 ${
                  show(3)
                    ? "translate-y-0 opacity-100"
                    : "translate-y-1 opacity-0"
                }`}
              >
                <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted">
                  Order total
                </p>
                <p className="mt-1 text-2xl font-black tracking-tight">
                  $24.00
                </p>
              </div>

              <div
                className={`mt-4 transition-all duration-300 ${
                  show(4)
                    ? "translate-y-0 scale-100 opacity-100"
                    : "translate-y-1 scale-95 opacity-0"
                }`}
              >
                <span className="inline-block border-2 border-ink bg-saffron px-5 py-2.5 text-sm font-black shadow-[4px_4px_0_0_#0a0a0a]">
                  Pay now
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <p className="sr-only">
        Animated demo: a prompt.md file asks for a checkout button. The agent
        runs sero-ui init, reads prompt.md and SKILL.md, then generates an
        English “Pay now” checkout button piece by piece. The animation loops
        automatically and is static when reduced motion is enabled.
      </p>
    </section>
  );
}
