"use client";

import { useState } from "react";
import { splitGraphemes, transliteratePhonetic } from "@/lib/sero/l10n";

export function HooksUtilitiesClient() {
  const [text, setText] = useState("ශ්‍රී ලංකාව");
  const [phoneticScript, setPhoneticScript] = useState<"si" | "ta">("si");
  const [phoneticInput, setPhoneticInput] = useState("ayubowan sri lanka");
  const [amount, setAmount] = useState(24500);
  const [nic, setNic] = useState("199812345678");

  const graphemes = splitGraphemes(text);
  const transliterated = transliteratePhonetic(phoneticInput, phoneticScript);
  const isValidNic = /^(\d{9}[vVxX]|\d{12})$/.test(nic.trim());
  const formattedLkr = `Rs. ${amount.toLocaleString("en-LK", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

  return (
    <div className="space-y-8">
      {/* 1. splitGraphemes */}
      <div className="border-2 border-ink bg-white p-5 shadow-[4px_4px_0_0_#0a0a0a]">
        <p className="font-mono text-xs font-black uppercase text-ink/60">
          splitGraphemes(text)
        </p>
        <p className="mt-1 text-xs font-bold text-ink/75">
          Safely splits Sinhala &amp; Tamil strings into visible grapheme
          clusters without breaking vowel signs or ZWJ conjuncts.
        </p>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="mt-3 w-full max-w-md border-2 border-ink bg-paper px-3 py-2 text-sm font-bold"
        />
        <div className="mt-3 flex flex-wrap gap-1.5">
          {graphemes.map((g, i) => (
            <span
              key={i}
              className="border-2 border-ink bg-sky-200 px-2 py-0.5 text-sm font-bold"
            >
              {g === " " ? "␣" : g}
            </span>
          ))}
        </div>
        <p className="mt-2 font-mono text-[11px] font-bold text-ink/60">
          Grapheme clusters: {graphemes.length} (vs raw .length: {text.length})
        </p>
      </div>

      {/* 1b. transliteratePhonetic (Singlish & Tamil) */}
      <div className="border-2 border-ink bg-white p-5 shadow-[4px_4px_0_0_#0a0a0a]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-xs font-black uppercase text-ink/60">
            transliteratePhonetic(input, &quot;{phoneticScript}&quot;)
          </p>
          <div className="flex border-2 border-ink bg-white">
            {(
              [
                { key: "si", label: "Singlish → සිංහල", sample: "ayubowan sri lanka" },
                { key: "ta", label: "Tanglish → தமிழ்", sample: "vanakkam sri lanka" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.key}
                type="button"
                onClick={() => {
                  setPhoneticScript(opt.key);
                  setPhoneticInput(opt.sample);
                }}
                className={`px-3 py-1 font-mono text-[11px] font-bold ${
                  phoneticScript === opt.key
                    ? "bg-saffron text-ink"
                    : "text-ink/70 hover:bg-paper"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
        <p className="mt-1 text-xs font-bold text-ink/75">
          Real-time phonetic transliteration for both Singlish (Sinhala) and
          Tanglish (Tamil).
        </p>
        <input
          type="text"
          value={phoneticInput}
          onChange={(e) => setPhoneticInput(e.target.value)}
          placeholder={
            phoneticScript === "si"
              ? 'Type Singlish (e.g. "ayubowan sri lanka")...'
              : 'Type Tanglish (e.g. "vanakkam sri lanka")...'
          }
          className="mt-3 w-full max-w-md border-2 border-ink bg-paper px-3 py-2 font-mono text-sm font-bold"
        />
        <div
          lang={phoneticScript}
          className="mt-3 border-2 border-ink bg-amber-100 px-4 py-3 text-lg font-bold leading-[1.7] text-ink"
        >
          {transliterated || "—"}
        </div>
      </div>

      {/* 2. formatLKR */}
      <div className="border-2 border-ink bg-white p-5 shadow-[4px_4px_0_0_#0a0a0a]">
        <p className="font-mono text-xs font-black uppercase text-ink/60">
          formatLKR(amount)
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-4">
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value) || 0)}
            className="w-40 border-2 border-ink bg-paper px-3 py-2 font-mono text-sm font-bold"
          />
          <span className="border-2 border-ink bg-emerald-200 px-4 py-2 font-mono text-sm font-black">
            {formattedLkr}
          </span>
        </div>
      </div>

      {/* 3. validateNIC */}
      <div className="border-2 border-ink bg-white p-5 shadow-[4px_4px_0_0_#0a0a0a]">
        <p className="font-mono text-xs font-black uppercase text-ink/60">
          validateNIC(value)
        </p>
        <p className="mt-1 text-xs font-bold text-ink/75">
          Validates both old 9-digit + V/X and new 12-digit Sri Lankan NIC
          formats.
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <input
            type="text"
            value={nic}
            onChange={(e) => setNic(e.target.value)}
            className="w-52 border-2 border-ink bg-paper px-3 py-2 font-mono text-sm font-bold"
          />
          <span
            className={`border-2 border-ink px-3 py-2 font-mono text-xs font-black uppercase ${
              isValidNic ? "bg-emerald-300" : "bg-rose-300"
            }`}
          >
            {isValidNic ? "Valid NIC ✓" : "Invalid NIC ✕"}
          </span>
        </div>
      </div>

      {/* 4. React Context Hooks */}
      <div className="border-2 border-ink bg-ink p-5 font-mono text-xs leading-relaxed text-paper shadow-[4px_4px_0_0_#ffb703]">
        <p className="mb-2 font-bold text-saffron">// React Hooks</p>
        <code>{`import { useSeroTheme, useSeroLocale } from "@sero-ui/react";

const theme = useSeroTheme();             // "bold" | "clean" | "bold-dark" | "clean-dark" | "drawably"
const { locale, setLocale } = useSeroLocale(); // "en" | "si" | "ta"`}</code>
      </div>
    </div>
  );
}
