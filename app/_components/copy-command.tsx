"use client";

import { useState } from "react";

type Props = {
  command: string;
  label?: string;
  className?: string;
};

export function CopyCommand({ command, label, className = "" }: Props) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Copy ${command}`}
      className={`group inline-flex items-center gap-3 border-2 border-ink bg-white px-3 py-2 text-left shadow-[4px_4px_0_0_#0a0a0a] transition active:translate-x-[4px] active:translate-y-[4px] active:shadow-none ${className}`}
    >
      <span className="select-all font-mono text-sm font-medium">{label ?? command}</span>
      <span className="border-l-2 border-ink pl-3 font-sans text-[10px] font-black uppercase tracking-widest">
        {copied ? "Copied" : "Copy"}
      </span>
    </button>
  );
}
