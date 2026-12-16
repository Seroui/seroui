"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import {
  IndicTextReveal,
  LKRDisplay,
  LangSwitcher,
  NICInput,
  SLDistrictSelect,
  SLPhoneInput,
  SinglishInput,
} from "@/components/sero/l10n";
import type { SeroLocale } from "@/lib/sero/l10n";
import { L10nDocShell } from "../l10n-doc-shell";

const COPY: Record<
  SeroLocale,
  {
    title: string;
    subtitle: string;
    nameLabel: string;
    totalLabel: string;
    submit: string;
    submitted: string;
  }
> = {
  en: {
    title: "Express Sri Lankan Checkout",
    subtitle: "Complete tri-lingual KYC & delivery form powered by Sero UI.",
    nameLabel: "Full Name (Singlish / Tanglish supported)",
    totalLabel: "Payable Total",
    submit: "Confirm Order",
    submitted: "Order verified & ready!",
  },
  si: {
    title: "ක්ෂණික ශ්‍රී ලංකා ඇණවුම",
    subtitle: "Sero UI සමඟ ත්‍රිභාෂා KYC සහ බෙදාහැරීමේ පෝරමය.",
    nameLabel: "සම්පූර්ණ නම (සිංග්ලිෂ් ටයිප් කළ හැක)",
    totalLabel: "ගෙවිය යුතු මුළු මුදල",
    submit: "ඇණවුම තහවුරු කරන්න",
    submitted: "ඇණවුම සාර්ථකව තහවුරු විය!",
  },
  ta: {
    title: "விரைவு இலங்கை ஆர்டர்",
    subtitle: "Sero UI உடன் மும்மொழி KYC மற்றும் விநியோக படிவம்.",
    nameLabel: "முழு பெயர் (தங்கிலீஷ் ஆதரவு)",
    totalLabel: "மொத்த தொகை",
    submit: "ஆர்டரை உறுதி செய்க",
    submitted: "ஆர்டர் வெற்றிகரமாக உறுதிப்படுத்தப்பட்டது!",
  },
};

export function BlocksDoc() {
  const [nameRaw, setNameRaw] = useState("kasun perera");
  const [nic, setNic] = useState("951234567V");
  const [phone, setPhone] = useState("77 123 4567");
  const [district, setDistrict] = useState("LK-11");
  const [submitted, setSubmitted] = useState(false);

  const deliveryFee = district === "LK-11" ? 350 : 650;
  const total = 4850 + deliveryFee;

  return (
    <L10nDocShell
      title="Sri Lankan Production Block"
      description="A complete, theme-aware Tri-lingual KYC & LKR Checkout block combining every Sri Lankan Localization component—ready to drop into real e-commerce, fintech, or SaaS apps."
      badges={["Full Block", "4 Themes", "Copy-Paste Registry"]}
      fileName="SriLankanCheckoutBlock.tsx"
      defaultLocale="si"
      tsxCode={({ theme, locale }) => `// <html lang="${locale}" data-theme="${theme}">
import {
  SeroLocaleProvider,
  LangSwitcher,
  IndicTextReveal,
  SinglishInput,
  NICInput,
  SLPhoneInput,
  SLDistrictSelect,
  LKRDisplay,
} from "@sero-ui/react";

export function SriLankanCheckoutBlock() {
  return (
    <SeroLocaleProvider defaultLocale="${locale}">
      <form className="space-y-5">
        <div className="flex items-center justify-between">
          <IndicTextReveal text="${COPY[locale].title}" locale="${locale}" />
          <LangSwitcher variant="segmented" />
        </div>
        <SinglishInput label="${COPY[locale].nameLabel}" />
        <NICInput showBreakdown />
        <SLPhoneInput />
        <SLDistrictSelect />
        <LKRDisplay amount={${total}} animate />
      </form>
    </SeroLocaleProvider>
  );
}`}
      aiSkillMd={`# Sero UI — Sri Lankan Checkout & KYC Block

## When to use
Use this block whenever a user asks for a Sri Lankan onboarding, KYC, restaurant, or e-commerce checkout form. It composes \`SeroLocaleProvider\`, \`LangSwitcher\`, \`IndicTextReveal\`, \`SinglishInput\`, \`NICInput\`, \`SLPhoneInput\`, \`SLDistrictSelect\`, and \`LKRDisplay\` under one \`data-theme\`.`}
      cliCommand={`# Install via Sero UI Registry CLI
npx sero-ui add sl-checkout-block`}
      propsList={[]}
      renderPreview={({ locale, motion }) => {
        const c = COPY[locale];
        return (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
              setTimeout(() => setSubmitted(false), 2200);
            }}
            style={{
              borderWidth: "var(--sero-border-width)",
              borderColor: "var(--sero-border-color)",
              borderRadius: "var(--sero-radius-card)",
              backgroundColor: "var(--sero-bg-surface)",
              boxShadow: "var(--sero-shadow-card)",
            }}
            className="space-y-5 border p-5 sm:p-6"
          >
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-current/15 pb-4">
              <div>
                <h3 className="text-xl font-black sm:text-2xl">
                  <IndicTextReveal
                    key={locale}
                    text={c.title}
                    locale={locale}
                    variant="word"
                  />
                </h3>
                <p
                  lang={locale}
                  style={{ color: "var(--sero-fg-muted)" }}
                  className="mt-1 text-xs font-medium"
                >
                  {c.subtitle}
                </p>
              </div>
              <LangSwitcher variant="segmented" />
            </div>

            <SinglishInput
              label={c.nameLabel}
              defaultMode={locale === "ta" ? "ta" : "si"}
              value={nameRaw}
              onValueChange={setNameRaw}
            />

            <NICInput value={nic} onValueChange={setNic} locale={locale} />

            <div className="grid gap-4 md:grid-cols-2">
              <SLPhoneInput value={phone} onValueChange={setPhone} />
              <SLDistrictSelect
                value={district}
                onValueChange={setDistrict}
                locale={locale}
              />
            </div>

            <div
              style={{
                borderWidth: "var(--sero-border-width)",
                borderColor: "var(--sero-border-color)",
                borderRadius: "var(--sero-radius-control)",
                backgroundColor: "var(--sero-bg-canvas)",
              }}
              className="flex flex-wrap items-center justify-between gap-4 border p-4"
            >
              <div>
                <p
                  lang={locale}
                  style={{ color: "var(--sero-fg-muted)" }}
                  className="text-xs font-bold"
                >
                  {c.totalLabel} ({district === "LK-11" ? "Colombo Express" : "Islandwide"})
                </p>
                <p className="mt-0.5 text-2xl font-black">
                  <LKRDisplay amount={total} locale={locale} animate={motion} />
                </p>
              </div>

              <button
                type="submit"
                lang={locale}
                style={{
                  borderWidth: "var(--sero-border-width)",
                  borderColor: "var(--sero-border-color)",
                  borderRadius: "var(--sero-radius-control)",
                  backgroundColor: "var(--sero-accent)",
                  color: "var(--sero-accent-fg)",
                  boxShadow: "var(--sero-shadow-control)",
                }}
                className="inline-flex min-h-11 items-center gap-2 border px-5 py-2.5 text-sm font-black transition hover:brightness-95 active:translate-x-[2px] active:translate-y-[2px]"
              >
                {submitted && <CheckCircle2 className="h-4 w-4" />}
                {submitted ? c.submitted : c.submit}
              </button>
            </div>
          </form>
        );
      }}
    />
  );
}
