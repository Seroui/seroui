"use client";

import { useState } from "react";
import {
  applyPreviewThemeToCode,
  usePreviewTheme,
} from "./preview-theme";

export function LinkButtonUsageDemo({ motion }: { motion: boolean }) {
  const theme = usePreviewTheme()?.theme ?? "bold";
  const [tab, setTab] = useState<"tsx" | "md">("tsx");
  const [copied, setCopied] = useState(false);

  const motionProp = motion ? "" : " motion={false}";

  const tsxCode = `import Link from "next/link";
import { LinkButton } from "@sero-ui/react";

export function DocsLinks() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <LinkButton asChild variant="underline"${motionProp}>
        <Link href="/docs/introduction">Read more →</Link>
      </LinkButton>

      <LinkButton
        href="https://nextjs.org"
        external${motionProp}
      >
        Next.js Docs
      </LinkButton>

      <LinkButton href="/brand-kit.zip" download${motionProp}>
        Download kit
      </LinkButton>
    </div>
  );
}`;

  const mdCode = `# LinkButton — Sero UI Skill

## Defaults
- Motion: \`${motion ? "on" : "off"}\` (${motion ? "underline slide & 3px arrow nudge" : "pass \`motion={false}\`"})

## Color Palette (Edit these to re-theme links)
- hover-highlight: #ffb703 (saffron) / #bae6fd (sky-200)
- cta-bg: #38bdf8 (sky-400), border: #0a0a0a

## Next.js, Accessibility & Sinhala Rules
- Internal routes: wrap \`next/link\` with \`asChild\`
- External links: set \`external\` (adds \`target="_blank"\`, \`rel="noopener noreferrer"\`, and \`sr-only\` "(opens in a new tab)")
- Active nav links: set \`active\` (\`aria-current="page"\`)
- Sinhala: always use \`underline-offset-4\` so underlines never cut through vowel signs`;

  const activeContent = applyPreviewThemeToCode(
    tab === "tsx" ? tsxCode : mdCode,
    theme,
    tab,
  );

  const handleCopy = async () => {
    await navigator.clipboard.writeText(activeContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="border-2 border-ink bg-white shadow-[4px_4px_0_0_#0a0a0a]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-ink/15 bg-paper px-4 py-2.5">
        <div className="flex items-center gap-2">
          <div className="flex border-2 border-ink bg-white">
            {(
              [
                { id: "tsx", label: "TSX" },
                { id: "md", label: "AI (.md)" },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase transition ${
                  tab === t.id
                    ? "bg-ink text-white"
                    : "text-ink/70 hover:text-ink"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
          <span className="font-mono text-xs font-bold text-ink/60">
            {tab === "tsx" ? "DocsLinks.tsx" : "link-button.md"}
          </span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="border-2 border-ink bg-saffron px-2.5 py-1 font-mono text-[11px] font-bold uppercase transition hover:brightness-95"
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>

      <pre className="overflow-x-auto bg-ink p-4 font-mono text-xs leading-relaxed text-paper">
        <code>{activeContent}</code>
      </pre>
    </div>
  );
}
