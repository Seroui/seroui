"use client";

import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion as fm } from "motion/react";
import {
  Activity,
  AlertTriangle,
  Bell,
  Check,
  CheckCircle2,
  Cookie,
  Info,
  LoaderCircle,
  Sparkles,
  Star,
  ThumbsDown,
  ThumbsUp,
  WifiOff,
  Wrench,
  X,
} from "lucide-react";
import type { NavPropRow } from "./nav-doc-template";
import { NavDocTemplate } from "./nav-doc-template";

export type FeedbackDocConfig = {
  title: string;
  description: string;
  fileName: string;
  mdName: string;
  tsxCode: (motion: boolean) => string;
  mdCode: (motion: boolean) => string;
  propsList: NavPropRow[];
  renderPreview: (motion: boolean) => ReactNode;
};

type ToastTone = "success" | "error" | "warning" | "info";

type ToastItem = {
  id: number;
  tone: ToastTone;
  title: string;
  description?: string;
  action?: string;
  duration: number;
  remaining: number;
  paused: boolean;
};

const TOAST_STYLES: Record<ToastTone, { bg: string; icon: ReactNode }> = {
  success: { bg: "bg-emerald-300", icon: <CheckCircle2 className="h-4 w-4" aria-hidden /> },
  error: { bg: "bg-rose-300", icon: <X className="h-4 w-4" aria-hidden /> },
  warning: { bg: "bg-amber-200", icon: <AlertTriangle className="h-4 w-4" aria-hidden /> },
  info: { bg: "bg-sky-200", icon: <Info className="h-4 w-4" aria-hidden /> },
};

const TOAST_PRESETS: Record<ToastTone, { title: string; description: string; duration: number }> = {
  success: { title: "Order #1042 confirmed", description: "Receipt sent to kamal@example.lk", duration: 4500 },
  error: { title: "Payment could not be processed", description: "Check the card details and try again.", duration: 6000 },
  warning: { title: "Low stock on Ceylon cinnamon", description: "Only 4 units left in the Colombo warehouse.", duration: 5500 },
  info: { title: "Draft saved automatically", description: "Last edit 2 seconds ago.", duration: 3500 },
};

function ToastPreview({ motion }: { motion: boolean }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [nextId, setNextId] = useState(1);
  const [position, setPosition] = useState<"bottom-right" | "top-right" | "top-center">("bottom-right");

  // Tick every 100ms while at least one toast is running and not paused.
  useEffect(() => {
    if (!toasts.some((toast) => !toast.paused && toast.remaining > 0)) return;
    const timer = window.setInterval(() => {
      setToasts((current) =>
        current
          .map((toast) =>
            toast.paused || toast.remaining <= 0
              ? toast
              : { ...toast, remaining: Math.max(0, toast.remaining - 100) }
          )
          .filter((toast) => toast.remaining > 0 || toast.paused)
      );
    }, 100);
    return () => window.clearInterval(timer);
  }, [toasts]);

  function pushToast(tone: ToastTone, action?: string) {
    const preset = TOAST_PRESETS[tone];
    const id = nextId;
    setNextId((value) => value + 1);
    setToasts((current) => [
      ...current.slice(-2),
      {
        id,
        tone,
        title: action ? "Item archived" : preset.title,
        description: action ? "You can restore it for 10 seconds." : preset.description,
        action,
        duration: action ? 8000 : preset.duration,
        remaining: action ? 8000 : preset.duration,
        paused: false,
      },
    ]);
  }

  function dismiss(id: number) {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }

  function setPaused(id: number, paused: boolean) {
    setToasts((current) =>
      current.map((toast) => (toast.id === id ? { ...toast, paused } : toast))
    );
  }

  const positionClass =
    position === "bottom-right"
      ? "right-3 bottom-3"
      : position === "top-right"
        ? "right-3 top-3"
        : "left-1/2 top-3 -translate-x-1/2";

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {(["success", "error", "warning", "info"] as ToastTone[]).map((tone) => (
            <button
              key={tone}
              type="button"
              onClick={() => pushToast(tone)}
              className={`border-2 border-ink px-3 py-1.5 font-mono text-[11px] font-black uppercase shadow-[2px_2px_0_0_#0a0a0a] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[3px_3px_0_0_#0a0a0a] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none ${TOAST_STYLES[tone].bg}`}
            >
              {tone}
            </button>
          ))}
          <button
            type="button"
            onClick={() => pushToast("info", "Undo")}
            className="border-2 border-ink bg-white px-3 py-1.5 font-mono text-[11px] font-black uppercase shadow-[2px_2px_0_0_#0a0a0a] transition hover:bg-paper active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
          >
            Action / Undo
          </button>
        </div>

        <div
          role="group"
          aria-label="Toast position"
          className="inline-flex divide-x-2 divide-ink border-2 border-ink bg-white"
        >
          {(
            [
              ["top-right", "Top R"],
              ["top-center", "Top C"],
              ["bottom-right", "Bottom R"],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              aria-pressed={position === value}
              onClick={() => setPosition(value)}
              className={`px-2 py-1 font-mono text-[10px] font-black uppercase transition ${
                position === value ? "bg-saffron" : "bg-white hover:bg-paper"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="relative h-72 overflow-hidden border-2 border-ink bg-paper/70 shadow-[4px_4px_0_0_#0a0a0a]">
        <p className="absolute left-3 top-3 font-mono text-[10px] font-bold uppercase tracking-wider text-ink/35">
          Toast viewport · hover or focus pauses the timer
        </p>

        {toasts.length === 0 && (
          <p className="absolute inset-0 grid place-items-center px-4 text-center text-xs font-bold text-ink/40">
            Trigger a toast above. It auto-dismisses, pauses on hover/focus, and stacks up to three.
          </p>
        )}

        <div
          aria-live="polite"
          aria-atomic="false"
          className={`pointer-events-none absolute z-10 flex w-[min(20rem,calc(100%-1.5rem))] flex-col gap-2 ${positionClass}`}
        >
          <AnimatePresence initial={false} mode="popLayout">
            {toasts.map((toast) => {
              const style = TOAST_STYLES[toast.tone];
              const progress = Math.max(0, (toast.remaining / toast.duration) * 100);
              return (
                <fm.div
                  key={toast.id}
                  layout
                  role={toast.tone === "error" ? "alert" : "status"}
                  initial={motion ? { opacity: 0, x: 28, scale: 0.95 } : false}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={motion ? { opacity: 0, x: 28, scale: 0.92 } : { opacity: 0 }}
                  transition={{ type: "spring", stiffness: 380, damping: 26, duration: motion ? undefined : 0 }}
                  onMouseEnter={() => setPaused(toast.id, true)}
                  onMouseLeave={() => setPaused(toast.id, false)}
                  onFocus={() => setPaused(toast.id, true)}
                  onBlur={() => setPaused(toast.id, false)}
                  className="pointer-events-auto overflow-hidden border-2 border-ink bg-white shadow-[4px_4px_0_0_#0a0a0a]"
                >
                  <div className={`flex items-start gap-2.5 p-3 ${toast.paused ? "bg-paper" : "bg-white"}`}>
                    <span className={`grid h-7 w-7 shrink-0 place-items-center border-2 border-ink ${style.bg}`}>
                      {style.icon}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-black leading-snug">{toast.title}</p>
                      {toast.description && (
                        <p className="mt-0.5 text-[11px] font-medium leading-snug text-ink/60">
                          {toast.description}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => dismiss(toast.id)}
                      aria-label={`Dismiss ${toast.title}`}
                      className="grid h-5 w-5 shrink-0 place-items-center border border-ink bg-white text-[10px] font-black transition hover:bg-rose-200"
                    >
                      ✕
                    </button>
                  </div>

                  {toast.action && (
                    <div className="border-t-2 border-ink">
                      <button
                        type="button"
                        onClick={() => dismiss(toast.id)}
                        className="w-full bg-sky-200 px-3 py-1.5 text-left font-mono text-[11px] font-black uppercase transition hover:bg-sky-300"
                      >
                        {toast.action}
                      </button>
                    </div>
                  )}

                  <div className="h-1.5 w-full bg-paper" aria-hidden>
                    <fm.div
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: motion ? 0.1 : 0 }}
                      className={`h-full ${toast.paused ? "bg-ink/30" : "bg-ink"}`}
                    />
                  </div>
                </fm.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <div className="flex items-center gap-2 border-2 border-ink bg-white p-3 text-xs font-bold shadow-[3px_3px_0_0_#0a0a0a]">
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden />
          <span className="truncate">Order #1042 confirmed</span>
        </div>
        <div className="flex items-center gap-2 rounded-full border-2 border-ink bg-amber-100 px-3 py-2 text-xs font-bold">
          <Info className="h-3.5 w-3.5 shrink-0" aria-hidden />
          <span className="truncate">Draft saved automatically</span>
        </div>
        <div className="border-2 border-ink bg-ink p-3 font-mono text-[11px] font-bold text-paper shadow-[3px_3px_0_0_#ffb703]">
          role=&quot;status&quot; · aria-live=&quot;polite&quot;
        </div>
      </div>
    </div>
  );
}

function ModalPreview() {
  const [active, setActive] = useState<"publish" | "delete" | "form" | null>(null);
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3">
        <fm.button type="button" whileTap={{ scale: 0.95 }} onClick={() => setActive("publish")} className="border-2 border-ink bg-sky-300 px-3.5 py-2 text-xs font-black shadow-[3px_3px_0_0_#0a0a0a]">
          Publish Modal
        </fm.button>
        <fm.button type="button" whileTap={{ scale: 0.95 }} onClick={() => setActive("delete")} className="border-2 border-ink bg-rose-300 px-3.5 py-2 text-xs font-black shadow-[3px_3px_0_0_#0a0a0a]">
          Danger Modal
        </fm.button>
        <fm.button type="button" whileTap={{ scale: 0.95 }} onClick={() => setActive("form")} className="border-2 border-ink bg-violet-300 px-3.5 py-2 text-xs font-black shadow-[3px_3px_0_0_#0a0a0a]">
          Form Dialog
        </fm.button>
      </div>
      <AnimatePresence mode="wait">
        {active && (
          <fm.div
            key={active}
            initial={{ opacity: 0, scale: 0.92, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 10 }}
            transition={{ type: "spring", stiffness: 400, damping: 24 }}
            className="max-w-md border-2 border-ink bg-white shadow-[6px_6px_0_0_#0a0a0a]"
          >
            <div className={`flex items-center justify-between border-b-2 border-ink px-4 py-2.5 ${active === "delete" ? "bg-rose-300" : active === "form" ? "bg-violet-300" : "bg-saffron"}`}>
              <span className="font-mono text-xs font-black uppercase">
                {active === "delete" ? "Delete Project?" : active === "form" ? "Invite Member" : "Publish Changes?"}
              </span>
              <button type="button" onClick={() => setActive(null)} className="border border-ink bg-white px-1.5 text-xs font-black">✕</button>
            </div>
            <div className="p-4 text-xs font-bold text-ink/80">
              {active === "delete" && "This action cannot be undone. All project tokens will be removed."}
              {active === "publish" && "Your updates will go live immediately for all users."}
              {active === "form" && (
                <input type="email" placeholder="teammate@company.lk" className="w-full border-2 border-ink bg-paper px-3 py-2 text-xs font-bold outline-none" />
              )}
            </div>
            <div className="flex justify-end gap-2 border-t-2 border-ink/15 bg-paper px-4 py-2.5">
              <button type="button" onClick={() => setActive(null)} className="border-2 border-ink bg-white px-3 py-1 text-xs font-bold">Cancel</button>
              <button type="button" onClick={() => setActive(null)} className={`border-2 border-ink px-3 py-1 text-xs font-black ${active === "delete" ? "bg-red-400" : "bg-emerald-300"}`}>
                {active === "delete" ? "Delete" : active === "form" ? "Send Invite" : "Publish"}
              </button>
            </div>
          </fm.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ProgressBarPreview() {
  const [val, setVal] = useState(65);
  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        {[25, 65, 100].map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => setVal(n)}
            className={`border-2 border-ink px-2.5 py-1 font-mono text-xs font-black ${
              val === n ? "bg-sky-300" : "bg-white"
            }`}
          >
            {n}%
          </button>
        ))}
      </div>
      {/* Brutal bar */}
      <div className="h-5 w-full overflow-hidden border-2 border-ink bg-paper shadow-[3px_3px_0_0_#0a0a0a]">
        <fm.div
          animate={{ width: `${val}%` }}
          transition={{ type: "spring", stiffness: 260, damping: 24 }}
          className="h-full bg-emerald-300"
        />
      </div>
      {/* Segmented bar */}
      <div className="grid grid-cols-4 gap-1.5">
        {[25, 50, 75, 100].map((step) => (
          <div
            key={step}
            className={`h-3 border-2 border-ink ${val >= step ? "bg-violet-300" : "bg-white"}`}
          />
        ))}
      </div>
    </div>
  );
}

function RatingPreview() {
  const [stars, setStars] = useState(4);
  const [vote, setVote] = useState<"up" | "down" | null>("up");
  return (
    <div className="flex flex-wrap items-center gap-6">
      <div className="flex items-center gap-1 border-2 border-ink bg-paper p-2 shadow-[3px_3px_0_0_#0a0a0a]">
        {[1, 2, 3, 4, 5].map((n) => (
          <fm.button
            key={n}
            type="button"
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setStars(n)}
            aria-label={`Rate ${n} stars`}
          >
            <Star className={`h-5 w-5 ${n <= stars ? "fill-amber-400 text-ink" : "text-ink/30"}`} />
          </fm.button>
        ))}
      </div>

      <div className="inline-flex divide-x-2 divide-ink border-2 border-ink bg-white shadow-[3px_3px_0_0_#0a0a0a]">
        <button
          type="button"
          onClick={() => setVote("up")}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-black ${vote === "up" ? "bg-emerald-300" : "bg-white"}`}
        >
          <ThumbsUp className="h-3.5 w-3.5" /> Helpful
        </button>
        <button
          type="button"
          onClick={() => setVote("down")}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-black ${vote === "down" ? "bg-rose-300" : "bg-white"}`}
        >
          <ThumbsDown className="h-3.5 w-3.5" /> No
        </button>
      </div>
    </div>
  );
}

function ConfettiPreview() {
  const [burst, setBurst] = useState(0);
  return (
    <div className="space-y-3">
      <fm.button
        type="button"
        whileTap={{ scale: 0.92 }}
        onClick={() => setBurst((b) => b + 1)}
        className="inline-flex items-center gap-2 border-2 border-ink bg-saffron px-4 py-2 text-xs font-black shadow-[3px_3px_0_0_#0a0a0a]"
      >
        <Sparkles className="h-4 w-4" /> Celebrate! ({burst})
      </fm.button>
      {burst > 0 && (
        <div key={burst} className="flex gap-2">
          {["bg-sky-300", "bg-rose-300", "bg-emerald-300", "bg-violet-300", "bg-amber-300"].map((bg, i) => (
            <fm.span
              key={i}
              initial={{ opacity: 1, y: 0, scale: 0.5, rotate: 0 }}
              animate={{ opacity: 0, y: -28, scale: 1.3, rotate: i % 2 === 0 ? 45 : -45 }}
              transition={{ duration: 0.7, delay: i * 0.04 }}
              className={`inline-block h-4 w-4 border-2 border-ink ${bg}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

const initialChips = ["React", "Sinhala", "LKR", "Colombo"];

function StatusBadgePreview({ motion }: { motion: boolean }) {
  const [chips, setChips] = useState(initialChips);
  const [filters, setFilters] = useState(["Design", "Localization"]);
  const [count, setCount] = useState(0);

  function toggleFilter(name: string) {
    setFilters((current) =>
      current.includes(name)
        ? current.filter((item) => item !== name)
        : [...current, name]
    );
  }

  return (
    <div className="space-y-7">
      <div>
        <p className="mb-2 font-mono text-[10px] font-black uppercase tracking-widest text-ink/50">
          Status badges &amp; sizes
        </p>
        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-black">
          <span className="inline-flex items-center gap-1.5 border-2 border-ink bg-emerald-300 px-2.5 py-0.5">
            <span className="relative flex h-2 w-2">
              {motion && (
                <fm.span
                  animate={{ scale: [1, 1.9, 1], opacity: [0.8, 0, 0.8] }}
                  transition={{ repeat: Infinity, duration: 1.6 }}
                  className="absolute inset-0 rounded-full bg-ink"
                />
              )}
              <span className="relative h-2 w-2 rounded-full bg-ink" />
            </span>
            ACTIVE
          </span>
          <span className="border-2 border-ink bg-amber-300 px-2.5 py-0.5">PENDING</span>
          <span className="border-2 border-ink bg-rose-300 px-2.5 py-0.5">FAILED</span>
          <span className="border-2 border-ink bg-white px-2.5 py-0.5 text-ink">BETA</span>
          <span className="rounded-full border-2 border-ink bg-violet-300 px-3 py-0.5">NEW</span>
          <span className="border-2 border-ink bg-sky-200 px-1.5 py-0.5 text-[9px]">SM</span>
          <span className="border-2 border-ink bg-sky-300 px-2.5 py-0.5 text-[11px]">MD</span>
          <span className="border-2 border-ink bg-sky-400 px-3 py-1 text-xs">LG</span>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <p className="mb-2 font-mono text-[10px] font-black uppercase tracking-widest text-ink/50">
            Dismissible chips
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <AnimatePresence mode="popLayout">
              {chips.map((chip) => (
                <fm.button
                  key={chip}
                  type="button"
                  layout
                  initial={motion ? { opacity: 0, scale: 0.85, y: 6 } : false}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={motion ? { opacity: 0, scale: 0.7 } : { opacity: 0 }}
                  whileTap={motion ? { scale: 0.94 } : undefined}
                  transition={{ type: "spring", stiffness: 420, damping: 26, duration: motion ? undefined : 0 }}
                  onClick={() => setChips((current) => current.filter((item) => item !== chip))}
                  className="inline-flex items-center gap-1.5 border-2 border-ink bg-white px-2.5 py-1 text-xs font-bold shadow-[2px_2px_0_0_#0a0a0a]"
                >
                  {chip}
                  <X className="h-3 w-3" aria-hidden />
                  <span className="sr-only">Remove {chip} filter</span>
                </fm.button>
              ))}
            </AnimatePresence>
            {chips.length === 0 && (
              <button
                type="button"
                onClick={() => setChips(initialChips)}
                className="border-2 border-ink bg-saffron px-2.5 py-1 font-mono text-[11px] font-black uppercase"
              >
                Reset chips
              </button>
            )}
          </div>
        </div>

        <div>
          <p className="mb-2 font-mono text-[10px] font-black uppercase tracking-widest text-ink/50">
            Selectable filters
          </p>
          <div className="flex flex-wrap gap-2">
            {["Design", "Engineering", "Localization", "Accessibility"].map((name) => {
              const selected = filters.includes(name);
              return (
                <fm.button
                  key={name}
                  type="button"
                  aria-pressed={selected}
                  whileTap={motion ? { scale: 0.94 } : undefined}
                  animate={motion ? { y: selected ? -2 : 0, scale: selected ? 1.02 : 1 } : { y: 0, scale: 1 }}
                  transition={{ type: "spring", stiffness: 460, damping: 22, duration: motion ? undefined : 0 }}
                  onClick={() => toggleFilter(name)}
                  className={`inline-flex items-center gap-1.5 border-2 border-ink px-2.5 py-1 text-xs font-bold transition-colors ${
                    selected ? "bg-lime shadow-[2px_2px_0_0_#0a0a0a]" : "bg-white hover:bg-paper"
                  }`}
                >
                  {selected && <Check className="h-3 w-3" aria-hidden />}
                  {name}
                </fm.button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-5">
        <div>
          <p className="mb-2 font-mono text-[10px] font-black uppercase tracking-widest text-ink/50">
            Notification count
          </p>
          <button
            type="button"
            onClick={() => setCount((value) => value + 1)}
            aria-label={`Notifications: ${count + 3} unread`}
            className="relative grid h-11 w-11 place-items-center border-2 border-ink bg-white shadow-[3px_3px_0_0_#0a0a0a] transition active:translate-x-[3px] active:translate-y-[3px] active:shadow-none"
          >
            <Activity className="h-5 w-5" aria-hidden />
            <fm.span
              key={count}
              initial={motion ? { scale: 0.5, rotate: -12, opacity: 0 } : false}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ type: "spring", stiffness: 520, damping: 16, duration: motion ? undefined : 0 }}
              className="absolute -right-2 -top-2 grid h-5 min-w-5 place-items-center rounded-full border-2 border-ink bg-pink px-1 font-mono text-[9px] font-black text-ink"
            >
              {count + 3 > 9 ? "9+" : count + 3}
            </fm.span>
          </button>
        </div>

        <div>
          <p className="mb-2 font-mono text-[10px] font-black uppercase tracking-widest text-ink/50">
            Sticker badge
          </p>
          <fm.span
            whileHover={motion ? { rotate: -3, y: -3, scale: 1.04 } : undefined}
            whileTap={motion ? { scale: 0.95 } : undefined}
            transition={{ type: "spring", stiffness: 420, damping: 20 }}
            className="inline-block -rotate-2 border-2 border-ink bg-pink px-3 py-1.5 font-mono text-[11px] font-black uppercase tracking-wider text-ink shadow-[3px_3px_0_0_#0a0a0a]"
          >
            New drop
          </fm.span>
        </div>

        <div>
          <p className="mb-2 font-mono text-[10px] font-black uppercase tracking-widest text-ink/50">
            Sinhala &amp; Tamil padding
          </p>
          <div className="flex flex-wrap gap-2">
            <span lang="si" className="border-2 border-ink bg-saffron px-3 py-1 text-sm font-bold leading-[1.7]">
              නවතම
            </span>
            <span lang="ta" className="border-2 border-ink bg-teal/25 px-3 py-1 text-sm font-bold leading-[1.7]">
              புதியது
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

const makeFbConfig = (
  title: string,
  description: string,
  compName: string,
  preview: (motion: boolean) => ReactNode,
): FeedbackDocConfig => ({
  title,
  description,
  fileName: `${compName}Demo.tsx`,
  mdName: `${compName.toLowerCase()}.md`,
  tsxCode: () =>
    `import { ${compName} } from "@sero-ui/react";\n\nexport function ${compName}Demo() {\n  return <${compName} />;\n}`,
  mdCode: () =>
    `# ${compName} — Sero UI Skill\n\n## Variations\n- Brutal, Outline, Tinted, and Minimal formats\n- Spring entrance & exit animations via motion/react`,
  propsList: [
    { name: "variant", type: '"brutal" | "tinted" | "outline" | "minimal"', defaultVal: '"brutal"', description: "Visual style format." },
    { name: "className", type: "string", defaultVal: "—", description: "Optional Tailwind classes." },
  ],
  renderPreview: (motion) => (
    <fm.div
      initial={motion ? { opacity: 0, y: 10, scale: 0.99 } : false}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 360, damping: 24, duration: motion ? undefined : 0 }}
    >
      {preview(motion)}
    </fm.div>
  ),
});

export const feedbackCatalog: Record<string, FeedbackDocConfig> = {
  toast: makeFbConfig(
    "Toast",
    "Success, error, warning, and info toasts with an auto-dismiss timer, pause on hover/focus, stacked queue, undo action, and position options.",
    "Toast",
    (motion) => (
      <div className="space-y-5">
        <ToastPreview motion={motion} />
        <p className="text-xs font-bold leading-relaxed text-ink/60">
          Use role=&quot;status&quot; for polite updates and role=&quot;alert&quot; for errors. Toasts never steal
          focus, pause their timer while hovered or focused, and respect reduced motion
          {motion ? " (currently on)" : " (currently off)"}.
        </p>
      </div>
    )
  ),
  "alert-banner": makeFbConfig("Alert / Banner", "Brutal strip, soft callout, and minimal inline rule alerts.", "AlertBanner", () => (
    <div className="space-y-3">
      <fm.div whileHover={{ x: 4 }} transition={{ type: "spring", stiffness: 400, damping: 22 }} className="flex items-center gap-2 border-2 border-ink bg-amber-200 p-3 text-xs font-black shadow-[3px_3px_0_0_#0a0a0a]">
        <fm.span animate={{ rotate: [0, -10, 10, 0] }} transition={{ repeat: Infinity, duration: 2.5, repeatDelay: 1 }}>
          <AlertTriangle className="h-4 w-4 shrink-0" />
        </fm.span>
        Brutal Strip: Scheduled maintenance at 2:00 AM IST.
      </fm.div>
      <fm.div whileHover={{ x: 4 }} className="border-l-4 border-sky-500 bg-sky-100 p-3 text-xs font-bold">
        Inline Rule: Your Sinhala font pack is ready.
      </fm.div>
    </div>
  )),
  "modal-dialog": makeFbConfig("Modal / Dialog", "Spring-animated brutalist and clean dialog boxes.", "ModalDialog", () => <ModalPreview />),
  "drawer-bottom-sheet": makeFbConfig("Drawer / Bottom Sheet", "Slide-in side panel and mobile bottom sheet with drag handle.", "BottomSheet", () => (
    <div className="grid gap-4 sm:grid-cols-2">
      <fm.div whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 380, damping: 20 }} className="cursor-pointer border-2 border-ink bg-paper p-3 shadow-[3px_3px_0_0_#0a0a0a]">
        <div className="mx-auto mb-2 h-1.5 w-10 rounded-full bg-ink/40" />
        <p className="text-center font-mono text-xs font-black">Bottom Sheet</p>
      </fm.div>
      <fm.div whileHover={{ x: 6 }} transition={{ type: "spring", stiffness: 380, damping: 20 }} className="cursor-pointer border-l-4 border-ink bg-sky-100 p-3 font-mono text-xs font-black">
        Side Drawer Panel
      </fm.div>
    </div>
  )),
  popover: makeFbConfig("Popover", "Floating brutalist, profile, and share popovers.", "Popover", () => (
    <div className="flex flex-wrap items-start gap-4">
      <fm.div whileHover={{ scale: 1.04, y: -3 }} className="cursor-pointer border-2 border-ink bg-white p-3 text-xs font-bold shadow-[4px_4px_0_0_#0a0a0a]">
        <p className="font-mono text-[10px] font-black uppercase text-ink/60">Quick Info</p>
        <p className="mt-1">Click outside or press Esc to close.</p>
      </fm.div>
      <fm.div whileHover={{ scale: 1.04, y: -3 }} className="cursor-pointer border-2 border-ink bg-sky-100 p-3 text-xs font-bold shadow-[4px_4px_0_0_#0a0a0a]">
        <p className="font-mono text-[10px] font-black uppercase">Share Link</p>
        <div className="mt-1.5 flex gap-1.5 font-mono text-[10px]">
          <span className="border border-ink bg-emerald-300 px-2 py-0.5 font-black">WhatsApp</span>
          <span className="border border-ink bg-white px-2 py-0.5 font-black">Copy</span>
        </div>
      </fm.div>
    </div>
  )),
  tooltip: makeFbConfig("Tooltip", "High-contrast dark, pill, accent, and warning tooltips.", "Tooltip", () => (
    <div className="flex flex-wrap gap-3">
      <fm.span whileHover={{ y: -4, scale: 1.06 }} className="cursor-pointer border-2 border-ink bg-ink px-2.5 py-1 font-mono text-xs font-bold text-paper shadow-[2px_2px_0_0_#ffb703]">Copy (Ctrl+C)</fm.span>
      <fm.span whileHover={{ y: -4, scale: 1.06 }} className="cursor-pointer rounded-full border-2 border-ink bg-sky-200 px-3 py-1 font-mono text-xs font-bold">Hover hint</fm.span>
      <fm.span whileHover={{ y: -4, scale: 1.06 }} className="cursor-pointer border-2 border-ink bg-saffron px-2.5 py-1 font-mono text-xs font-black">Shortcut: /</fm.span>
      <fm.span whileHover={{ y: -4, scale: 1.06 }} className="cursor-pointer border-2 border-ink bg-rose-300 px-2.5 py-1 font-mono text-xs font-black">Irreversible!</fm.span>
    </div>
  )),
  "hover-card": makeFbConfig("Hover Card", "Rich preview cards for repos, users, and links.", "HoverCard", () => (
    <div className="grid gap-4 sm:grid-cols-2">
      <fm.div whileHover={{ y: -4 }} className="border-2 border-ink bg-rose-100 p-3.5 text-xs font-bold shadow-[4px_4px_0_0_#0a0a0a]">
        <p className="font-black">@sero-ui/react</p>
        <p className="mt-1 text-ink/75">MIT-licensed Lanka Brutal React library.</p>
      </fm.div>
      <fm.div whileHover={{ y: -4 }} className="flex items-center gap-3 border-2 border-ink bg-sky-100 p-3.5 text-xs font-bold shadow-[4px_4px_0_0_#0a0a0a]">
        <span className="grid h-9 w-9 shrink-0 place-items-center border-2 border-ink bg-saffron font-black">K</span>
        <div>
          <p className="font-black">Kavindi Perera</p>
          <p className="font-mono text-[10px] text-ink/60">Colombo · 42 repos</p>
        </div>
      </fm.div>
    </div>
  )),
  spinner: makeFbConfig("Spinner", "Ring, button, brutal block, and bouncing 3-dot loaders.", "Spinner", () => (
    <div className="flex flex-wrap items-center gap-6">
      <LoaderCircle className="h-6 w-6 animate-spin text-ink" />
      <span className="inline-flex items-center gap-2 border-2 border-ink bg-saffron px-3 py-1.5 text-xs font-black shadow-[2px_2px_0_0_#0a0a0a]">
        <LoaderCircle className="h-3.5 w-3.5 animate-spin" /> Loading...
      </span>
      <fm.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1.4, ease: "linear" }} className="h-7 w-7 border-2 border-ink bg-sky-300" />
      <div className="flex gap-1.5">
        {[0, 1, 2].map((i) => (
          <fm.span key={i} animate={{ y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 0.7, delay: i * 0.15 }} className="h-2.5 w-2.5 rounded-full border border-ink bg-violet-400" />
        ))}
      </div>
    </div>
  )),
  "progress-bar": makeFbConfig("Progress Bar", "Spring-animated determinate and segmented progress bars.", "ProgressBar", () => <ProgressBarPreview />),
  skeleton: makeFbConfig("Skeleton", "Profile row, media card, and table row loading placeholders.", "Skeleton", () => (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="flex items-center gap-3 border-2 border-ink bg-white p-4">
        <div className="h-10 w-10 animate-pulse rounded-full bg-ink/15" />
        <div className="flex-1 space-y-2">
          <div className="h-3 w-3/4 animate-pulse bg-ink/15" />
          <div className="h-2.5 w-1/2 animate-pulse bg-ink/10" />
        </div>
      </div>
      <div className="space-y-2.5 border-2 border-ink bg-white p-4">
        <div className="h-16 w-full animate-pulse bg-ink/15" />
        <div className="h-3 w-2/3 animate-pulse bg-ink/15" />
      </div>
    </div>
  )),
  "empty-state": makeFbConfig("Empty State", "Brutalist empty state with icon, message, and primary CTA.", "EmptyState", () => (
    <div className="border-2 border-dashed border-ink bg-paper p-6 text-center">
      <p className="font-black">No orders yet</p>
      <p className="mt-1 text-xs font-bold text-ink/60">Create your first order to see it here.</p>
      <button type="button" className="mt-3 border-2 border-ink bg-saffron px-3 py-1.5 text-xs font-black shadow-[2px_2px_0_0_#0a0a0a]">New Order</button>
    </div>
  )),
  "error-state": makeFbConfig("Error State", "500 Server Error and 404 Not Found brutalist cards.", "ErrorState", () => (
    <div className="grid gap-4 sm:grid-cols-2">
      <fm.div whileHover={{ y: -3 }} className="border-2 border-ink bg-rose-200 p-4 shadow-[4px_4px_0_0_#0a0a0a]">
        <p className="font-mono text-xs font-black uppercase">500 · Server Error</p>
        <p className="mt-1 text-xs font-bold">Could not load data. Please try again.</p>
        <button type="button" className="mt-2 border-2 border-ink bg-white px-3 py-1 text-xs font-black">Retry</button>
      </fm.div>
      <fm.div whileHover={{ y: -3 }} className="border-2 border-ink bg-amber-200 p-4 shadow-[4px_4px_0_0_#0a0a0a]">
        <p className="font-mono text-xs font-black uppercase">404 · Not Found</p>
        <p className="mt-1 text-xs font-bold">This page moved or no longer exists.</p>
        <button type="button" className="mt-2 border-2 border-ink bg-white px-3 py-1 text-xs font-black">Go Home</button>
      </fm.div>
    </div>
  )),
  "success-state": makeFbConfig("Success State", "Payment successful and order confirmed cards.", "SuccessState", () => (
    <div className="grid gap-4 sm:grid-cols-2">
      <fm.div whileHover={{ y: -3 }} className="flex items-center gap-3 border-2 border-ink bg-emerald-200 p-4 shadow-[4px_4px_0_0_#0a0a0a]">
        <CheckCircle2 className="h-6 w-6 shrink-0" />
        <div className="text-xs font-bold">
          <p className="font-black">Payment Successful!</p>
          <p className="text-ink/75">LKR 4,500 · Receipt emailed.</p>
        </div>
      </fm.div>
      <fm.div whileHover={{ y: -3 }} className="flex items-center gap-3 border-2 border-ink bg-sky-200 p-4 shadow-[4px_4px_0_0_#0a0a0a]">
        <Sparkles className="h-6 w-6 shrink-0" />
        <div className="text-xs font-bold">
          <p className="font-black">Order #1042 Dispatched</p>
          <p className="text-ink/75">Arriving in Colombo today.</p>
        </div>
      </fm.div>
    </div>
  )),
  confirmation: makeFbConfig("Confirmation", "Destructive delete and unsaved changes confirmation bars.", "Confirmation", () => (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3 border-2 border-ink bg-rose-100 p-3 text-xs font-bold shadow-[3px_3px_0_0_#0a0a0a]">
        <span>Delete this project permanently?</span>
        <div className="flex gap-2">
          <button type="button" className="border-2 border-ink bg-white px-2.5 py-1 font-bold">Cancel</button>
          <button type="button" className="border-2 border-ink bg-red-400 px-2.5 py-1 font-black">Delete</button>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-2 border-ink bg-amber-100 p-3 text-xs font-bold shadow-[3px_3px_0_0_#0a0a0a]">
        <span>You have unsaved changes.</span>
        <div className="flex gap-2">
          <button type="button" className="border-2 border-ink bg-white px-2.5 py-1 font-bold">Discard</button>
          <button type="button" className="border-2 border-ink bg-emerald-300 px-2.5 py-1 font-black">Save Now</button>
        </div>
      </div>
    </div>
  )),
  "form-validation-message": makeFbConfig("Form Validation Message", "Error, success, warning, and helper field messages.", "FormValidation", () => (
    <div className="space-y-2 text-xs font-bold">
      <p className="flex items-center gap-1.5 text-red-600"><X className="h-3.5 w-3.5" /> Please enter a valid Sri Lankan NIC.</p>
      <p className="flex items-center gap-1.5 text-emerald-700"><Check className="h-3.5 w-3.5" /> Phone number verified (+94 77 123 4567).</p>
      <p className="flex items-center gap-1.5 text-amber-700"><AlertTriangle className="h-3.5 w-3.5" /> Password is weak — add a number.</p>
      <p className="flex items-center gap-1.5 text-ink/60"><Info className="h-3.5 w-3.5" /> Supports both old (9+V) and new (12-digit) NICs.</p>
    </div>
  )),
  "status-badge": {
    title: "Status Badge / Tag / Chip",
    description:
      "Live status badges, count pills, dismissible chips, selectable filter chips, sticker badges, and Sinhala-safe padding.",
    fileName: "StatusBadgeDemo.tsx",
    mdName: "status-badge.md",
    tsxCode: () => `import { Badge, Chip } from "@sero-ui/react";

export function StatusBadgeDemo() {
  return (
    <div className="flex flex-wrap gap-2">
      <Badge tone="success" dot pulse>Active</Badge>
      <Badge tone="warning">Pending</Badge>
      <Badge tone="danger">Failed</Badge>
      <Badge tone="neutral" variant="outline">Beta</Badge>
      <Badge count={9} max={9} />
      <Chip removable onRemove={() => {}}>React</Chip>
      <Chip selectable selected onSelectedChange={() => {}}>Design</Chip>
    </div>
  );
}`,
    mdCode: () => `# StatusBadge - Sero UI Skill

## Variants
- Status badges: solid, soft, outline, brutal; semantic tones, live dot, and sizes.
- Notification count badge with max overflow ("9+").
- Dismissible chip with a real remove button and aria-label.
- Selectable filter chip using aria-pressed.
- Sticker badge for playful highlights.
- Sinhala and Tamil labels keep mixed case and generous vertical padding.

## Rules
- Never use color alone for status; include text or an icon.
- Use at least 2px ink borders in the Bold theme.
- Animate dismissal with a scale/fade, or instantly when motion is off.`,
    propsList: [
      { name: "tone", type: '"neutral" | "primary" | "success" | "warning" | "danger" | "info"', defaultVal: '"neutral"', description: "Semantic color treatment." },
      { name: "variant", type: '"solid" | "soft" | "outline" | "brutal"', defaultVal: '"solid"', description: "Visual format for the badge." },
      { name: "size", type: '"sm" | "md" | "lg"', defaultVal: '"md"', description: "Controls padding and font size." },
      { name: "dot", type: "boolean", defaultVal: "false", description: "Shows a status dot; add pulse for live states." },
      { name: "count", type: "number", defaultVal: "-", description: "Renders a numeric notification pill." },
      { name: "max", type: "number", defaultVal: "9", description: "Maximum count before showing a plus suffix." },
      { name: "removable", type: "boolean", defaultVal: "false", description: "Adds a dismiss button to a chip." },
      { name: "selected", type: "boolean", defaultVal: "false", description: "Marks a filter chip as selected." },
    ],
    renderPreview: (motion) => (
      <fm.div
        initial={motion ? { opacity: 0, y: 10, scale: 0.99 } : false}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 360, damping: 24, duration: motion ? undefined : 0 }}
      >
        <StatusBadgePreview motion={motion} />
      </fm.div>
    ),
  },
  "notification-list": makeFbConfig("Notification List", "Unread alert rows with timestamps.", "NotificationList", () => (
    <div className="max-w-sm divide-y-2 divide-ink border-2 border-ink bg-white text-xs font-bold shadow-[3px_3px_0_0_#0a0a0a]">
      <fm.div whileHover={{ x: 4 }} className="flex cursor-pointer items-center gap-2 bg-sky-100 p-3"><Bell className="h-4 w-4" /> New order received · 2m ago</fm.div>
      <fm.div whileHover={{ x: 4 }} className="cursor-pointer p-3 text-ink/70">Weekly report is ready · 1h ago</fm.div>
    </div>
  )),
  "cookie-consent": makeFbConfig("Cookie Consent", "Brutalist cookie bar with Accept & Preferences.", "CookieConsent", () => (
    <fm.div whileHover={{ y: -2 }} className="flex flex-wrap items-center justify-between gap-3 border-2 border-ink bg-amber-100 p-3 text-xs font-bold shadow-[4px_4px_0_0_#0a0a0a]">
      <span className="flex items-center gap-2"><Cookie className="h-4 w-4" /> We use essential cookies only.</span>
      <div className="flex gap-2">
        <fm.button type="button" whileTap={{ scale: 0.94 }} className="border-2 border-ink bg-white px-2.5 py-1">Settings</fm.button>
        <fm.button type="button" whileTap={{ scale: 0.94 }} className="border-2 border-ink bg-emerald-300 px-2.5 py-1 font-black">Accept</fm.button>
      </div>
    </fm.div>
  )),
  "rating-feedback": makeFbConfig("Rating / Feedback", "Interactive 5-star rating and thumbs up/down widget.", "RatingFeedback", () => <RatingPreview />),
  "survey-nps-prompt": makeFbConfig("Survey / NPS Prompt", "0–10 NPS strip and 3-emoji quick pulse.", "NpsPrompt", () => (
    <div className="space-y-4">
      <div className="space-y-2">
        <p className="text-xs font-black">How likely are you to recommend Sero UI?</p>
        <div className="flex flex-wrap gap-1">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
            <fm.button key={n} type="button" whileHover={{ y: -3, scale: 1.1 }} whileTap={{ scale: 0.9 }} className="h-8 w-8 border-2 border-ink bg-white font-mono text-xs font-black hover:bg-saffron">{n}</fm.button>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-2">
        <span className="font-mono text-xs font-bold text-ink/60">Quick Pulse:</span>
        {["😞", "😐", "😄"].map((emoji) => (
          <fm.button key={emoji} type="button" whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }} className="border-2 border-ink bg-paper px-2.5 py-1 text-base shadow-[2px_2px_0_0_#0a0a0a]">
            {emoji}
          </fm.button>
        ))}
      </div>
    </div>
  )),
  "loading-overlay": makeFbConfig("Loading Overlay", "Centered pill, frosted blur, and top-bar sync overlays.", "LoadingOverlay", () => (
    <div className="grid gap-4 sm:grid-cols-3">
      <div className="relative grid h-24 place-items-center border-2 border-ink bg-paper">
        <div className="inline-flex items-center gap-2 border-2 border-ink bg-white px-3 py-1.5 text-xs font-black shadow-[2px_2px_0_0_#0a0a0a]">
          <LoaderCircle className="h-4 w-4 animate-spin" /> Syncing...
        </div>
      </div>
      <div className="relative grid h-24 place-items-center border-2 border-ink bg-sky-100/80 backdrop-blur-sm">
        <div className="inline-flex items-center gap-2 border-2 border-ink bg-saffron px-3 py-1.5 font-mono text-[11px] font-black">
          <LoaderCircle className="h-3.5 w-3.5 animate-spin" /> Uploading
        </div>
      </div>
      <div className="relative flex h-24 flex-col justify-between border-2 border-ink bg-white">
        <div className="h-1.5 w-full overflow-hidden bg-paper">
          <fm.div animate={{ x: ["-100%", "100%"] }} transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }} className="h-full w-1/2 bg-violet-400" />
        </div>
        <p className="pb-6 text-center font-mono text-[11px] font-bold text-ink/60">Top-Bar Loader</p>
      </div>
    </div>
  )),
  "offline-banner": makeFbConfig("Offline Banner", "Full-width warning strip and compact floating retry pill.", "OfflineBanner", () => (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2 border-2 border-ink bg-rose-300 px-4 py-2 text-xs font-black shadow-[3px_3px_0_0_#0a0a0a]">
        <span className="flex items-center gap-2"><WifiOff className="h-4 w-4" /> You&apos;re offline. Changes will sync when reconnected.</span>
      </div>
      <div className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-ink px-3.5 py-1.5 text-xs font-bold text-paper">
        <WifiOff className="h-3.5 w-3.5 text-rose-400" /> Offline
        <button type="button" className="ml-1 rounded-full bg-saffron px-2 py-0.5 font-mono text-[10px] font-black text-ink">Retry</button>
      </div>
    </div>
  )),
  "maintenance-notice": makeFbConfig("Maintenance Notice", "Scheduled window strip and live countdown card.", "MaintenanceNotice", () => (
    <div className="space-y-3">
      <div className="flex items-center gap-2 border-2 border-ink bg-amber-300 px-4 py-2 text-xs font-black shadow-[3px_3px_0_0_#0a0a0a]">
        <Wrench className="h-4 w-4" /> Scheduled maintenance: Sunday 02:00–03:00 IST.
      </div>
      <div className="flex items-center justify-between border-2 border-ink bg-sky-100 px-4 py-2.5 text-xs font-bold">
        <span>Database upgrade in progress</span>
        <span className="border border-ink bg-white px-2 py-0.5 font-mono text-[11px] font-black">00:14:32</span>
      </div>
    </div>
  )),
  "confetti-celebration": makeFbConfig("Confetti / Celebration", "Geometric burst and milestone badge pop.", "Confetti", () => <ConfettiPreview />),
  "inline-status": makeFbConfig("Inline Status", "Compact Saving, Saved, Error, and Offline status indicators.", "InlineStatus", () => (
    <div className="flex flex-wrap gap-4 font-mono text-xs font-bold">
      <span className="inline-flex items-center gap-1.5 text-ink/70"><LoaderCircle className="h-3.5 w-3.5 animate-spin" /> Saving…</span>
      <span className="inline-flex items-center gap-1.5 text-emerald-700"><Check className="h-3.5 w-3.5" /> Saved ✓</span>
      <span className="inline-flex items-center gap-1.5 text-red-600"><X className="h-3.5 w-3.5" /> Sync failed</span>
      <span className="inline-flex items-center gap-1.5 text-amber-700"><WifiOff className="h-3.5 w-3.5" /> Offline</span>
    </div>
  )),
};

export function FeedbackDocPageClient({ slug }: { slug: string }) {
  const config = feedbackCatalog[slug];
  if (!config) return null;
  return <NavDocTemplate {...config} category="Feedback" />;
}
