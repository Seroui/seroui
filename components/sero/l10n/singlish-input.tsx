"use client";

import { useState } from "react";
import { Check, Copy, X } from "lucide-react";
import {
  transliteratePhonetic,
  type TransliterationMode,
} from "@/lib/sero/l10n";

const MODE_META: Record<
  TransliterationMode,
  { badge: string; placeholder: string; hint: string }
> = {
  si: {
    badge: "සිං",
    placeholder: 'Type Singlish, e.g. "ayubowan sri lanka"',
    hint: "Phonetic Singlish → Sinhala Unicode",
  },
  ta: {
    badge: "த",
    placeholder: 'Type Tanglish, e.g. "vanakkam ilankai"',
    hint: "Phonetic Tanglish → Tamil Unicode",
  },
  en: {
    badge: "EN",
    placeholder: "Direct English input",
    hint: "Direct Latin text",
  },
};

export function SinglishInput({
  label,
  defaultMode = "si",
  value,
  onValueChange,
  onUnicodeChange,
  showModeToggle = true,
  className = "",
}: {
  label?: string;
  defaultMode?: TransliterationMode;
  value?: string;
  onValueChange?: (raw: string) => void;
  onUnicodeChange?: (unicode: string) => void;
  showModeToggle?: boolean;
  className?: string;
}) {
  const [mode, setMode] = useState<TransliterationMode>(defaultMode);
  const [internalRaw, setInternalRaw] = useState("");
  const [copied, setCopied] = useState(false);

  const raw = value ?? internalRaw;
  const unicode = transliteratePhonetic(raw, mode);

  const handleChange = (nextRaw: string) => {
    if (value === undefined) setInternalRaw(nextRaw);
    onValueChange?.(nextRaw);
    onUnicodeChange?.(transliteratePhonetic(nextRaw, mode));
  };

  const handleModeChange = (nextMode: TransliterationMode) => {
    setMode(nextMode);
    onUnicodeChange?.(transliteratePhonetic(raw, nextMode));
  };

  const handleCopy = async () => {
    if (!unicode) return;
    await navigator.clipboard.writeText(unicode);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const meta = MODE_META[mode];

  return (
    <div className={`space-y-2 ${className}`}>
      {(label || showModeToggle) && (
        <div className="flex flex-wrap items-center justify-between gap-2">
          {label && (
            <label
              style={{ color: "var(--sero-fg-primary)" }}
              className="text-xs font-bold tracking-tight"
            >
              {label}
            </label>
          )}
          {showModeToggle && (
            <div
              role="group"
              aria-label="Transliteration mode"
              style={{
                borderWidth: "var(--sero-border-width)",
                borderColor: "var(--sero-border-color)",
                borderRadius: "var(--sero-radius-control)",
                backgroundColor: "var(--sero-bg-subtle)",
              }}
              className="inline-flex border p-0.5"
            >
              {(["si", "ta", "en"] as const).map((mKey) => {
                const active = mode === mKey;
                return (
                  <button
                    key={mKey}
                    type="button"
                    lang={mKey}
                    aria-pressed={active}
                    onClick={() => handleModeChange(mKey)}
                    style={
                      active
                        ? {
                            backgroundColor: "var(--sero-accent)",
                            color: "var(--sero-accent-fg)",
                            borderRadius:
                              "max(0px, calc(var(--sero-radius-control) - 3px))",
                          }
                        : { color: "var(--sero-fg-primary)" }
                    }
                    className="px-2.5 py-0.5 text-xs font-bold transition"
                  >
                    {MODE_META[mKey].badge}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      <div
        style={{
          borderWidth: "var(--sero-border-width)",
          borderColor: "var(--sero-border-color)",
          borderRadius: "var(--sero-radius-control)",
          backgroundColor: "var(--sero-bg-surface)",
          boxShadow: "var(--sero-shadow-control)",
        }}
        className="flex items-center gap-2 border px-3 py-2"
      >
        <input
          type="text"
          value={raw}
          onChange={(e) => handleChange(e.target.value)}
          placeholder={meta.placeholder}
          aria-label={label ?? "Singlish or Tanglish phonetic input"}
          style={{ color: "var(--sero-fg-primary)" }}
          className="min-w-0 flex-1 bg-transparent text-sm font-medium outline-none placeholder:opacity-55"
        />
        {raw && (
          <button
            type="button"
            onClick={() => handleChange("")}
            aria-label="Clear input"
            style={{ color: "var(--sero-fg-muted)" }}
            className="grid h-7 w-7 shrink-0 place-items-center transition hover:opacity-80"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Live Unicode Output Bar */}
      <div
        style={{
          borderWidth: "var(--sero-border-width)",
          borderColor: "var(--sero-border-color)",
          borderRadius: "var(--sero-radius-control)",
          backgroundColor: "var(--sero-bg-subtle)",
        }}
        className="flex items-center justify-between gap-3 border px-3.5 py-2.5"
      >
        <div className="min-w-0 flex-1">
          <p
            style={{ color: "var(--sero-fg-muted)" }}
            className="font-mono text-[10px] font-bold uppercase tracking-wider"
          >
            {meta.hint}
          </p>
          <p
            lang={mode}
            aria-live="polite"
            style={{ color: "var(--sero-fg-primary)" }}
            className="mt-1 min-h-7 break-words text-lg font-bold leading-[1.7]"
          >
            {unicode || (
              <span style={{ color: "var(--sero-fg-muted)" }} className="text-sm font-normal opacity-70">
                —
              </span>
            )}
          </p>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          disabled={!unicode}
          aria-label="Copy Unicode output"
          style={{
            borderWidth: "var(--sero-border-width)",
            borderColor: "var(--sero-border-color)",
            borderRadius: "var(--sero-radius-control)",
            backgroundColor: "var(--sero-accent)",
            color: "var(--sero-accent-fg)",
            boxShadow: "var(--sero-shadow-accent)",
          }}
          className="inline-flex min-h-9 shrink-0 items-center gap-1.5 border px-2.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider transition disabled:opacity-40"
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
    </div>
  );
}
