"use client";

import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { AnimatePresence, motion as fm } from "motion/react";
import {
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  Plus,
  Users,
  X,
} from "lucide-react";
import type { NavPropRow } from "./nav-doc-template";
import { NavDocTemplate } from "./nav-doc-template";

export type DateTimeDocConfig = {
  title: string;
  description: string;
  fileName: string;
  mdName: string;
  tsxCode: (motion: boolean) => string;
  mdCode: (motion: boolean) => string;
  propsList: NavPropRow[];
  renderPreview: (motion: boolean) => ReactNode;
};

/* -------------------------------------------------------------------------- */
/*  Date helpers                                                              */
/* -------------------------------------------------------------------------- */

const LOCALES = {
  en: "en-LK",
  si: "si-LK",
  ta: "ta-LK",
} as const;

type LocaleKey = keyof typeof LOCALES;

const LOCALE_LABELS: Record<LocaleKey, string> = {
  en: "English",
  si: "සිංහල",
  ta: "தமிழ்",
};

const WEEKDAY_KEYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"] as const;

function startOfDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function sameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function addDays(date: Date, days: number) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

function addMonths(date: Date, months: number) {
  return new Date(date.getFullYear(), date.getMonth() + months, 1);
}

function isoKey(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

function monthGrid(year: number, month: number) {
  const first = new Date(year, month, 1);
  const mondayOffset = (first.getDay() + 6) % 7;
  const start = addDays(first, -mondayOffset);
  return Array.from({ length: 42 }, (_, index) => addDays(start, index));
}

function monthLabel(year: number, month: number, locale: LocaleKey) {
  return new Intl.DateTimeFormat(LOCALES[locale], {
    month: "long",
    year: "numeric",
  }).format(new Date(year, month, 1));
}

function weekdayLabel(index: number, locale: LocaleKey) {
  // 2026-06-01 is a Monday, so index 0..6 maps to Mon..Sun.
  const date = new Date(2026, 5, 1 + index);
  return new Intl.DateTimeFormat(LOCALES[locale], { weekday: "short" }).format(date);
}

function fullDateLabel(date: Date, locale: LocaleKey = "en") {
  return new Intl.DateTimeFormat(LOCALES[locale], {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

function longDateLabel(date: Date, locale: LocaleKey = "en") {
  return new Intl.DateTimeFormat(LOCALES[locale], {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

const TODAY = startOfDay(new Date(2026, 11, 18));

function LocaleSwitch({
  locale,
  onChange,
}: {
  locale: LocaleKey;
  onChange: (locale: LocaleKey) => void;
}) {
  return (
    <div
      role="group"
      aria-label="Calendar language"
      className="inline-flex divide-x-2 divide-ink border-2 border-ink bg-white shadow-[2px_2px_0_0_#0a0a0a]"
    >
      {(Object.keys(LOCALES) as LocaleKey[]).map((key) => (
        <button
          key={key}
          type="button"
          lang={key === "si" ? "si" : key === "ta" ? "ta" : "en"}
          aria-pressed={locale === key}
          onClick={() => onChange(key)}
          className={`px-3 py-1 text-[11px] font-black transition ${
            locale === key ? "bg-saffron" : "bg-white hover:bg-paper"
          } ${key === "en" ? "font-mono uppercase" : "leading-[1.7]"}`}
        >
          {LOCALE_LABELS[key]}
        </button>
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Calendar                                                                  */
/* -------------------------------------------------------------------------- */

function CalendarPreview({ motion }: { motion: boolean }) {
  const [locale, setLocale] = useState<LocaleKey>("en");
  const [mode, setMode] = useState<"single" | "range">("single");
  const [direction, setDirection] = useState(1);
  const [viewDate, setViewDate] = useState(new Date(2026, 11, 1));
  const [selected, setSelected] = useState<Date | null>(new Date(2026, 11, 18));
  const [rangeStart, setRangeStart] = useState<Date | null>(new Date(2026, 11, 21));
  const [rangeEnd, setRangeEnd] = useState<Date | null>(new Date(2026, 11, 26));
  const [hovered, setHovered] = useState<Date | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const days = useMemo(
    () => monthGrid(viewDate.getFullYear(), viewDate.getMonth()),
    [viewDate]
  );

  // A few disabled days to demonstrate blocked/blackout dates.
  const disabledKeys = useMemo(
    () => new Set(["2026-12-13", "2026-12-14", "2026-12-25", "2026-12-31"]),
    []
  );

  function isDisabled(date: Date) {
    return disabledKeys.has(isoKey(date));
  }

  function pickDay(date: Date) {
    if (isDisabled(date)) return;
    if (mode === "single") {
      setSelected(date);
      return;
    }
    if (!rangeStart || (rangeStart && rangeEnd)) {
      setRangeStart(date);
      setRangeEnd(null);
      return;
    }
    if (date < rangeStart) {
      setRangeStart(date);
      setRangeEnd(rangeStart);
    } else {
      setRangeEnd(date);
    }
  }

  function inRange(date: Date) {
    if (mode !== "range" || !rangeStart) return false;
    const end = rangeEnd ?? hovered ?? rangeStart;
    const [from, to] = end < rangeStart ? [end, rangeStart] : [rangeStart, end];
    return date >= from && date <= to;
  }

  function isEdge(date: Date) {
    return (
      (rangeStart && sameDay(date, rangeStart)) ||
      (rangeEnd && sameDay(date, rangeEnd)) ||
      (!rangeEnd && hovered && sameDay(date, hovered))
    );
  }

  function moveMonth(delta: number) {
    setDirection(delta);
    setViewDate((current) => addMonths(current, delta));
  }

  function handleKeyDown(event: KeyboardEvent<HTMLElement>, date: Date) {
    const offsets: Record<string, number> = {
      ArrowLeft: -1,
      ArrowRight: 1,
      ArrowUp: -7,
      ArrowDown: 7,
    };
    const offset = offsets[event.key];
    if (!offset) return;
    event.preventDefault();
    let next = addDays(date, offset);
    while (isDisabled(next)) next = addDays(next, offset > 0 ? 1 : -1);
    if (next.getMonth() !== viewDate.getMonth() || next.getFullYear() !== viewDate.getFullYear()) {
      setViewDate(new Date(next.getFullYear(), next.getMonth(), 1));
    }
    window.setTimeout(() => {
      const target = gridRef.current?.querySelector<HTMLButtonElement>(
        `[data-date="${isoKey(next)}"]`
      );
      target?.focus();
    }, 0);
  }

  const weekStart = new Date(2026, 11, 14);
  const weekDays = Array.from({ length: 7 }, (_, index) => addDays(weekStart, index));

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="group"
          aria-label="Selection mode"
          className="inline-flex divide-x-2 divide-ink border-2 border-ink bg-white shadow-[2px_2px_0_0_#0a0a0a]"
        >
          {(["single", "range"] as const).map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={mode === item}
              onClick={() => setMode(item)}
              className={`px-3 py-1 font-mono text-[11px] font-black uppercase transition ${
                mode === item ? "bg-lime" : "bg-white hover:bg-paper"
              }`}
            >
              {item === "single" ? "Single date" : "Range"}
            </button>
          ))}
        </div>
        <LocaleSwitch locale={locale} onChange={setLocale} />
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_17rem]">
        <div className="border-2 border-ink bg-white p-4 shadow-[4px_4px_0_0_#0a0a0a]">
          <div className="mb-4 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => moveMonth(-1)}
              aria-label="Previous month"
              className="grid h-8 w-8 place-items-center border-2 border-ink bg-white transition hover:bg-paper active:translate-x-[2px] active:translate-y-[2px]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden />
            </button>
            <p className="text-sm font-black">{monthLabel(viewDate.getFullYear(), viewDate.getMonth(), locale)}</p>
            <button
              type="button"
              onClick={() => moveMonth(1)}
              aria-label="Next month"
              className="grid h-8 w-8 place-items-center border-2 border-ink bg-white transition hover:bg-paper active:translate-x-[2px] active:translate-y-[2px]"
            >
              <ChevronRight className="h-4 w-4" aria-hidden />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1">
            {WEEKDAY_KEYS.map((key, index) => (
              <div
                key={key}
                className="pb-1 text-center font-mono text-[10px] font-black uppercase tracking-wider text-ink/50"
              >
                {weekdayLabel(index, locale)}
              </div>
            ))}
          </div>

          <fm.div
            key={`${viewDate.getFullYear()}-${viewDate.getMonth()}`}
            ref={gridRef}
            role="grid"
            aria-label={monthLabel(viewDate.getFullYear(), viewDate.getMonth(), locale)}
            initial={motion ? { opacity: 0, x: direction * 24 } : false}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: "spring", stiffness: 340, damping: 28, duration: motion ? undefined : 0 }}
            className="grid grid-cols-7 gap-1"
          >
            {days.map((date) => {
              const outside = date.getMonth() !== viewDate.getMonth();
              const disabled = isDisabled(date);
              const active =
                mode === "single" ? Boolean(selected && sameDay(date, selected)) : isEdge(date);
              const ranged = inRange(date);
              const isToday = sameDay(date, TODAY);

              return (
                <div
                  key={isoKey(date)}
                  role="gridcell"
                  aria-selected={Boolean(active)}
                  className="relative"
                >
                  <fm.button
                    type="button"
                    data-date={isoKey(date)}
                    disabled={disabled}
                    tabIndex={active || (isToday && !selected) ? 0 : -1}
                    aria-pressed={Boolean(active)}
                    aria-label={longDateLabel(date, locale)}
                    aria-current={isToday ? "date" : undefined}
                    onClick={() => pickDay(date)}
                    onMouseEnter={() => mode === "range" && setHovered(date)}
                    onMouseLeave={() => mode === "range" && setHovered(null)}
                    onKeyDown={(event) => handleKeyDown(event, date)}
                    whileTap={motion && !disabled ? { scale: 0.9 } : undefined}
                    whileHover={motion && !disabled ? { y: -2 } : undefined}
                    animate={
                      motion && active
                        ? { scale: [0.92, 1.08, 1] }
                        : { scale: 1 }
                    }
                    transition={{ type: "spring", stiffness: 460, damping: 20, duration: motion ? undefined : 0 }}
                    className={`relative flex h-10 w-full items-center justify-center border-2 text-xs font-black transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ink ${
                      disabled
                        ? "cursor-not-allowed border-transparent text-ink/20 line-through"
                        : active
                          ? "border-ink bg-saffron shadow-[2px_2px_0_0_#0a0a0a]"
                          : ranged
                            ? "border-ink/20 bg-saffron/30"
                            : outside
                              ? "border-transparent text-ink/35 hover:border-ink/30"
                              : "border-transparent hover:border-ink hover:bg-paper"
                    } ${isToday && !active ? "ring-2 ring-inset ring-sky-500" : ""}`}
                  >
                    {date.getDate()}
                  </fm.button>
                </div>
              );
            })}
          </fm.div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t-2 border-ink/10 pt-3">
            <button
              type="button"
              onClick={() => {
                setViewDate(new Date(TODAY.getFullYear(), TODAY.getMonth(), 1));
                setSelected(TODAY);
              }}
              className="border-2 border-ink bg-white px-2.5 py-1 font-mono text-[10px] font-black uppercase shadow-[2px_2px_0_0_#0a0a0a] transition hover:bg-sky-200 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
            >
              Today
            </button>
            <p className="font-mono text-[10px] font-bold text-ink/50">
              Arrow keys move · disabled dates are blocked
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="border-2 border-ink bg-sky-200 p-4 shadow-[4px_4px_0_0_#0a0a0a]">
            <p className="font-mono text-[10px] font-black uppercase tracking-wider text-ink/60">
              {mode === "single" ? "Selected date" : "Selected range"}
            </p>
            <AnimatePresence mode="wait" initial={false}>
              <fm.div
                key={
                  mode === "single"
                    ? `single-${selected ? isoKey(selected) : "none"}`
                    : `range-${rangeStart ? isoKey(rangeStart) : "none"}-${rangeEnd ? isoKey(rangeEnd) : "open"}`
                }
                initial={motion ? { opacity: 0, y: 6 } : false}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: motion ? 0.18 : 0 }}
              >
                <p className="mt-2 text-sm font-black" lang={locale === "si" ? "si" : locale === "ta" ? "ta" : "en"}>
                  {mode === "single"
                    ? selected
                      ? longDateLabel(selected, locale)
                      : "No date selected"
                    : rangeStart && rangeEnd
                      ? `${fullDateLabel(rangeStart, locale)} → ${fullDateLabel(rangeEnd, locale)}`
                      : rangeStart
                        ? `${fullDateLabel(rangeStart, locale)} → pick an end date`
                        : "Pick a start date"}
                </p>
                {mode === "range" && rangeStart && rangeEnd && (
                  <p className="mt-1 font-mono text-[10px] font-bold text-ink/60">
                    {Math.round((rangeEnd.getTime() - rangeStart.getTime()) / 86_400_000) + 1} days
                  </p>
                )}
              </fm.div>
            </AnimatePresence>
          </div>

          <div className="border-2 border-ink bg-white p-4 shadow-[4px_4px_0_0_#0a0a0a]">
            <p className="font-mono text-[10px] font-black uppercase tracking-wider text-ink/60">
              Mini calendar
            </p>
            <div className="mt-3 flex items-center justify-between">
              <span className="text-xs font-black">
                {new Intl.DateTimeFormat(LOCALES[locale], { month: "short", year: "numeric" }).format(TODAY)}
              </span>
              <CalendarDays className="h-3.5 w-3.5" aria-hidden />
            </div>
            <div className="mt-2 grid grid-cols-7 gap-0.5 text-center font-mono text-[9px] font-black text-ink/45">
              {WEEKDAY_KEYS.map((key) => (
                <span key={key}>{weekdayLabel(WEEKDAY_KEYS.indexOf(key), locale).slice(0, 2)}</span>
              ))}
            </div>
            <div className="mt-1 grid grid-cols-7 gap-0.5">
              {monthGrid(TODAY.getFullYear(), TODAY.getMonth())
                .slice(0, 35)
                .map((date) => (
                  <span
                    key={isoKey(date)}
                    className={`grid h-5 place-items-center text-[10px] font-bold ${
                      sameDay(date, TODAY)
                        ? "border border-ink bg-saffron font-black"
                        : date.getMonth() !== TODAY.getMonth()
                          ? "text-ink/25"
                          : "text-ink/70"
                    }`}
                  >
                    {date.getDate()}
                  </span>
                ))}
            </div>
          </div>

          <div className="border-2 border-ink bg-paper p-4 shadow-[4px_4px_0_0_#0a0a0a]">
            <p className="font-mono text-[10px] font-black uppercase tracking-wider text-ink/60">
              Week strip
            </p>
            <div className="mt-3 grid grid-cols-7 gap-1">
              {weekDays.map((date) => {
                const isToday = sameDay(date, TODAY);
                return (
                  <fm.button
                    key={isoKey(date)}
                    type="button"
                    onClick={() => pickDay(date)}
                    whileTap={motion ? { scale: 0.9, y: 2 } : undefined}
                    whileHover={motion ? { y: -2 } : undefined}
                    transition={{ type: "spring", stiffness: 460, damping: 22 }}
                    className={`flex flex-col items-center gap-0.5 border-2 px-0.5 py-1 transition-colors ${
                      isToday
                        ? "border-ink bg-saffron shadow-[2px_2px_0_0_#0a0a0a]"
                        : "border-ink/20 bg-white hover:border-ink"
                    }`}
                  >
                    <span className="font-mono text-[8px] font-black uppercase text-ink/50">
                      {weekdayLabel((date.getDay() + 6) % 7, locale).slice(0, 1)}
                    </span>
                    <span className="text-[11px] font-black">{date.getDate()}</span>
                  </fm.button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Date Picker                                                               */
/* -------------------------------------------------------------------------- */

type Preset = { label: string; range: [Date, Date] };

function buildPresets(): Preset[] {
  return [
    { label: "Today", range: [TODAY, TODAY] },
    { label: "Next 7 days", range: [TODAY, addDays(TODAY, 6)] },
    { label: "Next 14 days", range: [TODAY, addDays(TODAY, 13)] },
    { label: "Rest of month", range: [TODAY, new Date(2026, 11, 31)] },
  ];
}

function MiniMonth({
  viewDate,
  onViewChange,
  locale,
  isSelected,
  onPick,
  motion,
}: {
  viewDate: Date;
  onViewChange: (date: Date) => void;
  locale: LocaleKey;
  isSelected: (date: Date) => boolean;
  onPick: (date: Date) => void;
  motion: boolean;
}) {
  const days = monthGrid(viewDate.getFullYear(), viewDate.getMonth());
  return (
    <div className="p-3">
      <div className="mb-2 flex items-center justify-between">
        <button
          type="button"
          aria-label="Previous month"
          onClick={() => onViewChange(addMonths(viewDate, -1))}
          className="grid h-7 w-7 place-items-center border-2 border-ink bg-white hover:bg-paper"
        >
          <ChevronLeft className="h-3.5 w-3.5" aria-hidden />
        </button>
        <span className="text-xs font-black" lang={locale === "si" ? "si" : locale === "ta" ? "ta" : "en"}>
          {monthLabel(viewDate.getFullYear(), viewDate.getMonth(), locale)}
        </span>
        <button
          type="button"
          aria-label="Next month"
          onClick={() => onViewChange(addMonths(viewDate, 1))}
          className="grid h-7 w-7 place-items-center border-2 border-ink bg-white hover:bg-paper"
        >
          <ChevronRight className="h-3.5 w-3.5" aria-hidden />
        </button>
      </div>
      <div className="grid grid-cols-7 gap-0.5 text-center font-mono text-[9px] font-black uppercase text-ink/45">
        {WEEKDAY_KEYS.map((key, index) => (
          <span key={key}>{weekdayLabel(index, locale).slice(0, 2)}</span>
        ))}
      </div>
      <fm.div
        key={`${viewDate.getFullYear()}-${viewDate.getMonth()}`}
        initial={motion ? { opacity: 0, y: 8, scale: 0.98 } : false}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 380, damping: 26, duration: motion ? undefined : 0 }}
        className="mt-1 grid grid-cols-7 gap-0.5"
      >
        {days.map((date) => {
          const outside = date.getMonth() !== viewDate.getMonth();
          const selected = isSelected(date);
          return (
            <fm.button
              key={isoKey(date)}
              type="button"
              aria-label={longDateLabel(date, locale)}
              aria-pressed={selected}
              onClick={() => onPick(date)}
              whileTap={motion ? { scale: 0.86 } : undefined}
              whileHover={motion ? { y: -2 } : undefined}
              className={`grid h-7 place-items-center border text-[10px] font-bold transition-colors ${
                selected
                  ? "border-ink bg-saffron font-black shadow-[1px_1px_0_0_#0a0a0a]"
                  : outside
                    ? "border-transparent text-ink/25 hover:border-ink/30"
                    : "border-transparent hover:border-ink hover:bg-paper"
              }`}
            >
              {date.getDate()}
            </fm.button>
          );
        })}
      </fm.div>
    </div>
  );
}

function DatePickerPreview({ motion }: { motion: boolean }) {
  const [locale, setLocale] = useState<LocaleKey>("en");
  const [open, setOpen] = useState<"single" | "range" | null>("single");
  const [single, setSingle] = useState<Date | null>(new Date(2026, 11, 21));
  const [range, setRange] = useState<[Date, Date]>([new Date(2026, 11, 18), new Date(2026, 11, 24)]);
  const [pendingStart, setPendingStart] = useState<Date | null>(null);
  const [draftStart, setDraftStart] = useState<Date | null>(null);
  const [singleView, setSingleView] = useState(new Date(2026, 11, 1));
  const [rangeView, setRangeView] = useState(new Date(2026, 11, 1));
  const presets = useMemo(() => buildPresets(), []);

  useEffect(() => {
    if (!open) return;
    function handleKey(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape") setOpen(null);
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open]);

  function applyPreset(preset: Preset) {
    setRange(preset.range);
    setDraftStart(null);
    setPendingStart(null);
    setRangeView(new Date(preset.range[0].getFullYear(), preset.range[0].getMonth(), 1));
    setOpen(null);
  }

  function pickRange(date: Date) {
    if (!draftStart) {
      setDraftStart(date);
      setPendingStart(date);
    } else {
      const next: [Date, Date] = date < draftStart ? [date, draftStart] : [draftStart, date];
      setRange(next);
      setDraftStart(null);
      setPendingStart(null);
      setOpen(null);
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-[10px] font-black uppercase tracking-wider text-ink/55">
          Popover pickers with LK date formatting
        </p>
        <LocaleSwitch locale={locale} onChange={setLocale} />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="relative">
          <label className="mb-1.5 block font-mono text-[10px] font-black uppercase tracking-wider text-ink/70">
            Delivery date
          </label>
          <button
            type="button"
            aria-haspopup="dialog"
            aria-expanded={open === "single"}
            onClick={() => setOpen(open === "single" ? null : "single")}
            className="flex w-full items-center justify-between gap-2 border-2 border-ink bg-white px-3 py-2.5 text-left text-sm font-bold shadow-[3px_3px_0_0_#0a0a0a] transition hover:bg-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            <span className={single ? "" : "text-ink/40"}>
              {single ? longDateLabel(single, locale) : "Pick a date"}
            </span>
            <fm.span
              animate={motion ? { rotate: open === "single" ? 12 : 0, scale: open === "single" ? 1.1 : 1 } : undefined}
              transition={{ type: "spring", stiffness: 420, damping: 20 }}
            >
              <CalendarDays className="h-4 w-4 shrink-0" aria-hidden />
            </fm.span>
          </button>
          <AnimatePresence>
            {open === "single" && (
              <fm.div
                role="dialog"
                aria-label="Choose delivery date"
                initial={motion ? { opacity: 0, y: -8, scale: 0.96 } : false}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={motion ? { opacity: 0, y: -8, scale: 0.96 } : { opacity: 0 }}
                transition={{ type: "spring", stiffness: 380, damping: 26, duration: motion ? undefined : 0 }}
                className="absolute left-0 right-0 top-full z-20 mt-2 origin-top border-2 border-ink bg-white shadow-[5px_5px_0_0_#0a0a0a]"
              >
                <MiniMonth
                  viewDate={singleView}
                  onViewChange={setSingleView}
                  locale={locale}
                  motion={motion}
                  isSelected={(date) => Boolean(single && sameDay(date, single))}
                  onPick={(date) => {
                    setSingle(date);
                    setOpen(null);
                  }}
                />
                <div className="flex items-center justify-between border-t-2 border-ink/10 px-3 py-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSingle(TODAY);
                      setSingleView(new Date(TODAY.getFullYear(), TODAY.getMonth(), 1));
                      setOpen(null);
                    }}
                    className="font-mono text-[10px] font-black uppercase underline decoration-2 underline-offset-2"
                  >
                    Today
                  </button>
                  <button
                    type="button"
                    onClick={() => setOpen(null)}
                    className="font-mono text-[10px] font-black uppercase text-ink/50 hover:text-ink"
                  >
                    Close
                  </button>
                </div>
              </fm.div>
            )}
          </AnimatePresence>
        </div>

        <div className="relative">
          <label className="mb-1.5 block font-mono text-[10px] font-black uppercase tracking-wider text-ink/70">
            Booking range
          </label>
          <button
            type="button"
            aria-haspopup="dialog"
            aria-expanded={open === "range"}
            onClick={() => {
              setOpen(open === "range" ? null : "range");
              setDraftStart(null);
              setPendingStart(null);
            }}
            className="flex w-full items-center justify-between gap-2 border-2 border-ink bg-white px-3 py-2.5 text-left text-sm font-bold shadow-[3px_3px_0_0_#0a0a0a] transition hover:bg-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            <span className="truncate">
              {fullDateLabel(range[0], locale)} → {fullDateLabel(range[1], locale)}
            </span>
            <fm.span
              animate={motion ? { rotate: open === "range" ? 12 : 0, scale: open === "range" ? 1.1 : 1 } : undefined}
              transition={{ type: "spring", stiffness: 420, damping: 20 }}
            >
              <CalendarDays className="h-4 w-4 shrink-0" aria-hidden />
            </fm.span>
          </button>
          <AnimatePresence>
            {open === "range" && (
              <fm.div
                role="dialog"
                aria-label="Choose booking range"
                initial={motion ? { opacity: 0, y: -8, scale: 0.96 } : false}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={motion ? { opacity: 0, y: -8, scale: 0.96 } : { opacity: 0 }}
                transition={{ type: "spring", stiffness: 380, damping: 26, duration: motion ? undefined : 0 }}
                className="absolute left-0 right-0 top-full z-20 mt-2 origin-top border-2 border-ink bg-white shadow-[5px_5px_0_0_#0a0a0a]"
              >
                <div className="flex flex-wrap gap-1.5 border-b-2 border-ink/10 p-2.5">
                  {presets.map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => applyPreset(preset)}
                      className="border-2 border-ink bg-paper px-2 py-1 font-mono text-[10px] font-black uppercase transition hover:bg-lime"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
                <MiniMonth
                  viewDate={rangeView}
                  onViewChange={setRangeView}
                  locale={locale}
                  motion={motion}
                  isSelected={(date) =>
                    draftStart
                      ? sameDay(date, draftStart)
                      : date >= range[0] && date <= range[1]
                  }
                  onPick={pickRange}
                />
                <div className="flex items-center justify-between border-t-2 border-ink/10 px-3 py-2">
                  <span className="font-mono text-[10px] font-bold text-ink/50">
                    {pendingStart ? "Pick an end date" : "Pick a start date"}
                  </span>
                  <button
                    type="button"
                    onClick={() => setOpen(null)}
                    className="font-mono text-[10px] font-black uppercase text-ink/50 hover:text-ink"
                  >
                    Close
                  </button>
                </div>
              </fm.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="border-2 border-ink bg-saffron p-4 shadow-[4px_4px_0_0_#0a0a0a]">
          <p className="font-mono text-[10px] font-black uppercase tracking-wider text-ink/60">
            Formatted value
          </p>
          <AnimatePresence mode="wait" initial={false}>
            <fm.div
              key={`${single ? isoKey(single) : "none"}-${locale}`}
              initial={motion ? { opacity: 0, y: 5 } : false}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: motion ? 0.16 : 0 }}
            >
              <p className="mt-1 text-sm font-black">{single ? longDateLabel(single, locale) : "—"}</p>
              <p className="mt-1 font-mono text-[10px] font-bold text-ink/55">
                {single ? isoKey(single) : "ISO 8601"}
              </p>
            </fm.div>
          </AnimatePresence>
        </div>
        <div className="border-2 border-ink bg-paper p-4 shadow-[4px_4px_0_0_#0a0a0a]">
          <p className="font-mono text-[10px] font-black uppercase tracking-wider text-ink/60">
            Range summary
          </p>
          <fm.p
            key={`${isoKey(range[0])}-${isoKey(range[1])}-${locale}`}
            initial={motion ? { opacity: 0, scale: 0.96 } : false}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 420, damping: 24, duration: motion ? undefined : 0 }}
            className="mt-1 text-sm font-black"
          >
            {Math.round((range[1].getTime() - range[0].getTime()) / 86_400_000) + 1} nights ·{" "}
            {locale === "en" ? "Colombo" : locale === "si" ? "කොළඹ" : "கொழும்பு"}
          </fm.p>
          <p className="mt-1 font-mono text-[10px] font-bold text-ink/55">
            Presets write straight into the trigger.
          </p>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Event Calendar                                                            */
/* -------------------------------------------------------------------------- */

type CalendarEvent = {
  id: string;
  title: string;
  start: Date;
  end: Date;
  time: string;
  location: string;
  tone: "saffron" | "sky" | "emerald" | "violet" | "pink";
  attendees: number;
};

const EVENT_TONES: Record<CalendarEvent["tone"], string> = {
  saffron: "bg-saffron",
  sky: "bg-sky-200",
  emerald: "bg-emerald-200",
  violet: "bg-violet-200",
  pink: "bg-pink",
};

function buildEvents(): CalendarEvent[] {
  return [
    {
      id: "e1",
      title: "Design review",
      start: new Date(2026, 11, 16),
      end: new Date(2026, 11, 16),
      time: "10:00 – 11:00",
      location: "Colombo studio",
      tone: "saffron",
      attendees: 6,
    },
    {
      id: "e2",
      title: "Sinhala typography workshop",
      start: new Date(2026, 11, 18),
      end: new Date(2026, 11, 18),
      time: "14:00 – 16:30",
      location: "Online",
      tone: "sky",
      attendees: 24,
    },
    {
      id: "e3",
      title: "Kandy release sprint",
      start: new Date(2026, 11, 21),
      end: new Date(2026, 11, 23),
      time: "All day",
      location: "Kandy",
      tone: "emerald",
      attendees: 9,
    },
    {
      id: "e4",
      title: "Agent kit office hours",
      start: new Date(2026, 11, 24),
      end: new Date(2026, 11, 24),
      time: "11:00 – 12:00",
      location: "Discord",
      tone: "violet",
      attendees: 38,
    },
    {
      id: "e5",
      title: "Year-end release freeze",
      start: new Date(2026, 11, 28),
      end: new Date(2026, 11, 31),
      time: "All day",
      location: "Remote",
      tone: "pink",
      attendees: 12,
    },
  ];
}

function eventCovers(event: CalendarEvent, date: Date) {
  return date >= startOfDay(event.start) && date <= startOfDay(event.end);
}

function EventCalendarPreview({ motion }: { motion: boolean }) {
  const [locale, setLocale] = useState<LocaleKey>("en");
  const [view, setView] = useState<"month" | "week" | "agenda">("month");
  const [viewDate, setViewDate] = useState(new Date(2026, 11, 1));
  const [events, setEvents] = useState<CalendarEvent[]>(() => buildEvents());
  const [activeId, setActiveId] = useState<string>("e2");
  const [selectedDate, setSelectedDate] = useState<Date>(TODAY);
  const [draft, setDraft] = useState("");

  const activeEvent = events.find((event) => event.id === activeId) ?? events[0];
  const days = useMemo(
    () => monthGrid(viewDate.getFullYear(), viewDate.getMonth()),
    [viewDate]
  );

  const weekStart = addDays(TODAY, -((TODAY.getDay() + 6) % 7));
  const weekDays = Array.from({ length: 7 }, (_, index) => addDays(weekStart, index));

  const agendaEvents = useMemo(
    () => [...events].sort((a, b) => a.start.getTime() - b.start.getTime()),
    [events]
  );

  function eventsOn(date: Date) {
    return events.filter((event) => eventCovers(event, date));
  }

  function addEvent() {
    const title = draft.trim();
    if (!title) return;
    const event: CalendarEvent = {
      id: `e-${Date.now()}`,
      title,
      start: selectedDate,
      end: selectedDate,
      time: "09:00 – 10:00",
      location: "Colombo",
      tone: "saffron",
      attendees: 1,
    };
    setEvents((current) => [...current, event]);
    setActiveId(event.id);
    setDraft("");
  }

  function removeActive() {
    setEvents((current) => current.filter((event) => event.id !== activeEvent.id));
  }

  const scheduledOnSelected = eventsOn(selectedDate);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="group"
          aria-label="Event calendar view"
          className="inline-flex divide-x-2 divide-ink border-2 border-ink bg-white shadow-[2px_2px_0_0_#0a0a0a]"
        >
          {(["month", "week", "agenda"] as const).map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={view === item}
              onClick={() => setView(item)}
              className={`px-3 py-1 font-mono text-[11px] font-black uppercase transition ${
                view === item ? "bg-lime" : "bg-white hover:bg-paper"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
        <LocaleSwitch locale={locale} onChange={setLocale} />
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_16rem]">
        <div className="overflow-hidden border-2 border-ink bg-white shadow-[4px_4px_0_0_#0a0a0a]">
          <AnimatePresence mode="wait" initial={false}>
            <fm.div
              key={view}
              initial={motion ? { opacity: 0, y: 8, scale: 0.99 } : false}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={motion ? { opacity: 0, y: -8, scale: 0.99 } : { opacity: 0 }}
              transition={{ duration: motion ? 0.2 : 0 }}
            >
          {view === "month" && (
            <>
              <div className="flex items-center justify-between gap-2 border-b-2 border-ink bg-paper px-3 py-2">
                <button
                  type="button"
                  aria-label="Previous month"
                  onClick={() => setViewDate((current) => addMonths(current, -1))}
                  className="grid h-7 w-7 place-items-center border-2 border-ink bg-white hover:bg-sky-200"
                >
                  <ChevronLeft className="h-3.5 w-3.5" aria-hidden />
                </button>
                <p className="text-sm font-black">
                  {monthLabel(viewDate.getFullYear(), viewDate.getMonth(), locale)}
                </p>
                <button
                  type="button"
                  aria-label="Next month"
                  onClick={() => setViewDate((current) => addMonths(current, 1))}
                  className="grid h-7 w-7 place-items-center border-2 border-ink bg-white hover:bg-sky-200"
                >
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden />
                </button>
              </div>
              <div className="grid grid-cols-7 border-b-2 border-ink/10 bg-paper/60">
                {WEEKDAY_KEYS.map((key, index) => (
                  <div
                    key={key}
                    className="px-1 py-1.5 text-center font-mono text-[9px] font-black uppercase text-ink/50"
                  >
                    {weekdayLabel(index, locale)}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-7">
                {days.map((date) => {
                  const dayEvents = eventsOn(date);
                  const outside = date.getMonth() !== viewDate.getMonth();
                  const isToday = sameDay(date, TODAY);
                  const isSelected = sameDay(date, selectedDate);
                  return (
                    <button
                      key={isoKey(date)}
                      type="button"
                      onClick={() => setSelectedDate(date)}
                      aria-label={`${longDateLabel(date, locale)} · ${dayEvents.length} events`}
                      aria-pressed={isSelected}
                      className={`flex min-h-[74px] flex-col items-stretch gap-1 border-b border-r border-ink/10 p-1 text-left align-top transition last:border-r-0 sm:min-h-[92px] ${
                        isSelected ? "bg-sky-50" : outside ? "bg-paper/40" : "bg-white hover:bg-paper/70"
                      }`}
                    >
                      <span className="flex items-center justify-between">
                        <span
                          className={`grid h-5 w-5 place-items-center text-[11px] font-black ${
                            isToday
                              ? "rounded-full bg-ink text-paper"
                              : outside
                                ? "text-ink/30"
                                : "text-ink/75"
                          }`}
                        >
                          {date.getDate()}
                        </span>
                        {dayEvents.length > 1 && (
                          <span className="font-mono text-[8px] font-black text-ink/45">
                            {dayEvents.length}
                          </span>
                        )}
                      </span>
                      <span className="flex flex-col gap-0.5">
                        {dayEvents.slice(0, 2).map((event) => (
                          <span
                            key={event.id}
                            onClick={(clickEvent) => {
                              clickEvent.stopPropagation();
                              setActiveId(event.id);
                            }}
                            className={`truncate border border-ink px-1 py-0.5 text-[9px] font-black leading-tight ${
                              EVENT_TONES[event.tone]
                            } ${event.id === activeId ? "shadow-[1px_1px_0_0_#0a0a0a]" : ""}`}
                          >
                            {event.title}
                          </span>
                        ))}
                        {dayEvents.length > 2 && (
                          <span className="px-1 font-mono text-[8px] font-bold text-ink/50">
                            +{dayEvents.length - 2} more
                          </span>
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {view === "week" && (
            <>
              <div className="flex items-center justify-between gap-2 border-b-2 border-ink bg-paper px-3 py-2">
                <p className="text-sm font-black">
                  {fullDateLabel(weekDays[0], locale)} – {fullDateLabel(weekDays[6], locale)}
                </p>
                <span className="font-mono text-[10px] font-bold text-ink/50">Week view</span>
              </div>
              <div className="grid grid-cols-1 divide-y-2 divide-ink/10 sm:grid-cols-7 sm:divide-x-2 sm:divide-y-0">
                {weekDays.map((date) => {
                  const dayEvents = eventsOn(date);
                  const isToday = sameDay(date, TODAY);
                  return (
                    <div key={isoKey(date)} className={`min-h-[9rem] p-2 ${isToday ? "bg-saffron/30" : ""}`}>
                      <p className="font-mono text-[9px] font-black uppercase text-ink/50">
                        {weekdayLabel((date.getDay() + 6) % 7, locale)}
                      </p>
                      <p className="mt-0.5 text-sm font-black">
                        {date.getDate()}
                        {isToday && (
                          <span className="ml-1.5 border border-ink bg-white px-1 font-mono text-[8px] uppercase">
                            Today
                          </span>
                        )}
                      </p>
                      <div className="mt-2 space-y-1.5">
                        {dayEvents.map((event) => (
                          <button
                            key={event.id}
                            type="button"
                            onClick={() => setActiveId(event.id)}
                            className={`block w-full border-2 border-ink px-1.5 py-1 text-left text-[10px] font-bold leading-tight shadow-[2px_2px_0_0_#0a0a0a] ${
                              EVENT_TONES[event.tone]
                            } ${event.id === activeId ? "translate-x-[2px] translate-y-[2px] shadow-none" : ""}`}
                          >
                            <span className="block font-black">{event.title}</span>
                            <span className="font-mono text-[8px] font-bold text-ink/60">{event.time}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {view === "agenda" && (
            <>
              <div className="flex items-center justify-between gap-2 border-b-2 border-ink bg-paper px-3 py-2">
                <p className="text-sm font-black">Upcoming agenda</p>
                <span className="font-mono text-[10px] font-bold text-ink/50">
                  {agendaEvents.length} events
                </span>
              </div>
              <ol className="divide-y-2 divide-ink/10">
                {agendaEvents.map((event) => (
                  <li key={event.id}>
                    <button
                      type="button"
                      onClick={() => setActiveId(event.id)}
                      className={`flex w-full items-start gap-3 p-3 text-left transition ${
                        event.id === activeId ? "bg-saffron/40" : "hover:bg-paper"
                      }`}
                    >
                      <span className="grid w-12 shrink-0 place-items-center border-2 border-ink bg-white py-1 text-center leading-none shadow-[2px_2px_0_0_#0a0a0a]">
                        <span className="font-mono text-[8px] font-black uppercase text-ink/55">
                          {new Intl.DateTimeFormat(LOCALES[locale], { month: "short" }).format(event.start)}
                        </span>
                        <span className="mt-0.5 text-base font-black">{event.start.getDate()}</span>
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-center gap-1.5">
                          <span className="text-xs font-black">{event.title}</span>
                          <span className={`border border-ink px-1 py-0.5 font-mono text-[8px] font-black uppercase ${EVENT_TONES[event.tone]}`}>
                            {event.time}
                          </span>
                        </span>
                        <span className="mt-1 flex flex-wrap items-center gap-3 font-mono text-[10px] font-bold text-ink/50">
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3 w-3" aria-hidden /> {event.location}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Users className="h-3 w-3" aria-hidden /> {event.attendees}
                          </span>
                        </span>
                      </span>
                    </button>
                  </li>
                ))}
              </ol>
            </>
          )}
            </fm.div>
          </AnimatePresence>
        </div>

        <div className="space-y-4">
          <div className="border-2 border-ink bg-white p-4 shadow-[4px_4px_0_0_#0a0a0a]">
            <p className="font-mono text-[10px] font-black uppercase tracking-wider text-ink/60">
              {longDateLabel(selectedDate, locale)}
            </p>
            <p className="mt-1 text-xs font-bold text-ink/60">
              {scheduledOnSelected.length
                ? `${scheduledOnSelected.length} event${scheduledOnSelected.length === 1 ? "" : "s"} scheduled`
                : "Nothing scheduled yet"}
            </p>
            <div className="mt-3 flex gap-1.5">
              <input
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") addEvent();
                }}
                placeholder="Quick add event"
                aria-label="New event title"
                className="min-w-0 flex-1 border-2 border-ink bg-white px-2 py-1 text-xs font-bold placeholder:text-ink/35 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ink"
              />
              <button
                type="button"
                onClick={addEvent}
                aria-label="Add event"
                className="grid h-8 w-8 shrink-0 place-items-center border-2 border-ink bg-lime shadow-[2px_2px_0_0_#0a0a0a] transition active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
              >
                <Plus className="h-4 w-4" aria-hidden />
              </button>
            </div>
            {scheduledOnSelected.length > 0 && (
              <ul className="mt-3 space-y-1.5">
                <AnimatePresence initial={false}>
                  {scheduledOnSelected.map((event) => (
                    <fm.li
                      key={event.id}
                      layout
                      initial={motion ? { opacity: 0, x: -8, scale: 0.96 } : false}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      exit={motion ? { opacity: 0, x: 12 } : { opacity: 0 }}
                      transition={{ type: "spring", stiffness: 420, damping: 28, duration: motion ? undefined : 0 }}
                    >
                      <fm.button
                        type="button"
                        layout
                        whileTap={motion ? { scale: 0.96 } : undefined}
                        onClick={() => setActiveId(event.id)}
                        className={`w-full border border-ink px-2 py-1 text-left text-[10px] font-bold transition-shadow hover:shadow-[2px_2px_0_0_#0a0a0a] ${
                          event.id === activeId ? EVENT_TONES[event.tone] : "bg-paper"
                        }`}
                      >
                        {event.title}
                      </fm.button>
                    </fm.li>
                  ))}
                </AnimatePresence>
              </ul>
            )}
          </div>

          <AnimatePresence mode="wait">
            <fm.div
              key={activeEvent.id}
              initial={motion ? { opacity: 0, y: 10, scale: 0.97 } : false}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={motion ? { opacity: 0, y: -10, scale: 0.97 } : { opacity: 0 }}
              transition={{ type: "spring", stiffness: 380, damping: 26, duration: motion ? undefined : 0 }}
              className="border-2 border-ink bg-paper p-4 shadow-[4px_4px_0_0_#0a0a0a]"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className={`inline-block border border-ink px-1.5 py-0.5 font-mono text-[9px] font-black uppercase ${EVENT_TONES[activeEvent.tone]}`}>
                    Event detail
                  </span>
                  <p className="mt-2 text-sm font-black leading-snug">{activeEvent.title}</p>
                </div>
                <button
                  type="button"
                  onClick={removeActive}
                  aria-label={`Delete ${activeEvent.title}`}
                  className="grid h-6 w-6 shrink-0 place-items-center border-2 border-ink bg-white transition hover:bg-rose-200"
                >
                  <X className="h-3 w-3" aria-hidden />
                </button>
              </div>
              <dl className="mt-3 space-y-2 text-[11px] font-bold text-ink/70">
                <div className="flex items-center gap-2">
                  <CalendarDays className="h-3.5 w-3.5 shrink-0" aria-hidden />
                  <span>
                    {fullDateLabel(activeEvent.start, locale)}
                    {!sameDay(activeEvent.start, activeEvent.end) &&
                      ` → ${fullDateLabel(activeEvent.end, locale)}`}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden />
                  <span>{activeEvent.time}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden />
                  <span>{activeEvent.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-3.5 w-3.5 shrink-0" aria-hidden />
                  <span>{activeEvent.attendees} attendees</span>
                </div>
              </dl>
              <button
                type="button"
                onClick={() => {
                  setSelectedDate(startOfDay(activeEvent.start));
                  setViewDate(new Date(activeEvent.start.getFullYear(), activeEvent.start.getMonth(), 1));
                }}
                className="mt-3 inline-flex w-full items-center justify-center gap-1.5 border-2 border-ink bg-white px-2 py-1.5 font-mono text-[10px] font-black uppercase shadow-[2px_2px_0_0_#0a0a0a] transition hover:bg-sky-200 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
              >
                <Check className="h-3 w-3" aria-hidden /> Jump to date
              </button>
            </fm.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Configs                                                                   */
/* -------------------------------------------------------------------------- */

export const dateTimeCatalog: Record<string, DateTimeDocConfig> = {
  calendar: {
    title: "Calendar",
    description:
      "Month grid with single and range selection, disabled blackout dates, keyboard navigation, localized Sinhala and Tamil labels, plus mini calendar and week strip variants.",
    fileName: "CalendarDemo.tsx",
    mdName: "calendar.md",
    tsxCode: () => `import { Calendar, MiniCalendar, WeekStrip } from "@sero-ui/react";

export function CalendarDemo() {
  return (
    <div className="space-y-6">
      <Calendar
        mode="range"
        defaultMonth={new Date(2026, 11, 1)}
        disabled={[new Date(2026, 11, 25)]}
        locale="en-LK"
      />
      <MiniCalendar month={new Date(2026, 11, 1)} locale="si-LK" />
      <WeekStrip weekStart={new Date(2026, 11, 14)} locale="ta-LK" />
    </div>
  );
}`,
    mdCode: () => `# Calendar - Sero UI Skill

## Variants
- Month grid: single date or date range.
- Disabled / blackout dates stay visible with a line-through and aria-disabled semantics.
- Mini calendar: compact month for sidebars and dashboards.
- Week strip: seven-day selector for booking and scheduling flows.

## Localization
- Use Intl.DateTimeFormat with en-LK, si-LK, and ta-LK.
- Never uppercase Sinhala or Tamil labels.
- Week starts on Monday.

## Accessibility
- role="grid" with role="gridcell" buttons and aria-selected on active days.
- aria-current="date" marks today.
- Arrow Left / Right / Up / Down move by day or week; disabled days are skipped.`,
    propsList: [
      { name: "mode", type: '\"single\" | \"range\"', defaultVal: '\"single\"', description: "Selection behaviour." },
      { name: "defaultMonth", type: "Date", defaultVal: "Today", description: "Initial month shown." },
      { name: "selected", type: "Date | DateRange", defaultVal: "-", description: "Controlled selection." },
      { name: "onSelect", type: "(value: Date | DateRange) => void", defaultVal: "-", description: "Called when a day is picked." },
      { name: "disabled", type: "Date[] | ((date: Date) => boolean)", defaultVal: "[]", description: "Dates that cannot be selected." },
      { name: "locale", type: '"en-LK" | "si-LK" | "ta-LK"', defaultVal: '"en-LK"', description: "Intl locale for month and weekday labels." },
      { name: "showWeekNumbers", type: "boolean", defaultVal: "false", description: "Adds an ISO week column." },
    ],
    renderPreview: (motion) => (
      <fm.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 360, damping: 24, duration: motion ? undefined : 0 }}
      >
        <CalendarPreview motion={motion} />
      </fm.div>
    ),
  },

  "date-picker": {
    title: "Date Picker",
    description:
      "Popover date and range pickers with preset shortcuts, clear triggers, Escape to close, and localized Sri Lankan date formatting.",
    fileName: "DatePickerDemo.tsx",
    mdName: "date-picker.md",
    tsxCode: () => `import { DatePicker, DateRangePicker } from "@sero-ui/react";

export function DatePickerDemo() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <DatePicker
        label="Delivery date"
        locale="en-LK"
        onChange={(date) => console.log(date)}
      />
      <DateRangePicker
        label="Booking range"
        presets={["today", "next-7-days", "rest-of-month"]}
        onChange={(range) => console.log(range)}
      />
    </div>
  );
}`,
    mdCode: () => `# DatePicker - Sero UI Skill

## Behavior
- Trigger is a real button with aria-haspopup="dialog" and aria-expanded.
- Calendar renders in a popover; Escape and the Close button dismiss it.
- Range mode uses presets such as Today, Next 7 days, and Rest of month.
- First click sets the range start; second click sets the end.

## Formatting
- Display dates with Intl.DateTimeFormat locale en-LK, si-LK, or ta-LK.
- Keep the ISO yyyy-mm-dd value in the form state or hidden input.
- Return focus to the trigger when the popover closes.`,
    propsList: [
      { name: "label", type: "string", defaultVal: "-", description: "Visible field label." },
      { name: "value", type: "Date | DateRange", defaultVal: "-", description: "Controlled value." },
      { name: "onChange", type: "(value) => void", defaultVal: "-", description: "Called when a date or range is chosen." },
      { name: "presets", type: "boolean", defaultVal: "true", description: "Shows range shortcut buttons." },
      { name: "locale", type: '"en-LK" | "si-LK" | "ta-LK"', defaultVal: '"en-LK"', description: "Display locale." },
      { name: "min", type: "Date", defaultVal: "-", description: "Earliest selectable date." },
      { name: "max", type: "Date", defaultVal: "-", description: "Latest selectable date." },
    ],
    renderPreview: (motion) => (
      <fm.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 360, damping: 24, duration: motion ? undefined : 0 }}
      >
        <DatePickerPreview motion={motion} />
      </fm.div>
    ),
  },

  "event-calendar": {
    title: "Event Calendar",
    description:
      "Scheduling calendar with month, week, and agenda views, multi-day events, event detail panel, quick add, and today marker.",
    fileName: "EventCalendarDemo.tsx",
    mdName: "event-calendar.md",
    tsxCode: () => `import { EventCalendar } from "@sero-ui/react";

const events = [
  {
    id: "review",
    title: "Design review",
    start: new Date(2026, 11, 16, 10, 0),
    end: new Date(2026, 11, 16, 11, 0),
    tone: "saffron",
  },
  {
    id: "sprint",
    title: "Kandy release sprint",
    start: new Date(2026, 11, 21),
    end: new Date(2026, 11, 23),
    allDay: true,
    tone: "emerald",
  },
];

export function EventCalendarDemo() {
  return (
    <EventCalendar
      defaultView="month"
      events={events}
      onEventClick={(event) => console.log(event.id)}
      onDateClick={(date) => console.log(date)}
      locale="en-LK"
    />
  );
}`,
    mdCode: () => `# EventCalendar - Sero UI Skill

## Views
- month: grid with event chips and overflow counts.
- week: seven columns with time-labelled event cards.
- agenda: chronological list grouped as rows.

## Features
- Multi-day events appear on every covered date.
- Today is marked with a solid ink circle.
- Clicking an event opens the detail panel with time, location, and attendees.
- Quick-add creates an event on the selected date in local state.

## Accessibility
- Every day is a button with an aria-label that includes the event count.
- Event chips are keyboard focusable buttons; Escape can close the detail panel.
- Do not rely on event colour alone; the title is always visible.`,
    propsList: [
      { name: "events", type: "CalendarEvent[]", defaultVal: "[]", description: "Events with start, end, title, and tone." },
      { name: "defaultView", type: '"month" | "week" | "agenda"', defaultVal: '"month"', description: "Initial view." },
      { name: "defaultDate", type: "Date", defaultVal: "Today", description: "Initial focused date." },
      { name: "onEventClick", type: "(event: CalendarEvent) => void", defaultVal: "-", description: "Called when an event is selected." },
      { name: "onDateClick", type: "(date: Date) => void", defaultVal: "-", description: "Called when a day cell is clicked." },
      { name: "onEventCreate", type: "(event: CalendarEvent) => void", defaultVal: "-", description: "Called when quick-add creates an event." },
      { name: "locale", type: '"en-LK" | "si-LK" | "ta-LK"', defaultVal: '"en-LK"', description: "Locale for month, weekday, and date labels." },
    ],
    renderPreview: (motion) => (
      <fm.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 360, damping: 24, duration: motion ? undefined : 0 }}
      >
        <EventCalendarPreview motion={motion} />
      </fm.div>
    ),
  },
};

export function DateTimeDocPageClient({ slug }: { slug: string }) {
  const config = dateTimeCatalog[slug];
  if (!config) return null;
  return <NavDocTemplate {...config} category="Date & Time" />;
}
