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
  const [motion, setMotion] = useState(false);
  const reduced = usePrefersReducedMotion();
  const isBold = theme === "bold";
  const animating = motion && !reduced;

  return (
    <div className="border-2 border-ink bg-white p-5 shadow-[6px_6px_0_0_#0a0a0a]">
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted">
            data-theme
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
                onClick={() => setTheme(option)}
                aria-pressed={theme === option}
                className={`px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-widest transition ${
                  theme === option
                    ? "bg-ink text-paper"
                    : "bg-white text-ink hover:bg-paper"
                } ${option === "clean" ? "border-l-2 border-ink" : ""}`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted">
            motion
          </p>
          <div
            role="group"
            aria-label="Preview motion"
            className="flex border-2 border-ink"
          >
            {[
              { key: "off", label: "Off", value: false },
              { key: "on", label: "On", value: true },
            ].map((option) => (
              <button
                key={option.key}
                type="button"
                onClick={() => setMotion(option.value)}
                aria-pressed={motion === option.value}
                className={`px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-widest transition ${
                  motion === option.value
                    ? "bg-ink text-paper"
                    : "bg-white text-ink hover:bg-paper"
                } ${option.key === "on" ? "border-l-2 border-ink" : ""}`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div
        className={`mt-5 grid gap-4 border-2 p-5 transition-all duration-300 sm:grid-cols-2 ${
          isBold
            ? "border-ink bg-paper"
            : "rounded-2xl border-ink/10 bg-white shadow-sm"
        }`}
      >
        <div>
          <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted">
            Button
          </p>
          <span
            className={`mt-3 inline-block text-sm transition-all duration-300 ${
              isBold
                ? "border-2 border-ink bg-saffron px-5 py-2.5 font-black shadow-[4px_4px_0_0_#0a0a0a]"
                : "rounded-lg bg-teal px-5 py-2.5 font-semibold text-white shadow-sm"
            }`}
          >
            {animating
              ? Array.from(LABEL).map((char, index) => (
                  <span
                    key={`${char}-${index}`}
                    className="sero-letter"
                    style={{ animationDelay: `${index * 45}ms` }}
                  >
                    {char === " " ? "\u00A0" : char}
                  </span>
                ))
              : LABEL}
          </span>
        </div>

        <div>
          <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted">
            Price
          </p>
          <p
            className={`mt-3 text-xl tabular-nums transition-all duration-300 ${
              isBold ? "font-black" : "font-semibold text-ink/80"
            }`}
          >
            <PriceCounter animate={motion} reduced={reduced} />
          </p>
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {theme} theme preview, motion {motion ? "on" : "off"}
      </p>
    </div>
  );
}
