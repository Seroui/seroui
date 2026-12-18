"use client";

import { PreviewThemeSwitcher } from "./preview-theme";
import { useState } from "react";
import { ChevronRight, Home } from "lucide-react";

export function BreadcrumbShowcase({
  motion,
}: {
  motion: boolean;
  onMotionChange: (m: boolean) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const [sep, setSep] = useState<"chevron" | "slash" | "arrow">("chevron");
  const motionCls = motion ? "transition duration-150" : "transition-none";

  const renderSep = () => {
    if (sep === "slash") return <span className="font-mono text-ink/50">/</span>;
    if (sep === "arrow") return <span className="font-mono text-ink/50">→</span>;
    return <ChevronRight className="h-4 w-4 text-ink/50" />;
  };

  return (
    <div className="border-2 border-ink bg-white shadow-[4px_4px_0_0_#0a0a0a]">
      <div className="sero-preview-chrome flex flex-wrap items-center justify-between gap-4 border-b-2 border-ink/15 bg-paper px-4 py-3">
        <span className="font-mono text-xs font-bold uppercase tracking-widest text-ink/70">
          Interactive Preview
        </span>
        <PreviewThemeSwitcher />
      </div>

      <div className="space-y-6 p-6">
        <div>
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
              Standard Breadcrumb (Separator Switcher)
            </p>
            <div className="flex border-2 border-ink bg-white">
              {(["chevron", "slash", "arrow"] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSep(s)}
                  className={`px-2 py-0.5 font-mono text-[10px] font-bold uppercase ${
                    sep === s ? "bg-saffron text-ink" : "text-ink/60"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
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
              <li aria-hidden>{renderSep()}</li>
              <li>
                <a href="#preview" className={`px-1 hover:bg-saffron ${motionCls}`}>
                  Components
                </a>
              </li>
              <li aria-hidden>{renderSep()}</li>
              <li aria-current="page" className="border-2 border-ink bg-saffron px-2 py-0.5 text-xs">
                Breadcrumb
              </li>
            </ol>
          </nav>
        </div>

        <div>
          <p className="mb-2.5 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
            Sinhala Location Breadcrumb
          </p>
          <nav aria-label="Location">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm font-bold">
              <li>ශ්‍රී ලංකාව</li>
              <li aria-hidden>{renderSep()}</li>
              <li>මධ්‍යම පළාත</li>
              <li aria-hidden>{renderSep()}</li>
              <li aria-current="page" className="border-2 border-ink bg-emerald-300 px-2 py-0.5 text-xs">
                මහනුවර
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
