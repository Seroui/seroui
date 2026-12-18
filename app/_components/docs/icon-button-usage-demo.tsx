"use client";

import { useState } from "react";
import {
  applyPreviewThemeToCode,
  usePreviewTheme,
} from "./preview-theme";

export function IconButtonUsageDemo({ motion }: { motion: boolean }) {
  const theme = usePreviewTheme()?.theme ?? "bold";
  const [tab, setTab] = useState<"tsx" | "md">("tsx");
  const [copied, setCopied] = useState(false);

  const motionProp = motion ? "" : " motion={false}";

  const tsxCode = `import { IconButton } from "@sero-ui/react";
import { Linkedin, Instagram, Github } from "lucide-react";

export function SocialBar() {
  return (
    <div className="flex items-center gap-3">
      <IconButton aria-label="LinkedIn"${motionProp}>
        <Linkedin />
      </IconButton>
      <IconButton aria-label="Instagram" variant="secondary"${motionProp}>
        <Instagram />
      </IconButton>
      <IconButton aria-label="GitHub" variant="brutalist"${motionProp}>
        <Github />
      </IconButton>
    </div>
  );
}`;

  const mdCode = `# IconButton — Sero UI Skill

## Defaults
- Motion: \`${motion ? "on" : "off"}\` (${motion ? "micro-animations enabled on hover/press" : "pass \`motion={false}\`"})

## Color Palette (Edit these to re-theme icon buttons)
- social: #38bdf8 (sky-400) / #fda4af (rose-300)
- utility: #ffb703 (saffron) / #a78bfa (violet-300)
- border/shadow: #0a0a0a

## Categories & Rules
- **Social Media**: LinkedIn, Facebook, Instagram, GitHub, X
- **Media & Engagement**: Play, Like, Share
- **Utility & Actions**: Search, Settings, Notifications, Download
- Always provide \`aria-label\` for screen-reader accessibility`;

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
            {tab === "tsx" ? "SocialBar.tsx" : "icon-button.md"}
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
