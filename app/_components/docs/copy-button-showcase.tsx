"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

function DemoCopyButton({
  value,
  label,
  iconOnly = false,
  motion,
  bg = "bg-saffron",
}: {
  value: string;
  label?: string;
  iconOnly?: boolean;
  motion: boolean;
  bg?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? "Copied" : label ?? "Copy to clipboard"}
      className={`inline-flex items-center gap-1.5 border-2 border-ink font-bold text-ink shadow-[3px_3px_0_0_#0a0a0a] ${
        iconOnly ? "h-10 w-10 justify-center" : "px-3.5 py-2 text-xs uppercase tracking-wider"
      } ${copied ? "bg-emerald-300" : bg} ${
        motion ? "transition duration-150 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none" : "transition-none"
      }`}
    >
      {copied ? (
        <Check className={`h-4 w-4 ${motion ? "scale-110 transition-transform" : ""}`} />
      ) : (
        <Copy className="h-4 w-4" />
      )}
      {!iconOnly && <span>{copied ? "Copied" : label ?? "Copy"}</span>}
      <span className="sr-only" aria-live="polite">
        {copied ? "Copied to clipboard" : ""}
      </span>
    </button>
  );
}

export function CopyButtonShowcase({
  motion,
  onMotionChange,
}: {
  motion: boolean;
  onMotionChange: (m: boolean) => void;
}) {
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
        <div className="flex flex-wrap items-center gap-6">
          <div>
            <p className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
              Icon Copy
            </p>
            <DemoCopyButton value="npm i @sero-ui/react" iconOnly motion={motion} />
          </div>

          <div>
            <p className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
              Text Copy
            </p>
            <DemoCopyButton value="https://seroui.dev" label="Copy Link" motion={motion} bg="bg-sky-300" />
          </div>

          <div>
            <p className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
              Copy Prompt
            </p>
            <DemoCopyButton
              value="Use @sero-ui/react Button with Lanka Brutal styling."
              label="Copy prompt for agent"
              motion={motion}
              bg="bg-violet-300"
            />
          </div>
        </div>

        {/* Install command */}
        <div>
          <p className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
            Install Command
          </p>
          <div className="flex items-center justify-between gap-3 border-2 border-ink bg-ink px-4 py-2.5 text-paper shadow-[3px_3px_0_0_#0a0a0a]">
            <code className="font-mono text-xs sm:text-sm">
              npm install @sero-ui/react
            </code>
            <DemoCopyButton value="npm install @sero-ui/react" iconOnly motion={motion} />
          </div>
        </div>

        {/* Input copy */}
        <div>
          <p className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
            Input Copy (API Key)
          </p>
          <div className="flex max-w-md items-center gap-2">
            <input
              type="text"
              readOnly
              value="sero_live_98a7f6c5d4e3b2a1"
              aria-label="API Key"
              className="w-full border-2 border-ink bg-paper px-3 py-2 font-mono text-xs font-bold text-ink"
            />
            <DemoCopyButton value="sero_live_98a7f6c5d4e3b2a1" label="Copy" motion={motion} />
          </div>
        </div>
      </div>
    </div>
  );
}
