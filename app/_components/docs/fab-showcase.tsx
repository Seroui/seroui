"use client";

import { useState } from "react";
import { ArrowUp, Mail, MapPin, MessageCircle, Phone, Plus, X } from "lucide-react";

export function FabShowcase({
  motion,
  onMotionChange,
}: {
  motion: boolean;
  onMotionChange: (m: boolean) => void;
}) {
  const [dialOpen, setDialOpen] = useState(false);

  const motionCls = motion ? "transition duration-200" : "transition-none";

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

      <div className="flex flex-wrap items-end gap-8 p-6">
        {/* WhatsApp FAB */}
        <div>
          <p className="mb-2.5 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
            WhatsApp FAB
          </p>
          <a
            href="#usage"
            aria-label="Chat on WhatsApp"
            className={`grid h-14 w-14 place-items-center rounded-full border-2 border-ink bg-emerald-300 text-ink shadow-[4px_4px_0_0_#0a0a0a] ${motionCls} ${
              motion ? "hover:-translate-y-1 active:scale-95" : ""
            }`}
          >
            <MessageCircle className="h-6 w-6" />
          </a>
        </div>

        {/* Back-to-top FAB */}
        <div>
          <p className="mb-2.5 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
            Back-to-Top
          </p>
          <button
            type="button"
            aria-label="Back to top"
            onClick={() => window.scrollTo({ top: 0, behavior: motion ? "smooth" : "auto" })}
            className={`grid h-12 w-12 place-items-center border-2 border-ink bg-sky-300 text-ink shadow-[3px_3px_0_0_#0a0a0a] ${motionCls} ${
              motion ? "hover:-translate-y-1 active:scale-95" : ""
            }`}
          >
            <ArrowUp className="h-5 w-5" />
          </button>
        </div>

        {/* Extended FAB */}
        <div>
          <p className="mb-2.5 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
            Extended FAB (Sinhala-safe)
          </p>
          <button
            type="button"
            className={`inline-flex items-center gap-2 border-2 border-ink bg-saffron px-5 py-3 text-sm font-bold text-ink shadow-[4px_4px_0_0_#0a0a0a] ${motionCls} ${
              motion ? "hover:-translate-y-0.5 active:scale-95" : ""
            }`}
          >
            <MessageCircle className="h-4 w-4 shrink-0" />
            <span>අප හා සම්බන්ධ වන්න</span>
          </button>
        </div>

        {/* Speed-dial FAB */}
        <div className="relative">
          <p className="mb-2.5 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
            Speed-Dial FAB
          </p>
          <div className="flex flex-col items-center gap-2.5">
            {dialOpen && (
              <div className="flex flex-col items-center gap-2">
                {[
                  { label: "Call", icon: <Phone className="h-4 w-4" />, bg: "bg-emerald-300" },
                  { label: "Email", icon: <Mail className="h-4 w-4" />, bg: "bg-sky-300" },
                  { label: "Location", icon: <MapPin className="h-4 w-4" />, bg: "bg-rose-300" },
                ].map((act) => (
                  <button
                    key={act.label}
                    type="button"
                    aria-label={act.label}
                    title={act.label}
                    onClick={() => setDialOpen(false)}
                    className={`grid h-10 w-10 place-items-center rounded-full border-2 border-ink ${act.bg} text-ink shadow-[2px_2px_0_0_#0a0a0a] ${motionCls}`}
                  >
                    {act.icon}
                  </button>
                ))}
              </div>
            )}
            <button
              type="button"
              aria-label={dialOpen ? "Close quick actions" : "Open quick actions"}
              aria-expanded={dialOpen}
              onClick={() => setDialOpen((o) => !o)}
              className={`grid h-14 w-14 place-items-center rounded-full border-2 border-ink bg-violet-300 text-ink shadow-[4px_4px_0_0_#0a0a0a] ${motionCls}`}
            >
              {dialOpen ? <X className="h-6 w-6" /> : <Plus className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
