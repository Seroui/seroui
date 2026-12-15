"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

const COMMAND = "npx sero-ui init";
const FILES = [
  ".claude/skills/sero-ui/SKILL.md",
  "AGENTS.md",
  "llms.txt",
];

const AGENT_CODE = `import { Button, LKRFormatter } from "@sero-ui/react";

<Button variant="brutalist">ගෙවන්න</Button>
<LKRFormatter value={1500} />`;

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

export function InitDemo() {
  const [run, setRun] = useState(0);
  const [step, setStep] = useState(0);
  const [typed, setTyped] = useState("");
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    let cancelled = false;

    async function play() {
      await wait(0);
      if (cancelled) return;

      if (reduced) {
        setTyped(COMMAND);
        setStep(6);
        return;
      }

      setTyped("");
      setStep(0);
      await wait(450);
      if (cancelled) return;

      for (let index = 1; index <= COMMAND.length; index += 1) {
        if (cancelled) return;
        setTyped(COMMAND.slice(0, index));
        await wait(45);
      }

      await wait(300);
      if (cancelled) return;
      setStep(1);

      await wait(800);
      if (cancelled) return;
      setStep(2);

      await wait(1200);
      if (cancelled) return;
      setStep(3);

      await wait(1400);
      if (cancelled) return;
      setStep(4);

      await wait(900);
      if (cancelled) return;
      setStep(5);

      await wait(1500);
      if (cancelled) return;
      setStep(6);
    }

    void play();
    return () => {
      cancelled = true;
    };
  }, [run, reduced]);

  const filesVisible = step >= 2;
  const agentVisible = step >= 3;
  const previewVisible = step >= 4;
  const clean = step >= 5;

  return (
    <section
      id="demo"
      aria-label="Animated demo: npx sero-ui init writes agent files and builds a component"
      className="scroll-mt-24"
    >
      <div className="overflow-hidden border-4 border-ink bg-white shadow-[8px_8px_0_0_#0a0a0a]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b-4 border-ink bg-paper px-4 py-2.5">
          <p className="font-mono text-[11px] font-bold uppercase tracking-widest">
            {COMMAND}
          </p>
          <button
            type="button"
            onClick={() => setRun((value) => value + 1)}
            className="border-2 border-ink bg-white px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-widest transition hover:bg-paper active:translate-x-[1px] active:translate-y-[1px]"
          >
            ↻ Replay
          </button>
        </div>

        <div className="grid md:grid-cols-2">
          <div className="min-h-[240px] bg-ink p-4 font-mono text-[12px] leading-relaxed text-paper/85 sm:text-[13px]">
            <p className="break-all">
              <span className="text-lime">$</span>{" "}
              <span>{typed}</span>
              {step === 0 && (
                <span
                  aria-hidden
                  className="ml-0.5 inline-block h-3.5 w-1.5 animate-pulse bg-paper align-middle motion-reduce:animate-none"
                />
              )}
            </p>

            <p
              className={`mt-4 text-lime transition-opacity duration-300 ${
                step >= 1 ? "opacity-100" : "opacity-0"
              }`}
            >
              ✓ wrote 3 agent files
            </p>

            <ul className="mt-2 space-y-1">
              {FILES.map((file, index) => (
                <li
                  key={file}
                  style={{ transitionDelay: filesVisible ? `${index * 120}ms` : "0ms" }}
                  className={`break-all text-paper/60 transition-all duration-300 ${
                    filesVisible
                      ? "translate-y-0 opacity-100"
                      : "translate-y-1 opacity-0"
                  }`}
                >
                  <span className="text-saffron">└</span> {file}
                </li>
              ))}
            </ul>

            <p
              className={`mt-4 text-paper/40 transition-opacity duration-300 ${
                step >= 6 ? "opacity-100" : "opacity-0"
              }`}
            >
              ready · replay anytime
            </p>
          </div>

          <div className="min-h-[240px] border-t-4 border-ink p-4 md:border-l-4 md:border-t-0">
            <div className="flex items-center justify-between gap-2">
              <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted">
                Agent
              </p>
              <span
                className={`border border-ink/30 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-widest transition-opacity duration-300 ${
                  agentVisible ? "opacity-100" : "opacity-0"
                }`}
              >
                reads SKILL.md
              </span>
            </div>

            <pre
              className={`mt-3 overflow-x-auto whitespace-pre-wrap break-words bg-paper p-3 font-mono text-[10.5px] leading-relaxed text-ink/80 transition-all duration-300 sm:text-[11px] ${
                agentVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-2 opacity-0"
              }`}
            >
              <code>{AGENT_CODE}</code>
            </pre>

            <div
              className={`mt-3 border-2 p-4 transition-all duration-300 ${
                previewVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-2 opacity-0"
              } ${clean ? "rounded-xl border-ink/10 shadow-sm" : "border-ink bg-paper"}`}
            >
              <p className="font-mono text-[9px] font-bold uppercase tracking-widest text-muted">
                preview.tsx
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <span
                  className={`inline-block text-sm transition-all duration-300 ${
                    clean
                      ? "rounded-lg bg-teal px-4 py-2 font-semibold text-white shadow-sm"
                      : "border-2 border-ink bg-saffron px-4 py-2 font-black shadow-[3px_3px_0_0_#0a0a0a]"
                  }`}
                >
                  ගෙවන්න
                </span>
                <span className="text-sm font-bold">රු. 1,500.00</span>
              </div>
              <p className="mt-2 font-mono text-[9px] uppercase tracking-widest text-muted">
                data-theme=&quot;{clean ? "clean" : "bold"}&quot;
              </p>
            </div>
          </div>
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {step >= 6
          ? "Demo complete. The init command wrote three agent files and the agent built a button and price formatter."
          : ""}
      </p>
    </section>
  );
}
