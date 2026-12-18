"use client";

import { Fragment, useState, useSyncExternalStore } from "react";
import { RotateCcw } from "lucide-react";
import { transliteratePhonetic } from "@/lib/sero/l10n";
import { SriLankaFlag } from "./sri-lanka-flag";

type ScriptKey = "si" | "en" | "ta";

type FontOption = {
  key: string;
  label: string;
  family: string;
  category: string;
  source: "Google Fonts" | "Local TTF";
  utility: string;
  className: string;
  multiWeight: boolean;
};

const SCRIPTS: Record<
  ScriptKey,
  {
    key: ScriptKey;
    label: string;
    englishName: string;
    sentence: string;
    sample: string;
    placeholder: string;
    fonts: FontOption[];
  }
> = {
    si: {
      key: "si",
    label: "සිංහල",
    englishName: "Sinhala",
    sentence: "ඔබේ ඇණවුම අද නොමිලේ ගෙන්වා ගන්න.",
    sample: "ශ්‍රී ලංකාව",
    placeholder: 'Type Singlish (e.g. "ayubowan sri lanka") or paste Sinhala...',
    fonts: [
      {
        key: "warna",
        label: "WARNA",
        family: "WARNA (ICTA · Default)",
        category: "Default Sinhala",
        source: "Local TTF",
        utility: "font-sinhala",
        className: "font-sinhala-warna",
        multiWeight: false,
      },
      {
        key: "noto-sans-si",
        label: "Noto Sans",
        family: "Noto Sans Sinhala",
        category: "UI Sans",
        source: "Google Fonts",
        utility: "font-sinhala-noto",
        className: "font-sinhala-noto",
        multiWeight: true,
      },
      {
        key: "noto-serif-si",
        label: "Noto Serif",
        family: "Noto Serif Sinhala",
        category: "Editorial Serif",
        source: "Google Fonts",
        utility: "font-sinhala-serif",
        className: "font-sinhala-serif",
        multiWeight: true,
      },
      {
        key: "gemunu",
        label: "Gemunu Libre",
        family: "Gemunu Libre",
        category: "Squarish Display",
        source: "Google Fonts",
        utility: "font-sinhala-display",
        className: "font-sinhala-display",
        multiWeight: true,
      },
      {
        key: "abhaya",
        label: "Abhaya Libre",
        family: "Abhaya Libre",
        category: "Book Serif",
        source: "Google Fonts",
        utility: "font-sinhala-abhaya",
        className: "font-sinhala-abhaya",
        multiWeight: true,
      },
      {
        key: "yaldevi",
        label: "Yaldevi",
        family: "Yaldevi",
        category: "Condensed",
        source: "Google Fonts",
        utility: "font-sinhala-yaldevi",
        className: "font-sinhala-yaldevi",
        multiWeight: true,
      },
      {
        key: "stick-no-bills",
        label: "Stick No Bills",
        family: "Stick No Bills",
        category: "Galle Stencil",
        source: "Google Fonts",
        utility: "font-sinhala-stencil",
        className: "font-sinhala-stencil",
        multiWeight: true,
      },
      {
        key: "maname",
        label: "Maname",
        family: "Maname",
        category: "Literary Serif",
        source: "Google Fonts",
        utility: "font-sinhala-maname",
        className: "font-sinhala-maname",
        multiWeight: false,
      },
      {
        key: "google-sans-si",
        label: "Google Sans",
        family: "Google Sans",
        category: "Geometric Sans",
        source: "Google Fonts",
        utility: "font-sinhala-google",
        className: "font-sinhala-google",
        multiWeight: true,
      },
      {
        key: "af-sandarenu",
        label: "AF Sandarenu",
        family: "AF Sandarenu",
        category: "Akuru Display",
        source: "Local TTF",
        utility: "font-sinhala-sandarenu",
        className: "font-sinhala-sandarenu",
        multiWeight: false,
      },
    ],
  },
  en: {
    key: "en",
    label: "English",
    englishName: "English",
    sentence: "Get your order delivered free today.",
    sample: "Sri Lanka",
    placeholder: "Type custom English text...",
    fonts: [
      {
        key: "sans-en",
        label: "UI Sans",
        family: "System Sans",
        category: "UI Sans",
        source: "Google Fonts",
        utility: "font-sans",
        className: "font-sans",
        multiWeight: true,
      },
      {
        key: "google-sans-en",
        label: "Google Sans",
        family: "Google Sans",
        category: "Geometric Sans",
        source: "Google Fonts",
        utility: "font-sinhala-google",
        className: "font-sinhala-google",
        multiWeight: true,
      },
      {
        key: "noto-sans-en",
        label: "Noto Sans",
        family: "Noto Sans",
        category: "Humanist Sans",
        source: "Google Fonts",
        utility: "font-sinhala",
        className: "font-sinhala",
        multiWeight: true,
      },
      {
        key: "serif-en",
        label: "Editorial Serif",
        family: "Noto Serif",
        category: "Editorial Serif",
        source: "Google Fonts",
        utility: "font-sinhala-serif",
        className: "font-sinhala-serif",
        multiWeight: true,
      },
      {
        key: "abhaya-en",
        label: "Abhaya Libre",
        family: "Abhaya Libre",
        category: "Book Serif",
        source: "Google Fonts",
        utility: "font-sinhala-abhaya",
        className: "font-sinhala-abhaya",
        multiWeight: true,
      },
      {
        key: "gemunu-en",
        label: "Gemunu Libre",
        family: "Gemunu Libre",
        category: "Squarish Display",
        source: "Google Fonts",
        utility: "font-sinhala-display",
        className: "font-sinhala-display",
        multiWeight: true,
      },
      {
        key: "stencil-en",
        label: "Stick No Bills",
        family: "Stick No Bills",
        category: "Galle Stencil",
        source: "Google Fonts",
        utility: "font-sinhala-stencil",
        className: "font-sinhala-stencil",
        multiWeight: true,
      },
      {
        key: "mono-en",
        label: "JetBrains Mono",
        family: "Monospace",
        category: "Monospace",
        source: "Google Fonts",
        utility: "font-mono",
        className: "font-mono",
        multiWeight: true,
      },
    ],
  },
  ta: {
    key: "ta",
    label: "தமிழ்",
    englishName: "Tamil",
    sentence: "உங்கள் ஆர்டரை இன்று இலவசமாகப் பெறுங்கள்.",
    sample: "ஸ்ரீ லங்கா",
    placeholder: 'Type Tanglish (e.g. "vanakkam ilankai") or paste Tamil...',
    fonts: [
      {
        key: "noto-sans-ta",
        label: "Noto Sans",
        family: "Noto Sans Tamil",
        category: "UI Sans",
        source: "Google Fonts",
        utility: "font-tamil",
        className: "font-tamil",
        multiWeight: true,
      },
      {
        key: "noto-serif-ta",
        label: "Noto Serif",
        family: "Noto Serif Tamil",
        category: "Editorial Serif",
        source: "Google Fonts",
        utility: "font-tamil-serif",
        className: "font-tamil-serif",
        multiWeight: true,
      },
      {
        key: "baloo-thambi",
        label: "Baloo Thambi 2",
        family: "Baloo Thambi 2",
        category: "Rounded Display",
        source: "Google Fonts",
        utility: "font-tamil-display",
        className: "font-tamil-display",
        multiWeight: true,
      },
      {
        key: "anek-tamil",
        label: "Anek Tamil",
        family: "Anek Tamil",
        category: "Modern UI Sans",
        source: "Google Fonts",
        utility: "font-tamil-anek",
        className: "font-tamil-anek",
        multiWeight: true,
      },
      {
        key: "catamaran",
        label: "Catamaran",
        family: "Catamaran",
        category: "Humanist Sans",
        source: "Google Fonts",
        utility: "font-tamil-catamaran",
        className: "font-tamil-catamaran",
        multiWeight: true,
      },
      {
        key: "arima",
        label: "Arima",
        family: "Arima",
        category: "Calligraphic",
        source: "Google Fonts",
        utility: "font-tamil-arima",
        className: "font-tamil-arima",
        multiWeight: true,
      },
      {
        key: "kavivanar",
        label: "Kavivanar",
        family: "Kavivanar",
        category: "Handwritten",
        source: "Google Fonts",
        utility: "font-tamil-kavivanar",
        className: "font-tamil-kavivanar",
        multiWeight: false,
      },
      {
        key: "google-sans-ta",
        label: "Google Sans",
        family: "Google Sans",
        category: "Geometric Sans",
        source: "Google Fonts",
        utility: "font-tamil-google",
        className: "font-tamil-google",
        multiWeight: true,
      },
    ],
  },
};

const WEIGHTS = [
  { label: "Regular · 400", className: "font-normal" },
  { label: "Medium · 500", className: "font-medium" },
  { label: "Bold · 700", className: "font-bold" },
];

const SINGLE_WEIGHT_SCALES = [
  { label: "Body · 18px", className: "font-normal text-lg" },
  { label: "Subhead · 22px", className: "font-normal text-[22px]" },
  { label: "Display · 28px", className: "font-normal text-[28px]" },
];

function splitGraphemes(value: string, locale: ScriptKey) {
  try {
    const segmenter = new Intl.Segmenter(locale, { granularity: "grapheme" });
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
  locale,
  renderKey,
}: {
  text: string;
  locale: ScriptKey;
  renderKey: string;
}) {
  const words = text.split(" ").map((word) => splitGraphemes(word, locale));
  const offsets = words.map((_, wordIndex) =>
    words.slice(0, wordIndex).reduce((total, word) => total + word.length, 0),
  );

  return (
    <>
      {words.map((letters, wordIndex) => (
        <Fragment key={`${renderKey}-w-${wordIndex}`}>
          <span className="inline-block whitespace-nowrap">
            {letters.map((letter, letterIndex) => (
              <span
                key={`${renderKey}-${wordIndex}-${letterIndex}`}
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
  const [script, setScript] = useState<ScriptKey>("si");
  const [selectedFontByScript, setSelectedFontByScript] = useState<
    Record<ScriptKey, string>
  >({
    si: SCRIPTS.si.fonts[0].key,
    en: SCRIPTS.en.fonts[0].key,
    ta: SCRIPTS.ta.fonts[0].key,
  });
  const [customText, setCustomText] = useState<Record<ScriptKey, string>>({
    si: "",
    en: "",
    ta: "",
  });
  const [replayCount, setReplayCount] = useState(0);
  const reduced = usePrefersReducedMotion();

  const currentScript = SCRIPTS[script];
  const activeKey = selectedFontByScript[script];
  const active =
    currentScript.fonts.find((option) => option.key === activeKey) ??
    currentScript.fonts[0];

  const rawCustom = customText[script].trim();
  const displaySentence = rawCustom
    ? script === "en"
      ? rawCustom
      : transliteratePhonetic(rawCustom, script)
    : currentScript.sentence;

  const chooseFont = (fontKey: string) => {
    setSelectedFontByScript((prev) => ({ ...prev, [script]: fontKey }));
  };

  return (
    <div className="border-2 border-ink bg-white shadow-[6px_6px_0_0_#0a0a0a]">
      {/* Top Bar: Title + Script Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-ink px-5 py-3">
        <div className="flex items-center gap-2">
          <SriLankaFlag className="h-4 w-7 shrink-0" />
          <p className="font-mono text-[10px] font-bold uppercase tracking-widest">
            Sinhala, English &amp; Tamil type
          </p>
          <span className="border border-ink/30 bg-paper px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-muted">
            {currentScript.fonts.length} fonts
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div
            role="group"
            aria-label="Script"
            className="flex border-2 border-ink"
          >
            {(["si", "en", "ta"] as const).map((key) => (
              <button
                key={key}
                type="button"
                lang={key}
                onClick={() => setScript(key)}
                aria-pressed={script === key}
                className={`px-3 py-1 text-xs font-bold transition ${
                  script === key
                    ? "bg-saffron text-ink"
                    : "bg-white text-ink hover:bg-paper"
                } ${key !== "si" ? "border-l-2 border-ink" : ""}`}
              >
                {SCRIPTS[key].label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setReplayCount((c) => c + 1)}
            aria-label="Replay grapheme animation"
            title="Replay animation"
            className="grid h-8 w-8 place-items-center border-2 border-ink bg-white text-ink transition hover:bg-paper active:translate-x-[1px] active:translate-y-[1px]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Font Variation Picker */}
      <div
        role="group"
        aria-label={`${currentScript.englishName} font variations`}
        className="flex flex-wrap gap-1.5 border-b-2 border-ink bg-white px-5 py-3"
      >
        {currentScript.fonts.map((option) => {
          const isSelected = option.key === active.key;
          return (
            <button
              key={option.key}
              type="button"
              onClick={() => chooseFont(option.key)}
              aria-pressed={isSelected}
              className={`inline-flex items-center gap-1.5 border-2 border-ink px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider transition ${
                isSelected
                  ? "bg-ink text-paper shadow-[2px_2px_0_0_#ffb703]"
                  : "bg-white text-ink hover:bg-paper"
              }`}
            >
              <span>{option.label}</span>
              {option.source === "Local TTF" && (
                <span
                  className={`px-1 py-0.2 text-[8px] font-black ${
                    isSelected
                      ? "bg-saffron text-ink"
                      : "bg-lime text-ink"
                  }`}
                >
                  TTF
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Live Specimen Stage */}
      <div className="bg-paper px-5 py-6">
        <p
          lang={script}
          className={`${active.className} ${
            active.multiWeight ? "font-bold" : "font-normal"
          } text-2xl leading-[1.7] sm:text-3xl`}
        >
          {reduced ? (
            displaySentence
          ) : (
            <AnimatedGraphemes
              text={displaySentence}
              locale={script}
              renderKey={`${script}-${active.key}-${replayCount}`}
            />
          )}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <input
            type="text"
            value={customText[script]}
            onChange={(e) =>
              setCustomText((prev) => ({ ...prev, [script]: e.target.value }))
            }
            placeholder={currentScript.placeholder}
            aria-label={`Type phonetic ${currentScript.englishName} text`}
            className="min-w-[200px] flex-1 border-2 border-ink bg-white px-3 py-1.5 font-sans text-sm text-ink placeholder:text-muted/70"
          />
          {customText[script] && (
            <button
              type="button"
              onClick={() =>
                setCustomText((prev) => ({ ...prev, [script]: "" }))
              }
              className="border-2 border-ink bg-white px-2.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider hover:bg-saffron"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Weight / Scale Strip */}
      <dl className="grid gap-4 border-t-2 border-ink px-5 py-4 sm:grid-cols-3">
        {active.multiWeight
          ? WEIGHTS.map((weight) => (
              <div key={weight.label}>
                <dt className="font-mono text-[9px] font-bold uppercase tracking-widest text-muted">
                  {weight.label}
                </dt>
                <dd
                  lang={script}
                  className={`${active.className} ${weight.className} mt-1 text-lg leading-[1.65]`}
                >
                  {currentScript.sample}
                </dd>
              </div>
            ))
          : SINGLE_WEIGHT_SCALES.map((scale) => (
              <div key={scale.label}>
                <dt className="font-mono text-[9px] font-bold uppercase tracking-widest text-muted">
                  {scale.label}
                </dt>
                <dd
                  lang={script}
                  className={`${active.className} ${scale.className} mt-1 leading-[1.65]`}
                >
                  {currentScript.sample}
                </dd>
              </div>
            ))}
      </dl>

      {/* Active Font Metadata Footer */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t-2 border-ink bg-white px-5 py-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="border-2 border-ink bg-saffron px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-widest text-ink">
            {active.family}
          </span>
          <span className="border-2 border-ink bg-paper px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-widest text-ink">
            {active.category}
          </span>
          <span className="border-2 border-ink bg-white px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-widest text-muted">
            {active.source}
          </span>
        </div>
        <code className="border border-ink/25 bg-paper px-2 py-0.5 font-mono text-[10px] font-bold text-ink">
          .{active.utility}
        </code>
      </div>

      <p className="sr-only" aria-live="polite">
        {currentScript.englishName} — {active.family} ({active.category}) specimen
      </p>
    </div>
  );
}
