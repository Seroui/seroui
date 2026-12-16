"use client";

import { useState } from "react";
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  Check,
  Italic,
  Underline,
  X,
} from "lucide-react";

export function ToggleGroupShowcase({
  motion,
  onMotionChange,
}: {
  motion: boolean;
  onMotionChange: (m: boolean) => void;
}) {
  const [align, setAlign] = useState<"left" | "center" | "right">("left");
  const [priority, setPriority] = useState<string | null>("Med");
  const [formats, setFormats] = useState<string[]>(["bold"]);
  const [chips, setChips] = useState<string[]>(["Veg", "New"]);
  const [tags, setTags] = useState<string[]>(["React", "Next.js", "Tailwind"]);
  const [days, setDays] = useState<string[]>(["Mon", "Wed", "Fri"]);
  const [slot, setSlot] = useState("10:00");

  const toggleFormat = (f: string) =>
    setFormats((prev) =>
      prev.includes(f) ? prev.filter((x) => x !== f) : [...prev, f],
    );

  const toggleChip = (c: string) => {
    if (c === "All") {
      setChips(["All"]);
      return;
    }
    setChips((prev) => {
      const withoutAll = prev.filter((x) => x !== "All");
      const next = withoutAll.includes(c)
        ? withoutAll.filter((x) => x !== c)
        : [...withoutAll, c];
      return next.length === 0 ? ["All"] : next;
    });
  };

  const toggleDay = (d: string) =>
    setDays((prev) =>
      prev.includes(d) ? prev.filter((x) => x !== d) : [...prev, d],
    );

  const motionCls = motion ? "transition duration-150" : "transition-none";

  return (
    <div className="border-2 border-ink bg-white shadow-[4px_4px_0_0_#0a0a0a]">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-ink/15 bg-paper px-4 py-3">
        <span className="font-mono text-xs font-bold uppercase tracking-widest text-ink/70">
          Interactive Preview
        </span>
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

      <div className="space-y-7 p-6">
        {/* 1. Single & Deselectable Single */}
        <div className="flex flex-wrap gap-8">
          <div>
            <p className="mb-2.5 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
              Single Select (Alignment)
            </p>
            <div
              role="radiogroup"
              aria-label="Text alignment"
              className="inline-flex divide-x-2 divide-ink border-2 border-ink bg-white shadow-[3px_3px_0_0_#0a0a0a]"
            >
              {[
                { id: "left" as const, label: "Align left", icon: <AlignLeft className="h-4 w-4" /> },
                { id: "center" as const, label: "Align center", icon: <AlignCenter className="h-4 w-4" /> },
                { id: "right" as const, label: "Align right", icon: <AlignRight className="h-4 w-4" /> },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="radio"
                  aria-checked={align === item.id}
                  aria-label={item.label}
                  onClick={() => setAlign(item.id)}
                  className={`p-2.5 ${motionCls} ${
                    align === item.id ? "bg-saffron text-ink" : "bg-white hover:bg-paper"
                  }`}
                >
                  {item.icon}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-2.5 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
              Deselectable Single (Click again to clear)
            </p>
            <div
              role="group"
              aria-label="Priority"
              className="inline-flex divide-x-2 divide-ink border-2 border-ink bg-white shadow-[3px_3px_0_0_#0a0a0a]"
            >
              {["Low", "Med", "High"].map((p) => {
                const active = priority === p;
                return (
                  <button
                    key={p}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setPriority(active ? null : p)}
                    className={`px-3.5 py-2 text-xs font-bold ${motionCls} ${
                      active ? "bg-amber-300 text-ink" : "bg-white hover:bg-paper"
                    }`}
                  >
                    {p}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 2. Multiple Select + Exclusive Filter Chips */}
        <div className="flex flex-wrap gap-8">
          <div>
            <p className="mb-2.5 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
              Multiple Select (Formatting)
            </p>
            <div
              role="group"
              aria-label="Formatting"
              className="inline-flex divide-x-2 divide-ink border-2 border-ink bg-white shadow-[3px_3px_0_0_#0a0a0a]"
            >
              {[
                { id: "bold", label: "Bold", icon: <Bold className="h-4 w-4" /> },
                { id: "italic", label: "Italic", icon: <Italic className="h-4 w-4" /> },
                { id: "underline", label: "Underline", icon: <Underline className="h-4 w-4" /> },
              ].map((item) => {
                const active = formats.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    aria-label={item.label}
                    onClick={() => toggleFormat(item.id)}
                    className={`p-2.5 ${motionCls} ${
                      active ? "bg-sky-300 text-ink" : "bg-white hover:bg-paper"
                    }`}
                  >
                    {item.icon}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="mb-2.5 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
              Filter Chips (Exclusive &quot;All&quot;)
            </p>
            <div role="group" aria-label="Menu filters" className="flex flex-wrap gap-2">
              {["All", "Veg", "Spicy", "New", "Halal"].map((tag) => {
                const active = chips.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleChip(tag)}
                    className={`inline-flex items-center gap-1.5 border-2 border-ink px-3 py-1.5 text-xs font-bold uppercase tracking-wider ${motionCls} ${
                      active
                        ? "translate-x-[2px] translate-y-[2px] bg-emerald-300 text-ink shadow-none"
                        : "bg-white text-ink shadow-[3px_3px_0_0_#0a0a0a] hover:bg-paper"
                    }`}
                  >
                    {active && <Check className="h-3 w-3" />}
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 3. Removable Chips + Day Picker + Time Slots */}
        <div className="flex flex-wrap gap-8">
          <div>
            <p className="mb-2.5 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
              Removable Chips
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {tags.map((t) => (
                <span
                  key={t}
                  className="inline-flex items-center gap-1.5 border-2 border-ink bg-violet-200 px-2.5 py-1 text-xs font-bold text-ink"
                >
                  {t}
                  <button
                    type="button"
                    aria-label={`Remove ${t}`}
                    onClick={() => setTags((prev) => prev.filter((x) => x !== t))}
                    className="hover:text-red-600"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
              {tags.length < 3 && (
                <button
                  type="button"
                  onClick={() => setTags(["React", "Next.js", "Tailwind"])}
                  className="border-2 border-dashed border-ink px-2.5 py-1 font-mono text-xs font-bold hover:bg-paper"
                >
                  Reset
                </button>
              )}
            </div>
          </div>

          <div>
            <p className="mb-2.5 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
              Day-of-Week Picker
            </p>
            <div role="group" aria-label="Days of week" className="flex flex-wrap gap-1.5">
              {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => {
                const active = days.includes(d);
                return (
                  <button
                    key={d}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleDay(d)}
                    className={`h-9 w-10 border-2 border-ink font-mono text-xs font-bold ${motionCls} ${
                      active
                        ? "bg-saffron text-ink shadow-none translate-x-[1px] translate-y-[1px]"
                        : "bg-white text-ink shadow-[2px_2px_0_0_#0a0a0a] hover:bg-paper"
                    }`}
                  >
                    {d.slice(0, 2)}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="mb-2.5 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
              Time Slot Picker
            </p>
            <div role="radiogroup" aria-label="Time slot" className="flex gap-2">
              {["9:00", "10:00", "11:00"].map((t) => (
                <button
                  key={t}
                  type="button"
                  role="radio"
                  aria-checked={slot === t}
                  onClick={() => setSlot(t)}
                  className={`border-2 border-ink px-3 py-1.5 font-mono text-xs font-bold ${motionCls} ${
                    slot === t
                      ? "bg-sky-300 text-ink shadow-none translate-x-[1px] translate-y-[1px]"
                      : "bg-white text-ink shadow-[2px_2px_0_0_#0a0a0a] hover:bg-paper"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
