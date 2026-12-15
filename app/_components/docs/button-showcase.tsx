"use client";

type Variant = "primary" | "secondary" | "brutalist" | "ghost";
type Size = "sm" | "md" | "lg";

const boldBase: Record<Variant, string> = {
  primary: "border-2 border-ink bg-sky-400 text-ink shadow-[3px_3px_0_0_#0a0a0a]",
  secondary:
    "border-2 border-ink bg-rose-300 text-ink shadow-[3px_3px_0_0_#0a0a0a]",
  brutalist:
    "border-2 border-ink bg-violet-400 text-ink shadow-[4px_4px_0_0_#0a0a0a]",
  ghost: "border-2 border-transparent bg-transparent text-sky-700",
};

const boldMotion: Record<Variant, string> = {
  primary:
    "transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_0_#0a0a0a] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none",
  secondary:
    "transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_0_#0a0a0a] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none",
  brutalist:
    "transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_0_#0a0a0a] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none",
  ghost:
    "transition hover:border-ink/20 hover:bg-sky-100 active:bg-sky-200",
};

const cleanBase: Record<Variant, string> = {
  primary: "rounded-lg bg-indigo-600 text-white shadow-sm",
  secondary:
    "rounded-lg border border-slate-200 bg-slate-100 text-slate-800 shadow-sm",
  brutalist: "rounded-lg bg-emerald-500 text-white shadow-sm",
  ghost: "rounded-lg bg-transparent text-indigo-600",
};

const cleanMotion: Record<Variant, string> = {
  primary: "transition hover:bg-indigo-700 active:scale-[0.98]",
  secondary: "transition hover:bg-slate-200 active:scale-[0.98]",
  brutalist: "transition hover:bg-emerald-600 active:scale-[0.98]",
  ghost: "transition hover:bg-indigo-50 active:scale-[0.98]",
};

const sizeClasses: Record<Size, string> = {
  sm: "px-3 py-1.5 text-xs",
  md: "px-4 py-2 text-sm",
  lg: "px-6 py-3 text-base",
};

export function ButtonShowcase({
  theme,
  onThemeChange,
  motion,
  onMotionChange,
  loading,
  onTriggerLoading,
}: {
  theme: "bold" | "clean";
  onThemeChange: (t: "bold" | "clean") => void;
  motion: boolean;
  onMotionChange: (m: boolean) => void;
  loading: boolean;
  onTriggerLoading: () => void;
}) {
  const base = theme === "bold" ? boldBase : cleanBase;
  const motionCls = theme === "bold" ? boldMotion : cleanMotion;
  const cls = (v: Variant) =>
    `${base[v]} ${motion ? motionCls[v] : "transition-none"}`;

  return (
    <div className="border-2 border-ink bg-white shadow-[4px_4px_0_0_#0a0a0a]">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-ink/15 bg-paper px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-ink/70">
            Data-Theme
          </span>
          <div className="flex border-2 border-ink bg-white">
            {(["bold", "clean"] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => onThemeChange(mode)}
                className={`px-3 py-1 font-mono text-xs font-bold uppercase transition ${
                  theme === mode
                    ? "bg-ink text-white"
                    : "text-ink/70 hover:text-ink"
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-ink/70">
            Motion
          </span>
          <div className="flex border-2 border-ink bg-white">
            {[
              { label: "On", value: true },
              { label: "Off", value: false },
            ].map((opt) => (
              <button
                key={opt.label}
                type="button"
                onClick={() => onMotionChange(opt.value)}
                className={`px-3 py-1 font-mono text-xs font-bold uppercase transition ${
                  motion === opt.value
                    ? "bg-saffron text-ink"
                    : "text-ink/70 hover:text-ink"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-6 p-6">
        {/* Variants */}
        <div>
          <p className="mb-3 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
            Variants
          </p>
          <div className="flex flex-wrap items-center gap-3">
            {(["primary", "secondary", "brutalist", "ghost"] as const).map(
              (variant) => (
                <button
                  key={variant}
                  type="button"
                  className={`font-bold tracking-tight ${cls(variant)} ${sizeClasses.md}`}
                >
                  {variant.charAt(0).toUpperCase() + variant.slice(1)}
                </button>
              ),
            )}
          </div>
        </div>

        {/* Sizes */}
        <div>
          <p className="mb-3 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
            Sizes
          </p>
          <div className="flex flex-wrap items-center gap-3">
            {(["sm", "md", "lg"] as const).map((size) => (
              <button
                key={size}
                type="button"
                className={`font-bold tracking-tight ${cls("primary")} ${sizeClasses[size]}`}
              >
                Size {size.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* States */}
        <div>
          <p className="mb-3 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
            States
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onTriggerLoading}
              disabled={loading}
              className={`inline-flex items-center gap-2 font-bold tracking-tight ${cls("primary")} ${sizeClasses.md} disabled:cursor-wait disabled:opacity-80`}
            >
              {loading && (
                <span
                  aria-hidden
                  className={`inline-block h-3.5 w-3.5 animate-spin rounded-full border-2 border-t-transparent ${
                    theme === "bold" ? "border-ink" : "border-white"
                  }`}
                />
              )}
              {loading ? "Saving..." : "Click for loading"}
            </button>

            <button
              type="button"
              disabled
              className={`cursor-not-allowed font-bold tracking-tight opacity-45 ${base.secondary} ${sizeClasses.md}`}
            >
              Disabled
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
