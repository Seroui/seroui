"use client";

import { useState } from "react";
import { ChevronRight, Home } from "lucide-react";

export function BreadcrumbShowcase({
  motion,
  onMotionChange,
}: {
  motion: boolean;
  onMotionChange: (m: boolean) => void;
}) {
  const [expanded, setExpanded] = useState(false);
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
        <div>
          <p className="mb-2.5 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
            Standard Breadcrumb
          </p>
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm font-bold">
              <li>
                <a
                  href="#preview"
                  aria-label="Home"
                  className={`inline-flex items-center gap-1 px-1 hover:bg-saffron ${motionCls}`}
                >
                  <Home className="h-3.5 w-3.5" />
                  Home
                </a>
              </li>
              <li aria-hidden><ChevronRight className="h-4 w-4 text-ink/50" /></li>
              <li>
                <a href="#preview" className={`px-1 hover:bg-saffron ${motionCls}`}>
                  Components
                </a>
              </li>
              <li aria-hidden><ChevronRight className="h-4 w-4 text-ink/50" /></li>
              <li aria-current="page" className="border-2 border-ink bg-saffron px-2 py-0.5 text-xs">
                Breadcrumb
              </li>
            </ol>
          </nav>
        </div>

        <div>
          <p className="mb-2.5 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
            Collapsed Middle (Click &quot;…&quot; to expand)
          </p>
          <nav aria-label="Collapsed Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm font-bold">
              <li>
                <a href="#preview" className="px-1 hover:bg-sky-200">
                  Home
                </a>
              </li>
              <li aria-hidden><ChevronRight className="h-4 w-4 text-ink/50" /></li>
              {expanded ? (
                <>
                  <li>
                    <a href="#preview" className="px-1 hover:bg-sky-200">
                      Docs
                    </a>
                  </li>
                  <li aria-hidden><ChevronRight className="h-4 w-4 text-ink/50" /></li>
                  <li>
                    <a href="#preview" className="px-1 hover:bg-sky-200">
                      Navigation
                    </a>
                  </li>
                </>
              ) : (
                <li>
                  <button
                    type="button"
                    aria-label="Show full path"
                    onClick={() => setExpanded(true)}
                    className="border-2 border-ink bg-paper px-2 py-0.5 font-mono text-xs font-black hover:bg-saffron"
                  >
                    …
                  </button>
                </li>
              )}
              <li aria-hidden><ChevronRight className="h-4 w-4 text-ink/50" /></li>
              <li aria-current="page" className="font-black text-ink">
                Breadcrumb
              </li>
            </ol>
          </nav>
        </div>
      </div>
    </div>
  );
}
