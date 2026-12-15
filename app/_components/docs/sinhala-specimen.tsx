"use client";

import { Fragment, useState, useSyncExternalStore } from "react";
import { SriLankaFlag } from "./sri-lanka-flag";

type FaceKey = "sans" | "serif" | "display";

const FACES: {
  key: FaceKey;
  label: string;
  family: string;
  className: string;
}[] = [
  {
    key: "sans",
    label: "Sans",
    family: "Noto Sans Sinhala",
    className: "font-sinhala",
  },
  {
    key: "serif",
    label: "Serif",
    family: "Noto Serif Sinhala",
    className: "font-sinhala-serif",
  },
  {
    key: "display",
    label: "Display",
    family: "Gemunu Libre",
    className: "font-sinhala-display",
  },
];

const SENTENCE = "ශ්‍රී ලංකාවේ ව්‍යාපාර සඳහා නිර්මාණය කළ component library එක";

const WEIGHTS = [
  { label: "Regular", className: "font-normal" },
  { label: "Medium", className: "font-medium" },
  { label: "Bold", className: "font-bold" },
];

function splitGraphemes(value: string) {
  try {
    const segmenter = new Intl.Segmenter("si", { granularity: "grapheme" });
    const clusters: string[] = [];
    for (const part of segmenter.segment(value)) {
      const last = clusters[clusters.length - 1];
      if (last !== undefined && last.endsWith("\u200D")) {
        clusters[clusters.length - 1] = last + part.segment;
      } else {
        clusters.push(part.segment);
      }
    }
    return clusters;
  } catch {
    return Array.from(value);
  }
}

function AnimatedGraphemes({
  text,
  faceKey,
}: {
  text: string;
  faceKey: string;
}) {
  const words = text.split(" ").map((word) => splitGraphemes(word));
  const offsets = words.map((_, wordIndex) =>
    words.slice(0, wordIndex).reduce((total, word) => total + word.length, 0),
  );

  return (
    <>
      {words.map((letters, wordIndex) => (
        <Fragment key={`${faceKey}-w-${wordIndex}`}>
          <span className="inline-block whitespace-nowrap">
            {letters.map((letter, letterIndex) => (
              <span
                key={`${faceKey}-${wordIndex}-${letterIndex}`}
                className="sero-letter"
                style={{
                  animationDelay: `${(offsets[wordIndex] + letterIndex) * 16}ms`,
                }}
              >
                {letter}
              </span>
            ))}
          </span>
          {wordIndex < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </>
  );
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

export function SinhalaSpecimen() {
  const [face, setFace] = useState<FaceKey>("sans");
  const reduced = usePrefersReducedMotion();
  const active = FACES.find((option) => option.key === face) ?? FACES[0];

  return (
    <div className="border-2 border-ink bg-white shadow-[6px_6px_0_0_#0a0a0a]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-ink px-5 py-3">
        <div className="flex items-center gap-2">
          <SriLankaFlag className="h-4 w-7 shrink-0" />
          <p className="font-mono text-[10px] font-bold uppercase tracking-widest">
            Sinhala type
          </p>
        </div>
        <div
          role="group"
          aria-label="Sinhala typeface"
          className="flex border-2 border-ink"
        >
          {FACES.map((option) => (
            <button
              key={option.key}
              type="button"
              onClick={() => setFace(option.key)}
              aria-pressed={face === option.key}
              className={`px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-widest transition ${
                face === option.key
                  ? "bg-ink text-paper"
                  : "bg-white text-ink hover:bg-paper"
              } ${option.key !== "sans" ? "border-l-2 border-ink" : ""}`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-paper px-5 py-6">
        <p
          className={`${active.className} text-2xl font-bold leading-relaxed sm:text-3xl`}
        >
          {reduced ? (
            SENTENCE
          ) : (
            <AnimatedGraphemes text={SENTENCE} faceKey={face} />
          )}
        </p>
      </div>

      <dl className="grid gap-4 border-t-2 border-ink px-5 py-4 sm:grid-cols-3">
        {WEIGHTS.map((weight) => (
          <div key={weight.label}>
            <dt className="font-mono text-[9px] font-bold uppercase tracking-widest text-muted">
              {weight.label}
            </dt>
            <dd
              className={`${active.className} ${weight.className} mt-1 text-lg leading-snug`}
            >
              ශ්‍රී ලංකාව
            </dd>
          </div>
        ))}
      </dl>

      <div className="flex flex-wrap items-center gap-2 border-t-2 border-ink px-5 py-3">
        {FACES.map((option) => (
          <span
            key={option.family}
            className={`border-2 border-ink px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-widest transition ${
              option.key === face ? "bg-saffron text-ink" : "bg-white text-muted"
            }`}
          >
            {option.family}
          </span>
        ))}
      </div>

      <p className="sr-only" aria-live="polite">
        {active.family} specimen
      </p>
    </div>
  );
}
