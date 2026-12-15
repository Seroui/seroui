"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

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

const TYPE_MS = 32;
const STEP_GAP_MS = 260;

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

function useInView<T extends Element>() {
  const [inView, setInView] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

  const ref = useCallback((node: T | null) => {
    observerRef.current?.disconnect();
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(node);
    observerRef.current = observer;
  }, []);

  useEffect(() => () => observerRef.current?.disconnect(), []);

  return { ref, inView };
}

export function HowItWorks() {
  const [typed, setTyped] = useState<string[]>(() => STEPS.map(() => ""));
  const [active, setActive] = useState(-1);
  const reduced = usePrefersReducedMotion();
  const { ref, inView } = useInView<HTMLOListElement>();

  useEffect(() => {
    if (!inView || reduced) return;

    let cancelled = false;

    async function run() {
      await wait(250);
      for (let step = 0; step < STEPS.length; step += 1) {
        if (cancelled) return;
        setActive(step);
        const command = STEPS[step].command;
        for (let index = 1; index <= command.length; index += 1) {
          if (cancelled) return;
          setTyped((current) => {
            const next = [...current];
            next[step] = command.slice(0, index);
            return next;
          });
          await wait(TYPE_MS);
        }
        await wait(STEP_GAP_MS);
      }
      if (!cancelled) setActive(STEPS.length);
    }

    void run();
    return () => {
      cancelled = true;
    };
  }, [inView, reduced]);

  const shownTyped = reduced ? STEPS.map((step) => step.command) : typed;
  const shownActive = reduced ? STEPS.length : active;

  return (
    <ol ref={ref} className="mt-6 space-y-3">
      {STEPS.map((step, index) => {
        const isActive = shownActive === index;
        const isDone = shownActive > index;
        const text = shownTyped[index];

        return (
          <li
            key={step.number}
            className={`flex gap-4 border-2 border-ink bg-white p-5 shadow-[4px_4px_0_0_#0a0a0a] transition-opacity duration-300 ${
              isActive || isDone ? "opacity-100" : "opacity-70"
            }`}
          >
            <span
              className={`grid h-10 w-10 shrink-0 place-items-center border-2 border-ink font-mono text-sm font-black transition-colors duration-300 ${
                isDone ? "bg-lime" : "bg-saffron"
              }`}
            >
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
                <p className="flex items-baseline overflow-x-auto px-3 py-2.5 font-mono text-[11px] leading-relaxed whitespace-nowrap text-paper/85">
                  <span className="mr-1.5 text-lime">$</span>
                  <span>{text}</span>
                  {isActive && (
                    <span
                      aria-hidden
                      className="ml-0.5 inline-block h-3 w-1.5 animate-pulse bg-paper align-middle motion-reduce:animate-none"
                    />
                  )}
                  {!text && !isActive && (
                    <span className="text-paper/30" aria-hidden>
                      waiting…
                    </span>
                  )}
                </p>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
