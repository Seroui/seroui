"use client";

import { useState } from "react";
import { AlignCenter, AlignLeft, AlignRight, Bold, Italic, Underline } from "lucide-react";

export function ToggleGroupShowcase({
  motion,
  onMotionChange,
}: {
  motion: boolean;
  onMotionChange: (m: boolean) => void;
}) {
  const [align, setAlign] = useState<"left" | "center" | "right">("left");
  const [formats, setFormats] = useState<string[]>(["bold"]);
  const [chips, setChips] = useState<string[]>(["Veg", "New"]);

  const toggleFormat = (f: string) =>
    setFormats((prev) =>
      prev.includes(f) ? prev.filter((x) => x !== f) : [...prev, f],
    );

  const toggleChip = (c: string) =>
    setChips((prev) =>
      prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c],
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

      <div className="space-y-6 p-6">
        {/* Single select */}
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

        {/* Multiple select */}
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

        {/* Filter chips */}
        <div>
          <p className="mb-2.5 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
            Filter Chips (Spaced)
          </p>
          <div role="group" aria-label="Menu filters" className="flex flex-wrap gap-2.5">
            {["Veg", "Spicy", "New", "Halal"].map((tag) => {
              const active = chips.includes(tag);
              return (
                <button
                  key={tag}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggleChip(tag)}
                  className={`border-2 border-ink px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider ${motionCls} ${
                    active
                      ? "translate-x-[2px] translate-y-[2px] bg-emerald-300 text-ink shadow-none"
                      : "bg-white text-ink shadow-[3px_3px_0_0_#0a0a0a] hover:bg-paper"
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
