"use client";

import { LKRDisplay, LangSwitcher } from "@/components/sero/l10n";
import type { SeroLocale } from "@/lib/sero/l10n";
import { L10nDocShell } from "../l10n-doc-shell";

const CARD_COPY: Record<
  SeroLocale,
  { badge: string; title: string; body: string; cta: string }
> = {
  en: {
    badge: "Islandwide Delivery",
    title: "Fresh Ceylon Tea — Colombo to Jaffna",
    body: "Switch languages above to see typography metrics, line-height, and LKR currency adapt automatically.",
    cta: "Order now",
  },
  si: {
    badge: "දිවයින පුරා බෙදාහැරීම",
    title: "නැවුම් ලංකා තේ — කොළඹ සිට යාපනය දක්වා",
    body: "ඉහත භාෂාව මාරු කිරීමෙන් සිංහල අකුරු, පේළි පරතරය සහ රුපියල් අගයන් ස්වයංක්‍රීයව වෙනස් වේ.",
    cta: "දැන් ඇණවුම් කරන්න",
  },
  ta: {
    badge: "தீவு முழுவதும் விநியோகம்",
    title: "புதிய இலங்கை தேயிலை — கொழும்பு முதல் யாழ்ப்பாணம் வரை",
    body: "மேலே உள்ள மொழியை மாற்றினால் தமிழ் எழுத்துரு, வரி இடைவெளி மற்றும் ரூபாய் வடிவம் தானாக மாறும்.",
    cta: "இப்போது ஆர்டர் செய்க",
  },
};

export function LangSwitcherDoc() {
  return (
    <L10nDocShell
      title="Lang Switcher"
      description="Accessible tri-lingual switcher for English, Sinhala (සිං), and Tamil (த) in three variants—Segmented Pill (Motion layoutId), Compact Cycle, and Base UI Dropdown Menu."
      badges={["Base UI Menu", "Motion layoutId", "EN · සිං · த"]}
      fileName="TriLingualHeader.tsx"
      defaultLocale="en"
      tsxCode={({ theme, locale }) => `// <html lang="${locale}" data-theme="${theme}">
import { SeroLocaleProvider, LangSwitcher } from "@sero-ui/react";

export function TriLingualHeader() {
  return (
    <SeroLocaleProvider defaultLocale="${locale}">
      <div className="flex flex-wrap items-center gap-4">
        <LangSwitcher variant="segmented" />
        <LangSwitcher variant="compact" />
        <LangSwitcher variant="dropdown" />
      </div>
    </SeroLocaleProvider>
  );
}`}
      aiSkillMd={`# Sero UI — Lang Switcher & Locale Provider Skill

## Usage
- Wrap your app or section in \`<SeroLocaleProvider defaultLocale="en">\`.
- Place \`<LangSwitcher variant="segmented" | "compact" | "dropdown" />\` anywhere inside; all child \`LKRDisplay\`, \`NICInput\`, and \`SLDistrictSelect\` components react automatically.
- The \`dropdown\` variant uses \`@base-ui/react/menu\` for full WCAG 2.2 keyboard navigation.`}
      cliCommand={`npm install @sero-ui/react @base-ui/react motion
# or add via registry
npx sero-ui add lang-switcher`}
      propsList={[
        {
          name: "variant",
          type: '"segmented" | "compact" | "dropdown"',
          defaultVal: '"segmented"',
          description: "Visual pattern: sliding pill group, 1-click cycle button, or Base UI Menu.",
        },
        {
          name: "value",
          type: '"en" | "si" | "ta"',
          defaultVal: "context",
          description: "Optional controlled locale; defaults to SeroLocaleProvider.",
        },
        {
          name: "onValueChange",
          type: '(next: "en" | "si" | "ta") => void',
          defaultVal: "—",
          description: "Callback fired when the user picks a new script.",
        },
      ]}
      renderPreview={({ locale, motion }) => {
        const copy = CARD_COPY[locale];

        return (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-4">
              <div className="space-y-1.5">
                <p
                  style={{ color: "var(--sero-fg-muted)" }}
                  className="font-mono text-[10px] font-bold uppercase tracking-widest"
                >
                  Segmented Pill
                </p>
                <LangSwitcher variant="segmented" />
              </div>

              <div className="space-y-1.5">
                <p
                  style={{ color: "var(--sero-fg-muted)" }}
                  className="font-mono text-[10px] font-bold uppercase tracking-widest"
                >
                  Compact Cycle
                </p>
                <LangSwitcher variant="compact" />
              </div>

              <div className="space-y-1.5">
                <p
                  style={{ color: "var(--sero-fg-muted)" }}
                  className="font-mono text-[10px] font-bold uppercase tracking-widest"
                >
                  Base UI Dropdown
                </p>
                <LangSwitcher variant="dropdown" />
              </div>
            </div>

            {/* Live Connected Preview Card */}
            <div
              lang={locale}
              style={{
                borderWidth: "var(--sero-border-width)",
                borderColor: "var(--sero-border-color)",
                borderRadius: "var(--sero-radius-card)",
                backgroundColor: "var(--sero-bg-surface)",
                boxShadow: "var(--sero-shadow-card)",
              }}
              className="space-y-3 border p-5"
            >
              <span
                style={{
                  backgroundColor: "var(--sero-accent)",
                  color: "var(--sero-accent-fg)",
                  borderRadius: "var(--sero-radius-control)",
                }}
                className="inline-block px-2.5 py-0.5 text-xs font-bold"
              >
                {copy.badge}
              </span>
              <h3 className="text-xl font-black leading-[1.5]">
                {copy.title}
              </h3>
              <p
                style={{ color: "var(--sero-fg-muted)" }}
                className="text-sm leading-[1.7]"
              >
                {copy.body}
              </p>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <LKRDisplay
                  amount={3450}
                  locale={locale}
                  animate={motion}
                  className="text-xl font-black"
                />
                <button
                  type="button"
                  style={{
                    borderWidth: "var(--sero-border-width)",
                    borderColor: "var(--sero-border-color)",
                    borderRadius: "var(--sero-radius-control)",
                    backgroundColor: "var(--sero-accent)",
                    color: "var(--sero-accent-fg)",
                    boxShadow: "var(--sero-shadow-control)",
                  }}
                  className="border px-4 py-2 text-sm font-black transition hover:brightness-95"
                >
                  {copy.cta}
                </button>
              </div>
            </div>
          </div>
        );
      }}
    />
  );
}
