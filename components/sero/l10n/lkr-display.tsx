"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  formatLKR,
  parseLKRInput,
  type LKRSymbolStyle,
  type SeroLocale,
} from "@/lib/sero/l10n";
import { useSeroLocale } from "./locale-provider";

export function LKRDisplay({
  amount,
  locale: localeProp,
  symbol = "auto",
  decimals = 2,
  compact = false,
  animate = false,
  className = "",
}: {
  amount: number;
  locale?: SeroLocale;
  symbol?: LKRSymbolStyle;
  decimals?: number;
  compact?: boolean;
  animate?: boolean;
  className?: string;
}) {
  const ctx = useSeroLocale();
  const locale = localeProp ?? ctx.locale;
  const [shown, setShown] = useState(amount);
  const prevRef = useRef(amount);

  useEffect(() => {
    if (!animate) {
      prevRef.current = amount;
      return;
    }

    const from = prevRef.current;
    const to = amount;
    prevRef.current = amount;
    if (from === to) return;

    let frame = 0;
    const start = performance.now();
    const duration = 520;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setShown(from + (to - from) * eased);
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [amount, animate]);

  const valueToRender = animate ? shown : amount;

  return (
    <span
      lang={locale}
      className={`tabular-nums ${className}`}
    >
      {formatLKR(valueToRender, { locale, symbol, decimals, compact })}
    </span>
  );
}

export function LKRInput({
  label = "Amount (LKR)",
  value,
  onValueChange,
  locale: localeProp,
  className = "",
}: {
  label?: string;
  value?: number;
  onValueChange?: (amount: number) => void;
  locale?: SeroLocale;
  className?: string;
}) {
  const ctx = useSeroLocale();
  const locale = localeProp ?? ctx.locale;
  const inputId = useId();
  const [internalText, setInternalText] = useState(
    value !== undefined ? String(value) : "12500",
  );

  const prefix = locale === "si" ? "රු." : locale === "ta" ? "ரூ." : "LKR";

  const handleChange = (nextText: string) => {
    const cleaned = nextText.replace(/[^0-9.]/g, "");
    setInternalText(cleaned);
    onValueChange?.(parseLKRInput(cleaned));
  };

  const numericValue =
    value !== undefined && internalText === ""
      ? value
      : parseLKRInput(internalText);

  return (
    <div className={`space-y-2 ${className}`}>
      {label && (
        <label
          htmlFor={inputId}
          style={{ color: "var(--sero-fg-primary)" }}
          className="block text-xs font-bold tracking-tight"
        >
          {label}
        </label>
      )}
      <div
        style={{
          borderWidth: "var(--sero-border-width)",
          borderColor: "var(--sero-border-color)",
          borderRadius: "var(--sero-radius-control)",
          backgroundColor: "var(--sero-bg-surface)",
          boxShadow: "var(--sero-shadow-control)",
        }}
        className="flex items-center overflow-hidden border"
      >
        <span
          lang={locale}
          style={{
            borderRightWidth: "var(--sero-border-width)",
            borderColor: "var(--sero-border-color)",
            backgroundColor: "var(--sero-bg-subtle)",
            color: "var(--sero-fg-primary)",
          }}
          className="inline-flex min-h-10 items-center px-3 text-xs font-black"
        >
          {prefix}
        </span>
        <input
          id={inputId}
          type="text"
          inputMode="decimal"
          value={internalText}
          onChange={(e) => handleChange(e.target.value)}
          placeholder="0.00"
          style={{ color: "var(--sero-fg-primary)" }}
          className="min-w-0 flex-1 bg-transparent px-3 py-2 font-mono text-sm font-bold tabular-nums outline-none"
        />
      </div>
      <p
        style={{ color: "var(--sero-fg-muted)" }}
        className="font-mono text-[11px] tabular-nums"
      >
        Formatted:{" "}
        <strong style={{ color: "var(--sero-fg-primary)" }}>
          {formatLKR(numericValue, { locale })}
        </strong>
      </p>
    </div>
  );
}
