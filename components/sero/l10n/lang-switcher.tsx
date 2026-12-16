"use client";

import { useId } from "react";
import { Menu } from "@base-ui/react/menu";
import { Check, ChevronDown, Globe } from "lucide-react";
import { motion as m } from "motion/react";
import type { SeroLocale } from "@/lib/sero/l10n";
import { useSeroLocale, useSeroTheme } from "./locale-provider";

const LOCALE_OPTIONS: {
  code: SeroLocale;
  short: string;
  native: string;
  english: string;
}[] = [
  { code: "en", short: "EN", native: "English", english: "English" },
  { code: "si", short: "සිං", native: "සිංහල", english: "Sinhala" },
  { code: "ta", short: "த", native: "தமிழ்", english: "Tamil" },
];

export function LangSwitcher({
  value,
  onValueChange,
  variant = "segmented",
  className = "",
}: {
  value?: SeroLocale;
  onValueChange?: (next: SeroLocale) => void;
  variant?: "segmented" | "compact" | "dropdown";
  className?: string;
}) {
  const ctx = useSeroLocale();
  const theme = useSeroTheme();
  const layoutId = useId();
  const current = value ?? ctx.locale;

  const selectLocale = (next: SeroLocale) => {
    ctx.setLocale(next);
    onValueChange?.(next);
  };

  if (variant === "compact") {
    const active =
      LOCALE_OPTIONS.find((opt) => opt.code === current) ?? LOCALE_OPTIONS[0];
    const nextLocale = () => {
      const idx = LOCALE_OPTIONS.findIndex((opt) => opt.code === current);
      const next = LOCALE_OPTIONS[(idx + 1) % LOCALE_OPTIONS.length];
      selectLocale(next.code);
    };

    return (
      <button
        type="button"
        lang={active.code}
        onClick={nextLocale}
        aria-label={`Switch language (current: ${active.english})`}
        style={{
          borderWidth: "var(--sero-border-width)",
          borderColor: "var(--sero-border-color)",
          borderRadius: "var(--sero-radius-control)",
          backgroundColor: "var(--sero-bg-surface)",
          color: "var(--sero-fg-primary)",
          boxShadow: "var(--sero-shadow-control)",
        }}
        className={`inline-flex min-h-10 items-center gap-2 border px-3.5 py-2 text-xs font-bold transition hover:brightness-95 active:translate-x-[2px] active:translate-y-[2px] ${className}`}
      >
        <Globe className="h-3.5 w-3.5 shrink-0 opacity-75" />
        <span>{active.short}</span>
      </button>
    );
  }

  if (variant === "dropdown") {
    const active =
      LOCALE_OPTIONS.find((opt) => opt.code === current) ?? LOCALE_OPTIONS[0];

    return (
      <Menu.Root>
        <Menu.Trigger
          style={{
            borderWidth: "var(--sero-border-width)",
            borderColor: "var(--sero-border-color)",
            borderRadius: "var(--sero-radius-control)",
            backgroundColor: "var(--sero-bg-surface)",
            color: "var(--sero-fg-primary)",
            boxShadow: "var(--sero-shadow-control)",
          }}
          className={`inline-flex min-h-10 items-center gap-2 border px-3.5 py-2 text-xs font-bold transition hover:brightness-95 ${className}`}
        >
          <Globe className="h-3.5 w-3.5 shrink-0 opacity-75" />
          <span lang={active.code}>{active.native}</span>
          <ChevronDown className="h-3.5 w-3.5 shrink-0 opacity-70" />
        </Menu.Trigger>

        <Menu.Portal>
          <Menu.Positioner sideOffset={6} align="start" className="z-50">
            <Menu.Popup
              data-theme={theme}
              style={{
                borderWidth: "var(--sero-border-width)",
                borderColor: "var(--sero-border-color)",
                borderRadius: "var(--sero-radius-control)",
                backgroundColor: "var(--sero-bg-surface)",
                color: "var(--sero-fg-primary)",
                boxShadow: "var(--sero-shadow-card)",
              }}
              className="min-w-44 border p-1.5 outline-none"
            >
              {LOCALE_OPTIONS.map((opt) => {
                const isSelected = opt.code === current;
                return (
                  <Menu.Item
                    key={opt.code}
                    onClick={() => selectLocale(opt.code)}
                    style={
                      isSelected
                        ? {
                            backgroundColor: "var(--sero-accent)",
                            color: "var(--sero-accent-fg)",
                            borderRadius: "calc(var(--sero-radius-control) * 0.75)",
                          }
                        : {
                            borderRadius: "calc(var(--sero-radius-control) * 0.75)",
                          }
                    }
                    className="flex cursor-pointer items-center justify-between gap-3 px-3 py-2 text-sm font-bold outline-none data-[highlighted]:opacity-90"
                  >
                    <span lang={opt.code} className="flex items-center gap-2">
                      <span>{opt.native}</span>
                      <span className="font-mono text-[10px] opacity-70">
                        {opt.code.toUpperCase()}
                      </span>
                    </span>
                    {isSelected && <Check className="h-3.5 w-3.5 shrink-0" />}
                  </Menu.Item>
                );
              })}
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    );
  }

  /* Default: Segmented pill switcher with shared Motion layoutId */
  return (
    <div
      role="group"
      aria-label="Language switcher"
      style={{
        borderWidth: "var(--sero-border-width)",
        borderColor: "var(--sero-border-color)",
        borderRadius: "var(--sero-radius-control)",
        backgroundColor: "var(--sero-bg-subtle)",
        boxShadow: "var(--sero-shadow-control)",
      }}
      className={`inline-flex border p-1 ${className}`}
    >
      {LOCALE_OPTIONS.map((opt) => {
        const isActive = current === opt.code;
        return (
          <button
            key={opt.code}
            type="button"
            lang={opt.code}
            aria-pressed={isActive}
            onClick={() => selectLocale(opt.code)}
            style={{
              color: isActive
                ? "var(--sero-accent-fg)"
                : "var(--sero-fg-primary)",
            }}
            className="relative min-h-8 min-w-11 px-3 py-1 text-xs font-bold transition-colors"
          >
            {isActive && (
              <m.span
                layoutId={`sero-lang-pill-${layoutId}`}
                transition={{ type: "spring", stiffness: 460, damping: 32 }}
                style={{
                  backgroundColor: "var(--sero-accent)",
                  borderRadius: "max(0px, calc(var(--sero-radius-control) - 3px))",
                  boxShadow: "var(--sero-shadow-accent)",
                }}
                className="absolute inset-0"
              />
            )}
            <span className="relative z-10">{opt.short}</span>
          </button>
        );
      })}
    </div>
  );
}
