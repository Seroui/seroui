"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, Copy, Terminal } from "lucide-react";

type CliTab = "terminal" | "claude" | "cursor" | "codex";

const CLI_SNIPPETS: Record<
  CliTab,
  { label: string; command: string; note: string }
> = {
  terminal: {
    label: "Terminal",
    command: "npx sero-ui init",
    note: "Writes sero.config.json, CSS theme tokens, SKILL.md, AGENTS.md, and llms.txt.",
  },
  claude: {
    label: "Claude Code",
    command:
      'claude "Read .claude/skills/sero-ui/SKILL.md and build a Sri Lankan checkout page with NICInput and LKRDisplay."',
    note: "Reads your local SKILL.md and CLAUDE.md rules automatically.",
  },
  cursor: {
    label: "Cursor",
    command:
      'Use @AGENTS.md and build a tri-lingual Navbar with LangSwitcher and Bold/Clean theme tokens.',
    note: "Picks up .cursor/rules and AGENTS.md context in Composer.",
  },
  codex: {
    label: "Codex",
    command:
      'codex "Follow AGENTS.md and add a SinglishInput search bar with Sinhala WARNA typography."',
    note: "Uses AGENTS.md and /llms.txt for typed props and Sinhala/Tamil safety.",
  },
};

export function LandingCliStrip() {
  const [tab, setTab] = useState<CliTab>("terminal");
  const [copied, setCopied] = useState(false);

  const active = CLI_SNIPPETS[tab];

  const handleCopy = async () => {
    await navigator.clipboard.writeText(active.command);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div
      data-doodle="card"
      style={{
        borderWidth: "var(--sero-border-width)",
        borderColor: "var(--sero-border-color)",
        borderRadius: "var(--sero-radius-card)",
        backgroundColor: "var(--sero-bg-surface)",
        boxShadow: "var(--sero-shadow-card)",
      }}
      className="border"
    >
      <div
        style={{
          borderBottomWidth: "1px",
          borderColor: "var(--sero-hairline-color)",
          backgroundColor: "var(--sero-bg-subtle)",
        }}
        className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3"
      >
        <div
          role="tablist"
          aria-label="Setup tool"
          className="flex flex-wrap items-center gap-1"
        >
          {(Object.keys(CLI_SNIPPETS) as CliTab[]).map((key) => {
            const selected = tab === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setTab(key)}
                style={
                  selected
                    ? {
                        backgroundColor: "var(--sero-accent)",
                        color: "var(--sero-accent-fg)",
                        borderRadius: "var(--sero-radius-control)",
                      }
                    : { color: "var(--sero-fg-primary)" }
                }
                className="px-3 py-1 text-xs font-semibold transition"
              >
                {CLI_SNIPPETS[key].label}
              </button>
            );
          })}
        </div>

        <Link
          href="/docs/cli"
          style={{ color: "var(--sero-fg-muted)" }}
          className="text-xs font-semibold underline underline-offset-4 hover:opacity-100"
        >
          CLI reference
        </Link>
      </div>

      <div className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center">
        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="flex items-start gap-2.5 font-mono text-xs font-semibold sm:text-sm">
            <Terminal
              style={{ color: "var(--sero-fg-muted)" }}
              className="mt-0.5 h-4 w-4 shrink-0"
            />
            <code className="break-words">{active.command}</code>
          </div>
          <p style={{ color: "var(--sero-fg-muted)" }} className="text-xs">
            {active.note}
          </p>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          style={{
            borderWidth: "var(--sero-border-width)",
            borderColor: "var(--sero-border-color)",
            borderRadius: "var(--sero-radius-control)",
            backgroundColor: "var(--sero-accent)",
            color: "var(--sero-accent-fg)",
            boxShadow: "var(--sero-shadow-accent)",
          }}
          className="inline-flex min-h-9 shrink-0 items-center gap-1.5 self-start border px-3.5 py-1.5 text-xs font-bold transition hover:brightness-95 sm:self-center"
        >
          {copied ? (
            <Check className="h-3.5 w-3.5" />
          ) : (
            <Copy className="h-3.5 w-3.5" />
          )}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
    </div>
  );
}
