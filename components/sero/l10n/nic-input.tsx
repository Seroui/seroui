"use client";

import { useEffect, useId, useState } from "react";
import { AlertCircle, CheckCircle2, CreditCard } from "lucide-react";
import {
  formatColomboDate,
  parseSriLankanNIC,
  type NICParseResult,
  type SeroLocale,
} from "@/lib/sero/l10n";
import { useSeroLocale } from "./locale-provider";

export function NICInput({
  label = "National Identity Card (NIC)",
  value,
  onValueChange,
  onParsedChange,
  showBreakdown = true,
  locale: localeProp,
  className = "",
}: {
  label?: string;
  value?: string;
  onValueChange?: (val: string) => void;
  onParsedChange?: (result: NICParseResult) => void;
  showBreakdown?: boolean;
  locale?: SeroLocale;
  className?: string;
}) {
  const ctx = useSeroLocale();
  const locale = localeProp ?? ctx.locale;
  const inputId = useId();
  const statusId = useId();
  const [internal, setInternal] = useState("");
  const [now, setNow] = useState<Date | undefined>(undefined);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setNow(new Date()));
    return () => window.cancelAnimationFrame(id);
  }, []);

  const current = value ?? internal;
  const parsed = current.trim() ? parseSriLankanNIC(current, now) : null;

  const handleChange = (next: string) => {
    const cleaned = next.toUpperCase().slice(0, 14);
    if (value === undefined) setInternal(cleaned);
    onValueChange?.(cleaned);
    onParsedChange?.(parseSriLankanNIC(cleaned, now ?? new Date()));
  };

  return (
    <div className={`space-y-2.5 ${className}`}>
      <div className="flex items-center justify-between gap-2">
        <label
          htmlFor={inputId}
          style={{ color: "var(--sero-fg-primary)" }}
          className="text-xs font-bold tracking-tight"
        >
          {label}
        </label>
        {parsed && (
          <span
            className={`inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-wider ${
              parsed.valid ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400"
            }`}
          >
            {parsed.valid ? (
              <>
                <CheckCircle2 className="h-3.5 w-3.5" />
                {parsed.format === "old" ? "Old (9+V/X)" : "New (12-digit)"}
              </>
            ) : (
              <>
                <AlertCircle className="h-3.5 w-3.5" />
                Invalid
              </>
            )}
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
        className="flex items-center gap-2.5 border px-3 py-2"
      >
        <CreditCard
          style={{ color: "var(--sero-fg-muted)" }}
          className="h-4 w-4 shrink-0"
        />
        <input
          id={inputId}
          type="text"
          value={current}
          onChange={(e) => handleChange(e.target.value)}
          placeholder="951234567V or 199512304567"
          aria-invalid={parsed ? !parsed.valid : undefined}
          aria-describedby={statusId}
          style={{ color: "var(--sero-fg-primary)" }}
          className="min-w-0 flex-1 bg-transparent font-mono text-sm font-bold tracking-wider outline-none placeholder:font-normal placeholder:tracking-normal placeholder:opacity-55"
        />
      </div>

      <div id={statusId} aria-live="polite">
        {parsed && !parsed.valid && (
          <p className="text-xs font-semibold text-red-600 dark:text-red-400">
            {parsed.error}
          </p>
        )}

        {showBreakdown && parsed && parsed.valid && (
          <dl
            style={{
              borderWidth: "var(--sero-border-width)",
              borderColor: "var(--sero-border-color)",
              borderRadius: "var(--sero-radius-control)",
              backgroundColor: "var(--sero-bg-subtle)",
            }}
            className="grid grid-cols-2 gap-3 border p-3.5 sm:grid-cols-4"
          >
            <div>
              <dt
                style={{ color: "var(--sero-fg-muted)" }}
                className="font-mono text-[9px] font-bold uppercase tracking-widest"
              >
                Birth Date
              </dt>
              <dd
                lang={locale}
                style={{ color: "var(--sero-fg-primary)" }}
                className="mt-0.5 text-xs font-bold"
              >
                {formatColomboDate(parsed.birthDate, locale, "short")}
              </dd>
            </div>
            <div>
              <dt
                style={{ color: "var(--sero-fg-muted)" }}
                className="font-mono text-[9px] font-bold uppercase tracking-widest"
              >
                Gender / Age
              </dt>
              <dd
                style={{ color: "var(--sero-fg-primary)" }}
                className="mt-0.5 text-xs font-bold capitalize tabular-nums"
              >
                {parsed.gender}
                {parsed.age !== null ? ` · ${parsed.age}y` : ""}
              </dd>
            </div>
            <div>
              <dt
                style={{ color: "var(--sero-fg-muted)" }}
                className="font-mono text-[9px] font-bold uppercase tracking-widest"
              >
                12-Digit NIC
              </dt>
              <dd
                style={{ color: "var(--sero-fg-primary)" }}
                className="mt-0.5 font-mono text-xs font-bold tabular-nums"
              >
                {parsed.newFormat}
              </dd>
            </div>
            <div>
              <dt
                style={{ color: "var(--sero-fg-muted)" }}
                className="font-mono text-[9px] font-bold uppercase tracking-widest"
              >
                Voter
              </dt>
              <dd
                style={{ color: "var(--sero-fg-primary)" }}
                className="mt-0.5 text-xs font-bold capitalize"
              >
                {parsed.voterStatus === "not-applicable"
                  ? "N/A (New)"
                  : parsed.voterStatus}
              </dd>
            </div>
          </dl>
        )}
      </div>
    </div>
  );
}
