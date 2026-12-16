"use client";

import { useState } from "react";
import { NICInput, SLDistrictSelect, SLPhoneInput } from "@/components/sero/l10n";
import { L10nDocShell } from "../l10n-doc-shell";

const SAMPLE_NICS = [
  { label: "Old Male (951234567V)", value: "951234567V" },
  { label: "Old Female (926501234X)", value: "926501234X" },
  { label: "New 12-Digit (200124501234)", value: "200124501234" },
];

const SAMPLE_PHONES = [
  { label: "Dialog (77 123 4567)", value: "77 123 4567" },
  { label: "Mobitel (71 987 6543)", value: "71 987 6543" },
  { label: "Colombo (11 234 5678)", value: "11 234 5678" },
];

export function NicPhoneDoc() {
  const [nic, setNic] = useState("951234567V");
  const [phone, setPhone] = useState("77 123 4567");
  const [district, setDistrict] = useState("LK-11");

  return (
    <L10nDocShell
      title="NIC, +94 Phone & Districts"
      description="Production-ready Sri Lankan identity and address inputs: Old & New NIC parsing with DOB/gender/12-digit conversion, +94 carrier-aware phone formatting, and a Base UI 25-district selector."
      badges={["Base UI Select", "Old & New NIC", "25 Districts"]}
      fileName="SriLankanIdentityForm.tsx"
      defaultLocale="en"
      tsxCode={({ theme, locale }) => `// <html lang="${locale}" data-theme="${theme}">
import { NICInput, SLPhoneInput, SLDistrictSelect } from "@sero-ui/react";

export function SriLankanIdentityForm() {
  return (
    <div className="space-y-4">
      <NICInput showBreakdown onParsedChange={(r) => console.log(r)} />
      <SLPhoneInput onParsedChange={(p) => console.log(p)} />
      <SLDistrictSelect locale="${locale}" />
    </div>
  );
}`}
      aiSkillMd={`# Sero UI — NIC, +94 Phone & District Skill

## Rules
- Use \`<NICInput>\` or \`parseSriLankanNIC()\` to validate both 9-digit + V/X and 12-digit NICs (never write naive regexes that miss the 366-day DRP calendar or female +500 offset).
- Use \`<SLPhoneInput>\` or \`parseSLPhone()\` to normalize to E.164 (\`+94XXXXXXXXX\`) and detect Sri Lankan mobile carriers and area codes.
- Use \`<SLDistrictSelect>\` (built on Base UI Select) for tri-lingual 25-district selection grouped by all 9 provinces.`}
      cliCommand={`npm install @sero-ui/react @base-ui/react
# or add via registry
npx sero-ui add nic-input sl-phone-input sl-district-select`}
      propsList={[
        {
          name: "NICInput.showBreakdown",
          type: "boolean",
          defaultVal: "true",
          description: "Displays extracted Birth Date, Gender/Age, 12-digit NIC, and Voter status.",
        },
        {
          name: "NICInput.onParsedChange",
          type: "(result: NICParseResult) => void",
          defaultVal: "—",
          description: "Emits structured validation & extracted metadata on every change.",
        },
        {
          name: "SLPhoneInput.onParsedChange",
          type: "(result: SLPhoneParseResult) => void",
          defaultVal: "—",
          description: "Emits E.164, local format, carrier (Dialog/Mobitel/Hutch/Airtel), or landline region.",
        },
        {
          name: "SLDistrictSelect.locale",
          type: '"en" | "si" | "ta"',
          defaultVal: "context",
          description: "Renders all 9 provinces & 25 districts in English, Sinhala, or Tamil.",
        },
      ]}
      renderPreview={({ locale }) => (
        <div className="space-y-6">
          <div className="space-y-3">
            <NICInput value={nic} onValueChange={setNic} locale={locale} />
            <div className="flex flex-wrap gap-2">
              {SAMPLE_NICS.map((s) => (
                <button
                  key={s.value}
                  type="button"
                  onClick={() => setNic(s.value)}
                  style={{
                    borderWidth: "var(--sero-border-width)",
                    borderColor: "var(--sero-border-color)",
                    borderRadius: "var(--sero-radius-control)",
                    backgroundColor: "var(--sero-bg-surface)",
                    color: "var(--sero-fg-primary)",
                  }}
                  className="border px-2.5 py-1 font-mono text-[11px] font-bold transition hover:brightness-95"
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-3">
              <SLPhoneInput value={phone} onValueChange={setPhone} />
              <div className="flex flex-wrap gap-1.5">
                {SAMPLE_PHONES.map((s) => (
                  <button
                    key={s.value}
                    type="button"
                    onClick={() => setPhone(s.value)}
                    style={{
                      borderWidth: "var(--sero-border-width)",
                      borderColor: "var(--sero-border-color)",
                      borderRadius: "var(--sero-radius-control)",
                      backgroundColor: "var(--sero-bg-surface)",
                      color: "var(--sero-fg-primary)",
                    }}
                    className="border px-2 py-1 font-mono text-[10px] font-bold transition hover:brightness-95"
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <SLDistrictSelect
              value={district}
              onValueChange={setDistrict}
              locale={locale}
            />
          </div>
        </div>
      )}
    />
  );
}
