"use client";

import { Fragment } from "react";
import { motion as m } from "motion/react";
import { splitGraphemes, type SeroLocale } from "@/lib/sero/l10n";

export type IndicRevealVariant = "rise" | "blur" | "word";

export function IndicTextReveal({
  text,
  locale = "si",
  variant = "rise",
  staggerMs = 22,
  className = "",
}: {
  text: string;
  locale?: SeroLocale;
  variant?: IndicRevealVariant;
  staggerMs?: number;
  className?: string;
}) {
  const words = text.split(" ");

  if (variant === "word") {
    return (
      <span lang={locale} className={`inline-block ${className}`}>
        {words.map((word, wordIdx) => (
          <Fragment key={`${word}-${wordIdx}`}>
            <m.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: (wordIdx * staggerMs * 3) / 1000,
                duration: 0.38,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="inline-block whitespace-nowrap"
            >
              {word}
            </m.span>
            {wordIdx < words.length - 1 ? " " : null}
          </Fragment>
        ))}
      </span>
    );
  }

  const graphemeWords = words.map((word) => splitGraphemes(word, locale));
  const offsets = graphemeWords.map((_, wordIdx) =>
    graphemeWords
      .slice(0, wordIdx)
      .reduce((sum, clusters) => sum + clusters.length, 0),
  );

  return (
    <span lang={locale} className={`inline-block ${className}`}>
      {graphemeWords.map((clusters, wordIdx) => (
        <Fragment key={`w-${wordIdx}`}>
          <span className="inline-block whitespace-nowrap">
            {clusters.map((cluster, clusterIdx) => (
              <m.span
                key={`c-${wordIdx}-${clusterIdx}`}
                initial={
                  variant === "blur"
                    ? { opacity: 0, y: 8, filter: "blur(4px)" }
                    : { opacity: 0, y: "0.5em" }
                }
                animate={
                  variant === "blur"
                    ? { opacity: 1, y: 0, filter: "blur(0px)" }
                    : { opacity: 1, y: 0 }
                }
                transition={{
                  delay: ((offsets[wordIdx] + clusterIdx) * staggerMs) / 1000,
                  duration: 0.4,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block"
              >
                {cluster}
              </m.span>
            ))}
          </span>
          {wordIdx < graphemeWords.length - 1 ? " " : null}
        </Fragment>
      ))}
    </span>
  );
}
