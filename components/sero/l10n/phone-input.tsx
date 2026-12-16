"use client";

import { useId, useState } from "react";
import { Phone } from "lucide-react";
import {
  formatSLPhoneDisplay,
  parseSLPhone,
  type SLPhoneParseResult,
} from "@/lib/sero/l10n";

const CARRIER_BADGE: Record<string, string> = {
  Dialog: "bg-rose-300 text-ink",
  Mobitel: "bg-sky-300 text-ink",
  Hutch: "bg-amber-300 text-ink",
  Airtel: "bg-red-300 text-ink",
  Landline: "bg-emerald-300 text-ink",
};

export function SLPhoneInput({
  label = "Sri Lankan Phone (+94)",
  value,
  onValueChange,
  onParsedChange,
  className = "",
}: {
  label?: string;
  value?: string;
  onValueChange?: (formatted: string) => void;
  onParsedChange?: (result: SLPhoneParseResult) => void;
  className?: string;
}) {
  const inputId = useId();
  const statusId = useId();
  const [internal, setInternal] = useState("");

  const current = value ?? internal;
  const parsed = current.trim() ? parseSLPhone(current) : null;

  const handleChange = (next: string) => {
    const formatted = formatSLPhoneDisplay(next);
    if (value === undefined) setInternal(formatted);
    onValueChange?.(formatted);
    onParsedChange?.(parseSLPhone(formatted));
  };

  return (
    <div className={`space-y-2 ${className}`}>
      <div className="flex items-center justify-between gap-2">
        <label
          htmlFor={inputId}
          style={{ color: "var(--sero-fg-primary)" }}
          className="text-xs font-bold tracking-tight"
        >
          {label}
        </label>
        {parsed && parsed.valid && (
          <span
            className={`inline-flex items-center gap-1 border border-ink px-2 py-0.5 font-mono text-[10px] font-black uppercase tracking-wider ${
              CARRIER_BADGE[parsed.carrier] ?? "bg-saffron text-ink"
            }`}
          >
            {parsed.carrier}
            {parsed.region ? ` · ${parsed.region}` : ""}
          </span>
        )}
      </div>

      <div
        style={{
          borderWidth: "var(--sero-border-width)",
          borderColor:
            parsed && !parsed.valid
              ? "#dc2626"
              : "var(--sero-border-color)",
          borderRadius: "var(--sero-radius-control)",
          backgroundColor: "var(--sero-bg-surface)",
          boxShadow: "var(--sero-shadow-control)",
        }}
        className="flex items-center overflow-hidden border"
      >
        <span
          style={{
            borderRightWidth: "var(--sero-border-width)",
            borderColor: "var(--sero-border-color)",
            backgroundColor: "var(--sero-bg-canvas)",
            color: "var(--sero-fg-primary)",
          }}
          className="inline-flex min-h-10 items-center gap-1.5 px-3 font-mono text-xs font-black"
        >
          <Phone className="h-3.5 w-3.5 opacity-75" />
          +94
        </span>
        <input
          id={inputId}
          type="tel"
          inputMode="numeric"
          value={current}
          onChange={(e) => handleChange(e.target.value)}
          placeholder="77 123 4567"
          aria-invalid={parsed ? !parsed.valid : undefined}
          aria-describedby={statusId}
          style={{ color: "var(--sero-fg-primary)" }}
          className="min-w-0 flex-1 bg-transparent px-3 py-2 font-mono text-sm font-bold tracking-wider tabular-nums outline-none placeholder:font-normal placeholder:tracking-normal placeholder:opacity-55"
        />
      </div>

      <div id={statusId} aria-live="polite">
        {parsed && !parsed.valid && (
          <p className="text-xs font-semibold text-red-600 dark:text-red-400">
            {parsed.error}
          </p>
        )}
        {parsed && parsed.valid && (
          <p
            style={{ color: "var(--sero-fg-muted)" }}
            className="font-mono text-[11px] font-medium tabular-nums"
          >
            E.164: <strong style={{ color: "var(--sero-fg-primary)" }}>{parsed.e164}</strong> · Local:{" "}
            <strong style={{ color: "var(--sero-fg-primary)" }}>{parsed.local}</strong>
          </p>
        )}
      </div>
    </div>
  );
}
