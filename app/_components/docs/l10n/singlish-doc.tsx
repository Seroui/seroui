"use client";

import { useState } from "react";
import { SinglishInput } from "@/components/sero/l10n";
import { L10nDocShell } from "../l10n-doc-shell";

const PRESETS = [
  { label: "ayubowan sri lanka", mode: "si" as const },
  { label: "subha udasenak", mode: "si" as const },
  { label: "obe anawuma ada nomile", mode: "si" as const },
  { label: "vanakkam ilankai", mode: "ta" as const },
  { label: "nandri colombo", mode: "ta" as const },
];

export function SinglishDoc() {
  const [raw, setRaw] = useState("ayubowan sri lanka");
  const [modeKey, setModeKey] = useState(0);
  const [defaultMode, setDefaultMode] = useState<"si" | "ta">("si");

  return (
    <L10nDocShell
      title="Singlish & Tanglish Input"
      description="Real-time phonetic transliteration from Singlish to Sinhala Unicode and Tanglish to Tamil Unicode—no OS keyboard switching required."
      badges={["Phonetic Engine", "Zero Dependencies", "Sinhala + Tamil"]}
      fileName="LocalizedSearch.tsx"
      defaultLocale="si"
      tsxCode={({ theme, locale }) => `// <html data-theme="${theme}">
import { SinglishInput } from "@sero-ui/react";

export function LocalizedSearch() {
  return (
    <SinglishInput
      label="Customer Name"
      defaultMode="${locale === "ta" ? "ta" : "si"}"
      onUnicodeChange={(unicode) => console.log(unicode)}
    />
  );
}`}
      aiSkillMd={`# Sero UI — Singlish & Tanglish Input Skill

## Usage
- Import \`SinglishInput\` from \`@sero-ui/react\` (or pure \`transliterateSinglish\` / \`transliterateTanglish\` from \`@sero-ui/core\`).
- Always collect the Unicode value via \`onUnicodeChange\` when saving to your database.
- Supports \`defaultMode="si" | "ta" | "en"\` and a built-in script mode switcher.`}
      cliCommand={`npm install @sero-ui/react
# or add via registry
npx sero-ui add singlish-input`}
      propsList={[
        {
          name: "label",
          type: "string",
          defaultVal: "—",
          description: "Accessible field label above the input.",
        },
        {
          name: "defaultMode",
          type: '"si" | "ta" | "en"',
          defaultVal: '"si"',
          description: "Initial phonetic transliteration mode.",
        },
        {
          name: "value",
          type: "string",
          defaultVal: "—",
          description: "Controlled Romanized input value.",
        },
        {
          name: "onValueChange",
          type: "(raw: string) => void",
          defaultVal: "—",
          description: "Fires with the raw Romanized string.",
        },
        {
          name: "onUnicodeChange",
          type: "(unicode: string) => void",
          defaultVal: "—",
          description: "Fires with the transliterated Sinhala or Tamil Unicode string.",
        },
        {
          name: "showModeToggle",
          type: "boolean",
          defaultVal: "true",
          description: "Shows the inline සිං / த / EN mode toggle.",
        },
      ]}
      renderPreview={() => (
        <div className="space-y-5">
          <SinglishInput
            key={modeKey}
            label="Type phonetically (Singlish or Tanglish)"
            defaultMode={defaultMode}
            value={raw}
            onValueChange={setRaw}
          />

          <div className="space-y-2">
            <p
              style={{ color: "var(--sero-fg-muted)" }}
              className="font-mono text-[10px] font-bold uppercase tracking-widest"
            >
              Try a preset phrase
            </p>
            <div className="flex flex-wrap gap-2">
              {PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    setDefaultMode(preset.mode);
                    setRaw(preset.label);
                    setModeKey((k) => k + 1);
                  }}
                  style={{
                    borderWidth: "var(--sero-border-width)",
                    borderColor: "var(--sero-border-color)",
                    borderRadius: "var(--sero-radius-control)",
                    backgroundColor: "var(--sero-bg-surface)",
                    color: "var(--sero-fg-primary)",
                  }}
                  className="inline-flex items-center gap-1.5 border px-2.5 py-1 font-mono text-xs font-bold transition hover:brightness-95"
                >
                  <span lang={preset.mode} className="opacity-70">
                    {preset.mode === "si" ? "සිං" : "த"}
                  </span>
                  <span>{preset.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div
            style={{
              borderWidth: "var(--sero-border-width)",
              borderColor: "var(--sero-border-color)",
              borderRadius: "var(--sero-radius-control)",
              backgroundColor: "var(--sero-bg-surface)",
            }}
            className="grid gap-3 border p-3.5 text-xs sm:grid-cols-2"
          >
            <div>
              <p
                style={{ color: "var(--sero-fg-muted)" }}
                className="font-mono text-[10px] font-bold uppercase tracking-wider"
              >
                Singlish keys (Helakuru style)
              </p>
              <p lang="si" className="mt-1 font-mono text-[11px]">
                aa→ආ · ee→ඒ · oo→ඕ · ae→ඇ · kr→ක්‍ර · ky→ක්‍ය · nndh→ඳ
              </p>
            </div>
            <div>
              <p
                style={{ color: "var(--sero-fg-muted)" }}
                className="font-mono text-[10px] font-bold uppercase tracking-wider"
              >
                Tanglish keys
              </p>
              <p lang="ta" className="mt-1 font-mono text-[11px]">
                aa→ஆ · ii→ஈ · uu→ஊ · E→ஏ · O→ஓ · zh→ழ · nd→ந்த · ksh→க்ஷ
              </p>
            </div>
          </div>
        </div>
      )}
    />
  );
}
