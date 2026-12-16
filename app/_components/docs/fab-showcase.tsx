"use client";

import { useState } from "react";
import {
  ArrowUp,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Plus,
  ShoppingCart,
  X,
} from "lucide-react";

type Position = "bottom-right" | "bottom-left" | "bottom-centre";

export function FabShowcase({
  motion,
  onMotionChange,
}: {
  motion: boolean;
  onMotionChange: (m: boolean) => void;
}) {
  const [dialOpen, setDialOpen] = useState(false);
  const [position, setPosition] = useState<Position>("bottom-right");

  const motionCls = motion
    ? "transition duration-200 hover:-translate-y-0.5 active:translate-y-[2px] active:shadow-none"
    : "transition-none";

  const posClasses: Record<Position, string> = {
    "bottom-right": "bottom-4 right-4",
    "bottom-left": "bottom-4 left-4",
    "bottom-centre": "bottom-4 left-1/2 -translate-x-1/2",
  };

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

      <div className="space-y-8 p-6">
        {/* 1. Sizes & Badge */}
        <div className="flex flex-wrap items-end gap-6">
          <div>
            <p className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
              Mini (40px)
            </p>
            <button
              type="button"
              aria-label="Quick add"
              className={`grid h-10 w-10 place-items-center rounded-full border-2 border-ink bg-sky-300 text-ink shadow-[3px_3px_0_0_#0a0a0a] ${motionCls}`}
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>

          <div>
            <p className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
              Regular (56px)
            </p>
            <button
              type="button"
              aria-label="Back to top"
              onClick={() =>
                window.scrollTo({ top: 0, behavior: motion ? "smooth" : "auto" })
              }
              className={`grid h-14 w-14 place-items-center rounded-full border-2 border-ink bg-saffron text-ink shadow-[4px_4px_0_0_#0a0a0a] ${motionCls}`}
            >
              <ArrowUp className="h-5 w-5" />
            </button>
          </div>

          <div>
            <p className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
              With Badge
            </p>
            <button
              type="button"
              aria-label="View cart, 3 items"
              className={`relative grid h-14 w-14 place-items-center rounded-full border-2 border-ink bg-amber-300 text-ink shadow-[4px_4px_0_0_#0a0a0a] ${motionCls}`}
            >
              <ShoppingCart className="h-5 w-5" />
              <span className="absolute -right-1 -top-1 grid h-6 w-6 place-items-center rounded-full border-2 border-ink bg-rose-400 font-mono text-[11px] font-black">
                3
              </span>
            </button>
          </div>

          <div>
            <p className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
              WhatsApp + Online Dot
            </p>
            <div className="flex items-center gap-3">
              <span className="border-2 border-ink bg-paper px-2.5 py-1 text-xs font-bold shadow-[2px_2px_0_0_#0a0a0a]">
                Need help? Chat with us
              </span>
              <a
                href="https://wa.me/94771234567"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className={`relative grid h-14 w-14 place-items-center rounded-full border-2 border-ink bg-emerald-300 text-ink shadow-[4px_4px_0_0_#0a0a0a] ${motionCls}`}
              >
                <MessageCircle className="h-6 w-6" />
                <span className="absolute right-0.5 top-0.5 h-3.5 w-3.5 rounded-full border-2 border-ink bg-lime" />
              </a>
            </div>
          </div>

          <div>
            <p className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
              Extended (Sinhala-safe)
            </p>
            <button
              type="button"
              className={`inline-flex items-center gap-2 rounded-full border-2 border-ink bg-emerald-300 px-5 py-3 text-sm font-bold text-ink shadow-[4px_4px_0_0_#0a0a0a] ${motionCls}`}
            >
              <MessageCircle className="h-4 w-4 shrink-0" />
              <span>අපට WhatsApp කරන්න</span>
            </button>
          </div>
        </div>

        {/* 2. Speed-Dial + Mock Browser Position */}
        <div className="grid gap-6 md:grid-cols-2">
          <div className="border-2 border-ink bg-paper p-4">
            <p className="mb-3 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
              Speed-Dial FAB
            </p>
            <div className="flex min-h-[210px] flex-col items-end justify-end">
              {dialOpen && (
                <div className="mb-3 flex flex-col items-end gap-2">
                  {[
                    { label: "WhatsApp", icon: <MessageCircle className="h-4 w-4" />, bg: "bg-emerald-300" },
                    { label: "Call", icon: <Phone className="h-4 w-4" />, bg: "bg-sky-300" },
                    { label: "Email", icon: <Mail className="h-4 w-4" />, bg: "bg-amber-300" },
                    { label: "Map", icon: <MapPin className="h-4 w-4" />, bg: "bg-rose-300" },
                  ].map((act) => (
                    <button
                      key={act.label}
                      type="button"
                      onClick={() => setDialOpen(false)}
                      className={`inline-flex items-center gap-2 ${motionCls}`}
                    >
                      <span className="border-2 border-ink bg-white px-2 py-0.5 text-xs font-bold shadow-[2px_2px_0_0_#0a0a0a]">
                        {act.label}
                      </span>
                      <span
                        className={`grid h-10 w-10 place-items-center rounded-full border-2 border-ink ${act.bg} text-ink shadow-[2px_2px_0_0_#0a0a0a]`}
                      >
                        {act.icon}
                      </span>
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

          <div className="border-2 border-ink bg-paper p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
                Position Preview
              </p>
              <div className="flex border-2 border-ink bg-white">
                {(["bottom-right", "bottom-left", "bottom-centre"] as const).map(
                  (pos) => (
                    <button
                      key={pos}
                      type="button"
                      onClick={() => setPosition(pos)}
                      className={`px-2 py-0.5 font-mono text-[10px] font-bold uppercase ${
                        position === pos ? "bg-saffron text-ink" : "text-ink/70"
                      }`}
                    >
                      {pos.replace("bottom-", "")}
                    </button>
                  ),
                )}
              </div>
            </div>
            <div className="relative h-44 border-2 border-ink bg-white">
              <div className="border-b-2 border-ink/15 bg-paper px-3 py-1.5 font-mono text-[10px] text-ink/50">
                mock-browser.local
              </div>
              <div className={`absolute ${posClasses[position]}`}>
                <button
                  type="button"
                  aria-label="Mock FAB"
                  className={`grid h-12 w-12 place-items-center rounded-full border-2 border-ink bg-saffron text-ink shadow-[3px_3px_0_0_#0a0a0a] ${motionCls}`}
                >
                  <MessageCircle className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
