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

/**
 * Formats a Date in Asia/Colombo time for English, Sinhala, or Tamil.
 */
export function formatColomboDate(
  date: Date,
  locale: SeroLocale = "en",
  style: "short" | "long" = "long",
): string {
  const bcp47 =
    locale === "si" ? "si-LK" : locale === "ta" ? "ta-LK" : "en-LK";
  return new Intl.DateTimeFormat(bcp47, {
    timeZone: "Asia/Colombo",
    dateStyle: style === "long" ? "long" : "medium",
  }).format(date);
}
