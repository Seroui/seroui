"use client";

import { useState } from "react";
import { Check, Copy, Eye, EyeOff } from "lucide-react";

function DemoCopyButton({
  value,
  label,
  copiedLabel = "Copied",
  iconOnly = false,
  pill = false,
  motion,
  bg = "bg-saffron",
}: {
  value: string;
  label?: string;
  copiedLabel?: string;
  iconOnly?: boolean;
  pill?: boolean;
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
      aria-label={copied ? copiedLabel : label ?? "Copy to clipboard"}
      className={`inline-flex items-center gap-1.5 border-2 border-ink font-bold text-ink shadow-[3px_3px_0_0_#0a0a0a] ${
        pill ? "rounded-full" : ""
      } ${
        iconOnly
          ? "h-10 w-10 justify-center"
          : "px-3.5 py-2 text-xs uppercase tracking-wider"
      } ${copied ? "bg-emerald-300" : bg} ${
        motion
          ? "transition duration-150 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
          : "transition-none"
      }`}
    >
      {copied ? (
        <Check
          className={`h-4 w-4 ${motion ? "scale-110 transition-transform" : ""}`}
        />
      ) : (
        <Copy className="h-4 w-4" />
      )}
      {!iconOnly && <span>{copied ? copiedLabel : label ?? "Copy"}</span>}
      <span className="sr-only" aria-live="polite">
        {copied ? "Copied to clipboard" : ""}
      </span>
    </button>
  );
}

const pkgCommands = {
  npm: "npm install @sero-ui/react",
  pnpm: "pnpm add @sero-ui/react",
  yarn: "yarn add @sero-ui/react",
  bun: "bun add @sero-ui/react",
};

export function CopyButtonShowcase({
  motion,
  onMotionChange,
}: {
  motion: boolean;
  onMotionChange: (m: boolean) => void;
}) {
  const [pkg, setPkg] = useState<keyof typeof pkgCommands>("npm");
  const [revealKey, setRevealKey] = useState(false);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const secretKey = "sk_live_98a7f6c5d4e3b2a1";

  const copySwatch = async (hex: string) => {
    await navigator.clipboard.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1400);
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
        {/* 1. Core Layouts & Sinhala */}
        <div className="flex flex-wrap items-center gap-5">
          <div>
            <p className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
              Icon Copy
            </p>
            <DemoCopyButton value="npm i @sero-ui/react" iconOnly motion={motion} />
          </div>

          <div>
            <p className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
              Pill Copy Link
            </p>
            <DemoCopyButton
              value="https://seroui.dev"
              label="Copy Link"
              pill
              motion={motion}
              bg="bg-sky-300"
            />
          </div>

          <div>
            <p className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
              Copy Prompt
            </p>
            <DemoCopyButton
              value="Use @sero-ui/react CopyButton with Lanka Brutal styling."
              label="Copy prompt for agent"
              motion={motion}
              bg="bg-violet-300"
            />
          </div>

          <div>
            <p className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
              Sinhala
            </p>
            <DemoCopyButton
              value="ආයුබෝවන් Sero UI"
              label="පිටපත් කරන්න"
              copiedLabel="පිටපත් කළා"
              motion={motion}
              bg="bg-amber-300"
            />
          </div>
        </div>

        {/* 2. Install Command with Package Manager Tabs */}
        <div>
          <p className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
            Install Command (Strips &quot;$ &quot; prompt)
          </p>
          <div className="border-2 border-ink bg-ink text-paper shadow-[3px_3px_0_0_#0a0a0a]">
            <div className="flex border-b border-paper/20 px-3 pt-2">
              {(Object.keys(pkgCommands) as (keyof typeof pkgCommands)[]).map(
                (name) => (
                  <button
                    key={name}
                    type="button"
                    onClick={() => setPkg(name)}
                    className={`px-3 py-1 font-mono text-xs font-bold uppercase ${
                      pkg === name
                        ? "border-b-2 border-saffron text-saffron"
                        : "text-paper/60 hover:text-paper"
                    }`}
                  >
                    {name}
                  </button>
                ),
              )}
            </div>
            <div className="flex items-center justify-between gap-3 px-4 py-3">
              <code className="font-mono text-xs sm:text-sm">
                <span className="select-none text-saffron">$ </span>
                {pkgCommands[pkg]}
              </code>
              <DemoCopyButton value={pkgCommands[pkg]} iconOnly motion={motion} />
            </div>
          </div>
        </div>

        {/* 3. Masked Secret Input Copy + Color Swatch Copy */}
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <p className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
              Input Copy (Masked Secret)
            </p>
            <div className="flex items-center gap-2">
              <input
                type="text"
                readOnly
                value={revealKey ? secretKey : "sk_live_••••••••••••b2a1"}
                aria-label="API Key"
                className="w-full border-2 border-ink bg-paper px-3 py-2 font-mono text-xs font-bold text-ink"
              />
              <button
                type="button"
                aria-label={revealKey ? "Hide API key" : "Reveal API key"}
                onClick={() => setRevealKey((r) => !r)}
                className="grid h-10 w-10 shrink-0 place-items-center border-2 border-ink bg-white hover:bg-paper"
              >
                {revealKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
              <DemoCopyButton value={secretKey} label="Copy" motion={motion} />
            </div>
          </div>

          <div>
            <p className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
              Color Swatch Copy
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              {[
                { hex: "#ffb703", cls: "bg-saffron" },
                { hex: "#38bdf8", cls: "bg-sky-400" },
                { hex: "#a78bfa", cls: "bg-violet-400" },
              ].map((sw) => (
                <button
                  key={sw.hex}
                  type="button"
                  onClick={() => copySwatch(sw.hex)}
                  className={`inline-flex items-center gap-1.5 border-2 border-ink ${sw.cls} px-3 py-2 font-mono text-xs font-bold text-ink shadow-[2px_2px_0_0_#0a0a0a]`}
                >
                  {copiedHex === sw.hex ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      Copied
                    </>
                  ) : (
                    sw.hex
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
