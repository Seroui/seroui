"use client";

import { useState } from "react";

type Props = {
  code: string;
  filename?: string;
  label?: string;
};

export function CodeBlock({ code, filename, label }: Props) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="overflow-hidden border-2 border-ink bg-[#141414] shadow-[4px_4px_0_0_#0a0a0a]">
      <div className="flex items-center justify-between gap-3 border-b-2 border-ink/40 px-4 py-2">
        <p className="truncate font-mono text-[11px] font-bold uppercase tracking-wider text-paper/60">
          {filename ?? label ?? "Example"}
        </p>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={filename ? `Copy ${filename}` : "Copy code example"}
          className="shrink-0 border border-paper/30 px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-paper/80 transition hover:border-paper hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saffron"
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[12px] leading-relaxed text-paper/85">
        <code>{code}</code>
      </pre>
    </div>
  );
}
