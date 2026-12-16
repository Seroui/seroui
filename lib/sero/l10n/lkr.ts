import type { SeroLocale } from "./grapheme";

export type LKRSymbolStyle = "auto" | "LKR" | "Rs." | "රු." | "ரூ.";

export type FormatLKROptions = {
  locale?: SeroLocale;
  symbol?: LKRSymbolStyle;
  decimals?: number;
  compact?: boolean;
};

const SYMBOL_BY_LOCALE: Record<SeroLocale, string> = {
  en: "LKR",
  si: "රු.",
  ta: "ரூ.",
};

/**
 * Formats Sri Lankan Rupee amounts with localized symbols (රු. / ரூ. / LKR / Rs.)
 * and clean thousands grouping.
 */
export function formatLKR(
  amount: number,
  options: FormatLKROptions = {},
): string {
  const {
    locale = "en",
    symbol = "auto",
    decimals = 2,
    compact = false,
  } = options;

  const prefix = symbol === "auto" ? SYMBOL_BY_LOCALE[locale] : symbol;
  const isNegative = amount < 0;
  const abs = Math.abs(amount);

  let numberPart: string;
  if (compact) {
    numberPart = new Intl.NumberFormat("en-LK", {
      notation: "compact",
      maximumFractionDigits: 1,
    }).format(abs);
  } else {
    numberPart = new Intl.NumberFormat("en-LK", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }).format(abs);
  }

  return `${isNegative ? "-" : ""}${prefix} ${numberPart}`;
}

/**
 * Parses user-typed currency strings like "රු. 12,500.50" or "12500" into a number.
 */
export function parseLKRInput(raw: string): number {
  const cleaned = raw.replace(/[^0-9.-]/g, "");
  const parsed = Number.parseFloat(cleaned);
  return Number.isFinite(parsed) ? parsed : 0;
}

const MONTHS_SHORT: Record<SeroLocale, string[]> = {
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  si: ["ජන", "පෙබ", "මාර්", "අප්‍රේ", "මැයි", "ජූනි", "ජූලි", "අගෝ", "සැප්", "ඔක්", "නොවැ", "දෙසැ"],
  ta: ["ஜன", "பிப்", "மார்", "ஏப்", "மே", "ஜூன்", "ஜூலை", "ஆக", "செப்", "அக்", "நவ", "டிச"],
};

const MONTHS_LONG: Record<SeroLocale, string[]> = {
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  si: ["ජනවාරි", "පෙබරවාරි", "මාර්තු", "අප්‍රේල්", "මැයි", "ජූනි", "ජූලි", "අගෝස්තු", "සැප්තැම්බර්", "ඔක්තෝබර්", "නොවැම්බර්", "දෙසැම්බර්"],
  ta: ["ஜனவரி", "பிப்ரவரி", "மார்ச்", "ஏப்ரல்", "மே", "ஜூன்", "ஜூலை", "ஆகஸ்ட்", "செப்டம்பர்", "அக்டோபர்", "நவம்பர்", "டிசம்பர்"],
};

const COLOMBO_OFFSET_MS = 5.5 * 60 * 60 * 1000;

/**
 * Deterministically formats a Date in Asia/Colombo (UTC+05:30) for English,
 * Sinhala, or Tamil. Uses explicit month tables so SSR and all browsers always
 * produce identical output with zero ICU hydration mismatches.
 */
export function formatColomboDate(
  date: Date,
  locale: SeroLocale = "en",
  style: "short" | "long" = "long",
): string {
  const shifted = new Date(date.getTime() + COLOMBO_OFFSET_MS);
  const year = shifted.getUTCFullYear();
  const monthIdx = shifted.getUTCMonth();
  const day = shifted.getUTCDate();
  const monthName = (style === "long" ? MONTHS_LONG : MONTHS_SHORT)[locale][monthIdx];

  if (locale === "si" || locale === "ta") {
    return `${year} ${monthName} ${day}`;
  }
  return `${monthName} ${day}, ${year}`;
}
