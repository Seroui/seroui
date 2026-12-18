"use client";

import { PreviewThemeSwitcher } from "./preview-theme";
import { useRef, useState } from "react";
import { MotionConfig, motion as m } from "motion/react";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  Lock,
  Plus,
  ShoppingCart,
  Sparkles,
  Trash2,
} from "lucide-react";

function MagneticButton({
  children,
  motionEnabled = true,
}: {
  children: React.ReactNode;
  motionEnabled?: boolean;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!motionEnabled) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - (rect.left + rect.width / 2)) * 0.28;
    const y = (e.clientY - (rect.top + rect.height / 2)) * 0.28;
    setPos({ x, y });
  };

  return (
    <m.button
      ref={ref}
      type="button"
      onMouseMove={handleMove}
      onMouseLeave={() => setPos({ x: 0, y: 0 })}
      animate={motionEnabled ? { x: pos.x, y: pos.y } : { x: 0, y: 0 }}
      whileTap={motionEnabled ? { scale: 0.94 } : undefined}
      transition={{ type: "spring", stiffness: 350, damping: 18 }}
      className="inline-flex items-center gap-2 border-2 border-ink bg-saffron px-5 py-2.5 text-sm font-black text-ink shadow-[4px_4px_0_0_#0a0a0a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
    >
      <Sparkles className="h-4 w-4" />
      {children}
    </m.button>
  );
}

type Variant =
  | "solid"
  | "secondary"
  | "outline"
  | "ghost"
  | "soft"
  | "danger"
  | "success"
  | "warning"
  | "inverted"
  | "brutal";

const variantStyles: Record<Variant, string> = {
  solid: "border-2 border-ink bg-sky-400 text-ink shadow-[3px_3px_0_0_#0a0a0a]",
  secondary: "border-2 border-ink bg-rose-300 text-ink shadow-[3px_3px_0_0_#0a0a0a]",
  outline: "border-2 border-ink bg-white text-ink shadow-[3px_3px_0_0_#0a0a0a]",
  ghost: "border-2 border-transparent bg-transparent text-ink hover:border-ink/20 hover:bg-paper",
  soft: "border-2 border-ink/30 bg-sky-100 text-ink",
  danger: "border-2 border-ink bg-red-400 text-ink shadow-[3px_3px_0_0_#0a0a0a]",
  success: "border-2 border-ink bg-emerald-300 text-ink shadow-[3px_3px_0_0_#0a0a0a]",
  warning: "border-2 border-ink bg-amber-300 text-ink shadow-[3px_3px_0_0_#0a0a0a]",
  inverted: "border-2 border-ink bg-ink text-white shadow-[3px_3px_0_0_#ffb703]",
  brutal: "border-2 border-ink bg-violet-400 text-ink shadow-[4px_4px_0_0_#0a0a0a]",
};

export function ButtonShowcase({
  motion,
  onMotionChange,
  loading,
  onTriggerLoading,
}: {
  motion: boolean;
  onMotionChange: (m: boolean) => void;
  loading: boolean;
  onTriggerLoading: () => void;
}) {
  const [locale, setLocale] = useState<"en" | "si" | "ta">("en");
  const [saved, setSaved] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [addedCart, setAddedCart] = useState(false);

  const focusCls =
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";
  const motionCls = `${focusCls} ${
    motion
      ? "transition duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-[3px] active:translate-y-[3px] active:scale-[0.97] active:shadow-none"
      : "transition-none"
  }`;

  const solidLabel =
    locale === "si" ? "සුරකින්න" : locale === "ta" ? "சேமிக்கவும்" : "Solid";
  const continueLabel =
    locale === "si"
      ? "ඉදිරියට යන්න"
      : locale === "ta"
        ? "தொடரவும்"
        : "Continue";

  const handleStateMorph = () => {
    if (loading || saved) return;
    onTriggerLoading();
    setTimeout(() => {
      setSaved(true);
      setTimeout(() => setSaved(false), 1400);
    }, 1400);
  };

  return (
    <MotionConfig reducedMotion={motion ? "user" : "always"}>
    <div className="border-2 border-ink bg-white shadow-[4px_4px_0_0_#0a0a0a]">
      <div className="sero-preview-chrome flex flex-wrap items-center justify-between gap-4 border-b-2 border-ink/15 bg-paper px-4 py-3">
        <span className="font-mono text-xs font-bold uppercase tracking-widest text-ink/70">
          Interactive Preview
        </span>

        <div className="flex flex-wrap items-center gap-2">
          <PreviewThemeSwitcher />
          <div
            role="group"
            aria-label="Preview language"
            className="flex border-2 border-ink bg-white"
          >
            {(
              [
                { key: "en", label: "EN" },
                { key: "si", label: "සිං" },
                { key: "ta", label: "த" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.key}
                type="button"
                lang={opt.key}
                aria-pressed={locale === opt.key}
                onClick={() => setLocale(opt.key)}
                className={`px-2.5 py-1 text-xs font-bold transition ${
                  locale === opt.key
                    ? "bg-emerald-300 text-ink"
                    : "text-ink/70 hover:text-ink"
                } ${opt.key !== "en" ? "border-l-2 border-ink" : ""}`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div
            role="group"
            aria-label="Preview motion"
            className="flex border-2 border-ink bg-white"
          >
            {[
              { label: "Motion On", value: true },
              { label: "Off", value: false },
            ].map((opt) => (
              <button
                key={opt.label}
                type="button"
                aria-pressed={motion === opt.value}
                onClick={() => onMotionChange(opt.value)}
                className={`px-2.5 py-1 font-mono text-[11px] font-bold uppercase transition ${
                  motion === opt.value
                    ? "bg-saffron text-ink"
                    : "text-ink/70 hover:text-ink"
                } ${!opt.value ? "border-l-2 border-ink" : ""}`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-7 p-6">
        {/* 1. Variants */}
        <div>
          <p className="mb-3 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
            1. Variants
          </p>
          <div className="flex flex-wrap items-center gap-2.5">
            {(Object.keys(variantStyles) as Variant[]).map((v) => (
              <button
                key={v}
                type="button"
                lang={v === "solid" ? locale : "en"}
                className={`px-3.5 py-2 text-sm font-bold tracking-tight ${variantStyles[v]} ${motionCls}`}
              >
                {v === "solid"
                  ? solidLabel
                  : v.charAt(0).toUpperCase() + v.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* 2. Sizes & Shapes */}
        <div className="flex flex-wrap gap-8">
          <div>
            <p className="mb-3 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
              2. Sizes (xs → xl)
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              {[
                { label: "XS", cls: "px-2 py-1 text-[11px]" },
                { label: "SM", cls: "px-3 py-1.5 text-xs" },
                { label: "MD", cls: "px-4 py-2 text-sm" },
                { label: "LG", cls: "px-5 py-2.5 text-base" },
                { label: "XL", cls: "px-6 py-3 text-lg" },
              ].map((s) => (
                <button
                  key={s.label}
                  type="button"
                  className={`font-bold ${variantStyles.solid} ${s.cls} ${motionCls}`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-3 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
              3. Shapes
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                className={`px-3.5 py-2 text-xs font-bold ${variantStyles.warning} ${motionCls}`}
              >
                Square
              </button>
              <button
                type="button"
                className={`rounded-lg px-3.5 py-2 text-xs font-bold ${variantStyles.warning} ${motionCls}`}
              >
                Rounded
              </button>
              <button
                type="button"
                className={`rounded-full px-4 py-2 text-xs font-bold ${variantStyles.warning} ${motionCls}`}
              >
                Pill
              </button>
              <button
                type="button"
                aria-label="Add item"
                className={`grid h-10 w-10 place-items-center rounded-full ${variantStyles.warning} ${motionCls}`}
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* 4. Content & Special */}
        <div>
          <p className="mb-3 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
            4. Content, Magnetic &amp; Special Buttons
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <MagneticButton motionEnabled={motion}>Magnetic CTA</MagneticButton>
            <button
              type="button"
              lang={locale}
              className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-bold ${variantStyles.solid} ${motionCls}`}
            >
              {continueLabel}
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-bold ${variantStyles.outline} ${motionCls}`}
            >
              Inbox
              <span className="border border-ink bg-lime px-1.5 py-0.5 font-mono text-[10px] font-black">
                12
              </span>
            </button>

            <button
              type="button"
              className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-bold ${variantStyles.inverted} ${motionCls}`}
            >
              <Lock className="h-4 w-4" />
              Pay LKR 2,500
            </button>

            <button
              type="button"
              onClick={() => {
                setAddedCart(true);
                setTimeout(() => setAddedCart(false), 1400);
              }}
              className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-bold ${
                addedCart ? variantStyles.success : variantStyles.warning
              } ${motionCls}`}
            >
              {addedCart ? (
                <Check className="h-4 w-4" />
              ) : (
                <ShoppingCart className="h-4 w-4" />
              )}
              {addedCart ? "Added!" : "Add to cart"}
            </button>
          </div>
        </div>

        {/* 5. States & Confirm */}
        <div>
          <p className="mb-3 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
            5. States (Loading Morph, Confirm Delete, Error, Disabled)
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleStateMorph}
              disabled={loading}
              aria-busy={loading}
              className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-bold ${
                saved ? variantStyles.success : variantStyles.solid
              } ${motionCls} disabled:cursor-wait disabled:opacity-80`}
            >
              {loading && (
                <span
                  aria-hidden
                  className="inline-block h-3.5 w-3.5 animate-spin rounded-full border-2 border-ink border-t-transparent"
                />
              )}
              {saved && <Check className="h-4 w-4" />}
              {loading ? "Saving..." : saved ? "Saved!" : "Save changes"}
            </button>

            <button
              type="button"
              onClick={() => {
                if (!confirmDelete) {
                  setConfirmDelete(true);
                  setTimeout(() => setConfirmDelete(false), 2500);
                } else {
                  setConfirmDelete(false);
                }
              }}
              className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-bold ${variantStyles.danger} ${motionCls}`}
            >
              <Trash2 className="h-4 w-4" />
              {confirmDelete ? "Click again?" : "Delete"}
            </button>

            <button
              type="button"
              className={`inline-flex items-center gap-2 border-2 border-red-600 bg-rose-100 px-4 py-2 text-sm font-bold text-red-700 ${motionCls}`}
            >
              <AlertTriangle className="h-4 w-4" />
              Error
            </button>

            <button
              type="button"
              disabled
              className={`cursor-not-allowed px-4 py-2 text-sm font-bold opacity-45 ${variantStyles.secondary}`}
            >
              Disabled
            </button>
          </div>
        </div>
      </div>
    </div>
    </MotionConfig>
  );
}
