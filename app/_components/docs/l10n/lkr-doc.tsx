"use client";

import { useState } from "react";
import { LKRDisplay, LKRInput } from "@/components/sero/l10n";
import { formatColomboDate, type LKRSymbolStyle } from "@/lib/sero/l10n";
import { L10nDocShell } from "../l10n-doc-shell";

const PRESET_AMOUNTS = [1500, 12500, 84950, 1250000];
const SYMBOLS: LKRSymbolStyle[] = ["auto", "රු.", "ரூ.", "LKR", "Rs."];

export function LkrDoc() {
  const [amount, setAmount] = useState(12500);
  const [symbol, setSymbol] = useState<LKRSymbolStyle>("auto");
  const [compact, setCompact] = useState(false);

  return (
    <L10nDocShell
      title="LKR Currency & Dates"
      description="Tabular-numeral Sri Lankan Rupee formatting (රු. / ரூ. / LKR / Rs.) with smooth animated counters, compact notation, editable currency inputs, and Asia/Colombo localized dates."
      badges={["tabular-nums", "රු. · ரூ. · LKR", "Asia/Colombo"]}
      fileName="OrderSummary.tsx"
      defaultLocale="si"
      tsxCode={({ theme, locale, motion }) => `// <html lang="${locale}" data-theme="${theme}">
import { LKRDisplay, LKRInput } from "@sero-ui/react";

export function OrderSummary() {
  return (
    <div className="space-y-4">
      <LKRDisplay
        amount={${amount}}
        locale="${locale}"
        symbol="${symbol}"${compact ? "\n        compact" : ""}${motion ? "\n        animate" : ""}
        className="text-3xl font-black"
      />
      <LKRInput label="Custom Amount" locale="${locale}" />
    </div>
  );
}`}
      aiSkillMd={`# Sero UI — LKR Currency Skill

## Rules
- Always use \`<LKRDisplay>\` or \`formatLKR()\` for Sri Lankan Rupee values so \`tabular-nums\` prevents horizontal jitter during animations.
- Use \`symbol="auto"\` to automatically render \`රු.\` (Sinhala), \`ரூ.\` (Tamil), or \`LKR\` (English) from \`SeroLocaleProvider\`.
- Use \`formatColomboDate(date, locale)\` for \`Asia/Colombo\` timezone-safe dates.`}
      cliCommand={`npm install @sero-ui/react
# or add via registry
npx sero-ui add lkr-display lkr-input`}
      propsList={[
        {
          name: "amount",
          type: "number",
          defaultVal: "—",
          description: "Numeric LKR amount to format.",
        },
        {
          name: "locale",
          type: '"en" | "si" | "ta"',
          defaultVal: "context",
          description: "Determines automatic symbol (LKR / රු. / ரூ.) when symbol='auto'.",
        },
        {
          name: "symbol",
          type: '"auto" | "LKR" | "Rs." | "රු." | "ரூ."',
          defaultVal: '"auto"',
          description: "Overrides the currency prefix symbol.",
        },
        {
          name: "compact",
          type: "boolean",
          defaultVal: "false",
          description: "Formats large amounts in compact notation (e.g. රු. 1.3M).",
        },
        {
          name: "animate",
          type: "boolean",
          defaultVal: "false",
          description: "Smoothly eases between values with tabular numerals.",
        },
      ]}
      renderPreview={({ locale, motion }) => (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {PRESET_AMOUNTS.map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setAmount(val)}
                  style={{
                    borderWidth: "var(--sero-border-width)",
                    borderColor: "var(--sero-border-color)",
                    borderRadius: "var(--sero-radius-control)",
                    backgroundColor:
                      amount === val
                        ? "var(--sero-accent)"
                        : "var(--sero-bg-surface)",
                    color:
                      amount === val
                        ? "var(--sero-accent-fg)"
                        : "var(--sero-fg-primary)",
                  }}
                  className="border px-2.5 py-1 font-mono text-xs font-bold tabular-nums transition"
                >
                  {val.toLocaleString("en-LK")}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div
                role="group"
                aria-label="Currency symbol"
                style={{
                  borderWidth: "var(--sero-border-width)",
                  borderColor: "var(--sero-border-color)",
                  borderRadius: "var(--sero-radius-control)",
                  backgroundColor: "var(--sero-bg-surface)",
                }}
                className="inline-flex border p-0.5"
              >
                {SYMBOLS.map((sym) => (
                  <button
                    key={sym}
                    type="button"
                    onClick={() => setSymbol(sym)}
                    style={
                      symbol === sym
                        ? {
                            backgroundColor: "var(--sero-accent)",
                            color: "var(--sero-accent-fg)",
                            borderRadius:
                              "calc(var(--sero-radius-control) * 0.65)",
                          }
                        : { color: "var(--sero-fg-primary)" }
                    }
                    className="px-2 py-0.5 font-mono text-[11px] font-bold"
                  >
                    {sym}
                  </button>
                ))}
              </div>

              <button
                type="button"
                aria-pressed={compact}
                onClick={() => setCompact((c) => !c)}
                style={{
                  borderWidth: "var(--sero-border-width)",
                  borderColor: "var(--sero-border-color)",
                  borderRadius: "var(--sero-radius-control)",
                  backgroundColor: compact
                    ? "var(--sero-accent)"
                    : "var(--sero-bg-surface)",
                  color: compact
                    ? "var(--sero-accent-fg)"
                    : "var(--sero-fg-primary)",
                }}
                className="border px-2.5 py-1 font-mono text-[11px] font-bold uppercase"
              >
                Compact
              </button>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div
              style={{
                borderWidth: "var(--sero-border-width)",
                borderColor: "var(--sero-border-color)",
                borderRadius: "var(--sero-radius-card)",
                backgroundColor: "var(--sero-bg-surface)",
                boxShadow: "var(--sero-shadow-card)",
              }}
              className="flex flex-col justify-between border p-5"
            >
              <p
                style={{ color: "var(--sero-fg-muted)" }}
                className="font-mono text-[10px] font-bold uppercase tracking-widest"
              >
                Live Animated Total
              </p>
              <p className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
                <LKRDisplay
                  amount={amount}
                  locale={locale}
                  symbol={symbol}
                  compact={compact}
                  animate={motion}
                />
              </p>
              <p
                lang={locale}
                style={{ color: "var(--sero-fg-muted)" }}
                className="mt-4 text-xs font-semibold"
              >
                Colombo date:{" "}
                <strong style={{ color: "var(--sero-fg-primary)" }}>
                  {formatColomboDate(new Date("2026-12-16T05:30:00Z"), locale)}
                </strong>
              </p>
            </div>

            <div
              style={{
                borderWidth: "var(--sero-border-width)",
                borderColor: "var(--sero-border-color)",
                borderRadius: "var(--sero-radius-card)",
                backgroundColor: "var(--sero-bg-surface)",
                boxShadow: "var(--sero-shadow-card)",
              }}
              className="border p-5"
            >
              <LKRInput
                label="Editable LKR Input"
                value={amount}
                onValueChange={setAmount}
                locale={locale}
              />
            </div>
          </div>
        </div>
      )}
    />
  );
}
