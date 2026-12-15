"use client";

import { useState } from "react";

type Theme = "bold" | "clean";

export function ThemePreview() {
  const [theme, setTheme] = useState<Theme>("bold");
  const isBold = theme === "bold";

  return (
    <div className="border-2 border-ink bg-white p-5 shadow-[6px_6px_0_0_#0a0a0a]">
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
            ගෙවන්න
          </span>
        </div>

        <div>
          <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted">
            LKRFormatter
          </p>
          <p
            className={`mt-3 text-xl transition-all duration-300 ${
              isBold ? "font-black" : "font-semibold text-ink/80"
            }`}
          >
            රු. 1,500.00
          </p>
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {theme} theme preview
      </p>
    </div>
  );
}
