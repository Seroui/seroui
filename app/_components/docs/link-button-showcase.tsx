"use client";

import { ArrowLeft, ArrowRight, ArrowUpRight, Download, Mail, Phone } from "lucide-react";

export function LinkButtonShowcase({
  motion,
  onMotionChange,
}: {
  motion: boolean;
  onMotionChange: (m: boolean) => void;
}) {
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

      <div className="space-y-6 p-6">
        {/* Inline text link */}
        <div>
          <p className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
            Text Link (Inline)
          </p>
          <p className="text-sm text-ink/80">
            Read the{" "}
            <a
              href="#usage"
              className={`font-bold underline decoration-2 decoration-ink underline-offset-4 hover:bg-saffron ${motionCls}`}
            >
              theming guidelines
            </a>{" "}
            before customizing tokens.
          </p>
        </div>

        {/* Standalone + Back + External */}
        <div className="flex flex-wrap items-center gap-6">
          <div>
            <p className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
              Standalone Link
            </p>
            <a
              href="#usage"
              className={`group inline-flex items-center gap-1.5 px-1 text-sm font-bold text-ink underline underline-offset-4 hover:bg-sky-200 ${motionCls}`}
            >
              Read more
              <ArrowRight
                className={`h-4 w-4 ${
                  motion ? "transition-transform group-hover:translate-x-1" : ""
                }`}
              />
            </a>
          </div>

          <div>
            <p className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
              Back Link
            </p>
            <a
              href="#preview"
              className={`group inline-flex items-center gap-1.5 text-sm font-bold text-ink underline-offset-4 hover:underline ${motionCls}`}
            >
              <ArrowLeft
                className={`h-4 w-4 ${
                  motion ? "transition-transform group-hover:-translate-x-1" : ""
                }`}
              />
              Back to shop
            </a>
          </div>

          <div>
            <p className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
              External Link
            </p>
            <a
              href="https://nextjs.org"
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1 px-1 text-sm font-bold text-ink underline underline-offset-4 hover:bg-lime ${motionCls}`}
            >
              Next.js Docs
              <ArrowUpRight className="h-4 w-4" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </div>

        {/* Nav link + Download + Email/Phone */}
        <div className="flex flex-wrap items-center gap-6">
          <div>
            <p className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
              Nav Link (Active)
            </p>
            <nav className="flex items-center gap-2">
              <a
                href="#preview"
                aria-current="page"
                className="border-2 border-ink bg-saffron px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-ink shadow-[2px_2px_0_0_#0a0a0a]"
              >
                Overview
              </a>
              <a
                href="#props"
                className={`px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-ink/70 hover:text-ink ${motionCls}`}
              >
                API
              </a>
            </nav>
          </div>

          <div>
            <p className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
              Download Link
            </p>
            <a
              href="#usage"
              download
              className={`inline-flex items-center gap-2 border-2 border-ink bg-white px-3 py-1.5 text-xs font-bold hover:bg-paper ${motionCls}`}
            >
              <Download className="h-3.5 w-3.5" />
              brand-kit.zip (2.4 MB)
            </a>
          </div>

          <div>
            <p className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
              Email &amp; Phone
            </p>
            <div className="flex items-center gap-4 text-sm font-bold">
              <a
                href="mailto:hello@seroui.dev"
                className="inline-flex items-center gap-1.5 underline underline-offset-4 hover:text-indigo-600"
              >
                <Mail className="h-3.5 w-3.5" />
                hello@seroui.dev
              </a>
              <a
                href="tel:+94112345678"
                className="inline-flex items-center gap-1.5 underline underline-offset-4 hover:text-indigo-600"
              >
                <Phone className="h-3.5 w-3.5" />
                +94 11 234 5678
              </a>
            </div>
          </div>
        </div>

        {/* Button-style CTA + Sinhala */}
        <div className="flex flex-wrap items-center gap-8">
          <div>
            <p className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
              Button-Style Link (CTA)
            </p>
            <a
              href="#usage"
              className={`inline-flex items-center gap-2 border-2 border-ink bg-sky-400 px-4 py-2 text-sm font-bold text-ink shadow-[3px_3px_0_0_#0a0a0a] hover:-translate-y-0.5 ${motionCls}`}
            >
              Get Started
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div>
            <p className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
              Sinhala Link (underline-offset-4)
            </p>
            <a
              href="#usage"
              className={`text-sm font-bold text-ink underline underline-offset-4 hover:bg-saffron ${motionCls}`}
            >
              සම්පූර්ණ ලියකියවිලි කියවන්න →
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
