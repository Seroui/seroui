"use client";

import { useState } from "react";

export function ButtonUsageDemo({
  theme,
  motion,
}: {
  theme: "bold" | "clean";
  motion: boolean;
}) {
  const [copied, setCopied] = useState(false);

  const motionProp = motion ? "" : " motion={false}";

  const code = `// <html data-theme="${theme}">
import { Button } from "@sero-ui/react";

export function CheckoutActions() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="primary"${motionProp}>Complete order</Button>
      <Button variant="secondary"${motionProp}>Save draft</Button>
      <Button variant="brutalist"${motionProp} loading>
        Processing
      </Button>
      <Button
        className="bg-amber-400 text-black hover:bg-amber-500"${motionProp}
      >
        Custom Color
      </Button>
    </div>
  );
}`;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="border-2 border-ink bg-white shadow-[4px_4px_0_0_#0a0a0a]">
      <div className="flex items-center justify-between gap-2 border-b-2 border-ink/15 bg-paper px-4 py-2.5">
        <span className="font-mono text-xs font-bold uppercase tracking-widest text-ink/70">
          CheckoutActions.tsx
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="border-2 border-ink bg-saffron px-2.5 py-1 font-mono text-[11px] font-bold uppercase transition hover:brightness-95"
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>

      <pre className="overflow-x-auto bg-ink p-4 font-mono text-xs leading-relaxed text-paper">
        <code>{code}</code>
      </pre>
    </div>
  );
}
