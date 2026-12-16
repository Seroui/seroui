"use client";

import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Download,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";

export function LinkButtonShowcase({
  motion,
  onMotionChange,
}: {
  motion: boolean;
  onMotionChange: (m: boolean) => void;
}) {
  const [downloaded, setDownloaded] = useState(false);
  const motionCls = motion ? "transition duration-200" : "transition-none";

  const handleDownloadDemo = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (downloaded) return;
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 1600);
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

      <div className="space-y-7 p-6">
        {/* 1. Text Links */}
        <div className="space-y-3">
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
            1. Text Links
          </p>
          <p className="text-sm text-ink/80">
            Read the{" "}
            <a
              href="#usage"
              className={`font-bold underline decoration-2 decoration-ink underline-offset-4 hover:bg-saffron ${motionCls}`}
            >
              theming guidelines
            </a>{" "}
            or check{" "}
            <a
              href="#props"
              className={`inline-flex items-center gap-1.5 font-bold underline underline-offset-4 hover:bg-sky-200 ${motionCls}`}
            >
              Changelog
              <span className="border border-ink bg-lime px-1.5 py-0.5 font-mono text-[10px] font-black uppercase no-underline">
                New
              </span>
            </a>{" "}
            ·{" "}
            <span
              aria-disabled="true"
              className="cursor-not-allowed font-bold text-ink/40 line-through"
            >
              Deprecated
            </span>
          </p>

          <div className="flex flex-wrap items-center gap-6 pt-1">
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
        </div>

        {/* 2. Navigation Links */}
        <div className="flex flex-wrap items-center gap-6">
          <div>
            <p className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
              2. Nav Link (Active)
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
              Skip Link (Focus-visible)
            </p>
            <a
              href="#usage"
              className="inline-block border-2 border-ink bg-lime px-3 py-1.5 font-mono text-xs font-bold text-ink shadow-[2px_2px_0_0_#0a0a0a]"
            >
              Skip to content
            </a>
          </div>
        </div>

        {/* 3. External & Special */}
        <div className="space-y-3">
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
            3. External &amp; Special
          </p>
          <div className="flex flex-wrap items-center gap-4">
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

            <a
              href="#usage"
              onClick={handleDownloadDemo}
              className={`inline-flex items-center gap-2 border-2 border-ink px-3 py-1.5 text-xs font-bold ${motionCls} ${
                downloaded
                  ? "bg-emerald-300 text-ink shadow-[2px_2px_0_0_#0a0a0a]"
                  : "bg-white hover:bg-paper"
              }`}
            >
              {downloaded ? (
                <Check className={`h-3.5 w-3.5 ${motion ? "scale-110 transition-transform" : ""}`} />
              ) : (
                <Download className="h-3.5 w-3.5" />
              )}
              {downloaded ? "Downloaded!" : "brand-kit.zip (2.4 MB)"}
            </a>

            <a
              href="https://wa.me/94771234567"
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 border-2 border-ink bg-emerald-300 px-3 py-1.5 text-xs font-bold text-ink shadow-[2px_2px_0_0_#0a0a0a] ${motionCls}`}
            >
              <MessageCircle className="h-3.5 w-3.5" />
              WhatsApp
            </a>

            <a
              href="mailto:hello@seroui.dev"
              className="inline-flex items-center gap-1.5 text-sm font-bold underline underline-offset-4 hover:bg-sky-200"
            >
              <Mail className="h-3.5 w-3.5" />
              hello@seroui.dev
            </a>

            <a
              href="tel:+94112345678"
              className="inline-flex items-center gap-1.5 text-sm font-bold underline underline-offset-4 hover:bg-sky-200"
            >
              <Phone className="h-3.5 w-3.5" />
              +94 11 234 5678
            </a>
          </div>
        </div>

        {/* 4. Button-Style, Card Link & Sinhala */}
        <div className="flex flex-wrap items-center gap-6">
          <div>
            <p className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
              4. Button-Style CTA
            </p>
            <a
              href="#usage"
              className={`inline-flex items-center gap-2 border-2 border-ink bg-sky-400 px-4 py-2 text-sm font-bold text-ink shadow-[3px_3px_0_0_#0a0a0a] hover:-translate-y-0.5 ${motionCls}`}
            >
              Get Started
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="relative border-2 border-ink bg-paper p-3 shadow-[3px_3px_0_0_#0a0a0a] hover:bg-saffron/30">
            <p className="font-mono text-[10px] font-bold uppercase text-ink/60">
              Card Link
            </p>
            <a
              href="#usage"
              className="text-sm font-black text-ink after:absolute after:inset-0"
            >
              Explore Components →
            </a>
          </div>

          <div>
            <p className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
              Sinhala (underline-offset-4)
            </p>
            <a
              href="#usage"
              hrefLang="si"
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
