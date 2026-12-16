"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

type Theme = "bold" | "clean";

const LABEL = "Pay now";
const PRICE = 24;
const COUNT_MS = 900;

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

function SlidersIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      className="h-3.5 w-3.5 fill-none stroke-current stroke-[1.5]"
      aria-hidden
    >
      <path d="M1.5 4.5h5M10.5 4.5h4M1.5 11.5h2M7.5 11.5h7" />
      <circle cx="8.5" cy="4.5" r="1.6" />
      <circle cx="5.5" cy="11.5" r="1.6" />
    </svg>
  );
}

function RadioDot() {
  return (
    <svg viewBox="0 0 12 12" className="h-3 w-3" aria-hidden>
      <circle
        cx="6"
        cy="6"
        r="4.6"
        className="fill-none stroke-current stroke-[1.4]"
      />
      <circle cx="6" cy="6" r="2" className="fill-current" />
    </svg>
  );
}

function SparkleIcon() {
  return (
    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 fill-current" aria-hidden>
      <path d="M7 1.5 8.2 5 11.7 6.2 8.2 7.4 7 10.9 5.8 7.4 2.3 6.2 5.8 5z" />
      <path d="M12.6 9.6 13.1 11.1 14.6 11.6 13.1 12.1 12.6 13.6 12.1 12.1 10.6 11.6 12.1 11.1z" />
    </svg>
  );
}

function MotionOffIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      className="h-3.5 w-3.5 fill-none stroke-current stroke-[1.4]"
      aria-hidden
    >
      <circle cx="8" cy="8" r="5.4" />
      <path d="M4.2 11.8 11.8 4.2" />
    </svg>
  );
}

function PriceCounter({
  animate,
  reduced,
}: {
  animate: boolean;
  reduced: boolean;
}) {
  const [value, setValue] = useState(animate ? 0 : PRICE);

  useEffect(() => {
    if (!animate || reduced) return;

    let frame = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / COUNT_MS);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(PRICE * eased);
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [animate, reduced]);

  const shown = animate && !reduced ? value : PRICE;

  return <>${shown.toFixed(2)}</>;
}

export function ThemePreview() {
  const [theme, setTheme] = useState<Theme>("bold");
  const [motion, setMotion] = useState(true);
  const [replayKey, setReplayKey] = useState(0);
  const reduced = usePrefersReducedMotion();
  const isBold = theme === "bold";
  const animating = motion && !reduced;

  const chooseTheme = (next: Theme) => {
    setTheme(next);
    setReplayKey((key) => key + 1);
  };

  const chooseMotion = (next: boolean) => {
    setMotion(next);
    setReplayKey((key) => key + 1);
  };

  return (
    <div className="border-2 border-ink bg-white shadow-[6px_6px_0_0_#0a0a0a]">
      <div className="flex items-center gap-2 border-b-2 border-ink px-5 py-3">
        <SlidersIcon />
        <p className="font-mono text-[10px] font-bold uppercase tracking-widest">
          Preview controls
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-3 px-5 py-4">
        <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted">
          Data-theme
        </p>
        <div
          role="group"
          aria-label="Preview theme"
          className="flex border-2 border-ink"
        >
          {(["bold", "clean"] as const).map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => chooseTheme(option)}
              aria-pressed={theme === option}
              className={`flex items-center gap-2 px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-widest transition ${
                theme === option
                  ? "bg-ink text-paper"
                  : "bg-white text-ink hover:bg-paper"
              } ${option === "clean" ? "border-l-2 border-ink" : ""}`}
            >
              <RadioDot />
              {option}
            </button>
          ))}
        </div>

        <p className="ml-auto font-mono text-[10px] font-bold uppercase tracking-widest text-muted">
          Motion
        </p>
        <span className="hidden text-xs text-muted sm:inline">Alternately</span>
        <div
          role="group"
          aria-label="Preview motion"
          className="flex border-2 border-ink"
        >
          {[
            { key: "on", label: "On", value: true, Icon: SparkleIcon },
            { key: "off", label: "Off", value: false, Icon: MotionOffIcon },
          ].map((option) => (
            <button
              key={option.key}
              type="button"
              onClick={() => chooseMotion(option.value)}
              aria-pressed={motion === option.value}
              className={`flex items-center gap-2 px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-widest transition ${
                motion === option.value
                  ? "bg-saffron text-ink"
                  : "bg-white text-muted hover:bg-paper"
              } ${option.key === "off" ? "border-l-2 border-ink" : ""}`}
            >
              <option.Icon />
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div
        data-theme={theme}
        style={{
          backgroundColor: "var(--sero-bg-canvas)",
          color: "var(--sero-fg-primary)",
        }}
        className="border-t-2 border-ink p-5 transition-colors duration-300"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p
            style={{ color: "var(--sero-fg-muted)" }}
            className="font-mono text-[10px] font-bold uppercase tracking-widest"
          >
            {isBold ? "Lanka Brutal · Bold" : "Ceylon Editorial · Clean"}
          </p>
          {!isBold && (
            <span className="rounded-full border border-[#b45309]/20 bg-[#b45309]/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wide text-[#92400e]">
              Warm Stone · Layered Depth
            </span>
          )}
        </div>

        <div
          style={{
            borderWidth: "var(--sero-border-width)",
            borderColor: "var(--sero-border-color)",
            borderRadius: "var(--sero-radius-card)",
            backgroundColor: "var(--sero-bg-surface)",
            boxShadow: "var(--sero-shadow-card)",
          }}
          className="mt-5 grid gap-5 border p-5 transition-all duration-300 sm:grid-cols-2"
        >
          <div>
            <p
              style={{ color: "var(--sero-fg-muted)" }}
              className="font-mono text-[10px] font-bold uppercase tracking-widest"
            >
              Button
            </p>
            <span
              style={{
                borderWidth: "var(--sero-border-width)",
                borderColor: isBold ? "var(--sero-border-color)" : "transparent",
                borderRadius: "var(--sero-radius-control)",
                backgroundColor: "var(--sero-accent)",
                color: "var(--sero-accent-fg)",
                boxShadow: "var(--sero-shadow-accent)",
              }}
              className={`mt-3 inline-flex items-center gap-2 border px-5 py-2.5 text-sm transition-all duration-300 ${
                isBold ? "font-black" : "font-semibold tracking-[-0.01em]"
              }`}
            >
              <span>
                {animating
                  ? Array.from(LABEL).map((char, index) => (
                      <span
                        key={`${replayKey}-${index}`}
                        className="sero-letter"
                        style={{ animationDelay: `${index * 45}ms` }}
                      >
                        {char === " " ? "\u00A0" : char}
                      </span>
                    ))
                  : LABEL}
              </span>
              <span aria-hidden>→</span>
            </span>
          </div>

          <div>
            <p
              style={{ color: "var(--sero-fg-muted)" }}
              className="font-mono text-[10px] font-bold uppercase tracking-widest"
            >
              Price
            </p>
            <p
              className={`mt-3 text-2xl tabular-nums transition-all duration-300 ${
                isBold ? "font-black" : "font-semibold tracking-tight"
              }`}
            >
              <PriceCounter
                key={replayKey}
                animate={motion}
                reduced={reduced}
              />
            </p>
          </div>
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {theme} theme preview, motion {motion ? "on" : "off"}
      </p>
    </div>
  );
}
