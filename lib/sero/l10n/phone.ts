export type SLPhoneType = "mobile" | "landline";

export type SLCarrier =
  | "Dialog"
  | "Mobitel"
  | "Hutch"
  | "Airtel"
  | "Landline";

export type SLPhoneParseResult =
  | {
      valid: false;
      raw: string;
      digits: string;
      error: string;
    }
  | {
      valid: true;
      raw: string;
      e164: string;
      local: string;
      formatted: string;
      type: SLPhoneType;
      carrier: SLCarrier;
      region?: string;
    };

const MOBILE_PREFIXES: Record<string, Exclude<SLCarrier, "Landline">> = {
  "70": "Mobitel",
  "71": "Mobitel",
  "72": "Hutch",
  "74": "Dialog",
  "75": "Airtel",
  "76": "Dialog",
  "77": "Dialog",
  "78": "Hutch",
};

const LANDLINE_AREAS: Record<string, string> = {
  "11": "Colombo",
  "21": "Jaffna",
  "23": "Mannar",
  "24": "Vavuniya",
  "25": "Anuradhapura",
  "26": "Trincomalee",
  "27": "Polonnaruwa",
  "31": "Negombo",
  "32": "Chilaw",
  "33": "Gampaha",
  "34": "Kalutara",
  "35": "Kegalle",
  "36": "Avissawella",
  "37": "Kurunegala",
  "38": "Panadura",
  "41": "Matara",
  "45": "Ratnapura",
  "47": "Hambantota",
  "51": "Hatton",
  "52": "Nuwara Eliya",
  "54": "Nawalapitiya",
  "55": "Badulla",
  "57": "Bandarawela",
  "63": "Ampara",
  "65": "Batticaloa",
  "66": "Matale",
  "67": "Kalmunai",
  "81": "Kandy",
  "91": "Galle",
};

/**
 * Formats partial or complete Sri Lankan digits into `+94 XX XXX XXXX`.
 */
export function formatSLPhoneDisplay(input: string): string {
  let digits = input.replace(/\D/g, "");
  if (digits.startsWith("94")) digits = digits.slice(2);
  if (digits.startsWith("0")) digits = digits.slice(1);
  digits = digits.slice(0, 9);

  if (digits.length === 0) return "";
  if (digits.length <= 2) return digits;
  if (digits.length <= 5) return `${digits.slice(0, 2)} ${digits.slice(2)}`;
  return `${digits.slice(0, 2)} ${digits.slice(2, 5)} ${digits.slice(5)}`;
}

/**
 * Validates and parses a Sri Lankan mobile or landline phone number.
 * Accepts `0771234567`, `771234567`, `+94 77 123 4567`, `94771234567`, etc.
 */
export function parseSLPhone(input: string): SLPhoneParseResult {
  const raw = input.trim();
  let digits = raw.replace(/\D/g, "");

  if (digits.startsWith("94")) {
    digits = digits.slice(2);
  }
  if (digits.startsWith("0")) {
    digits = digits.slice(1);
  }

  if (digits.length !== 9) {
    return {
      valid: false,
      raw,
      digits,
      error: "Enter 9 digits after +94 (e.g. +94 77 123 4567).",
    };
  }

  const prefix = digits.slice(0, 2);
  const mobileCarrier = MOBILE_PREFIXES[prefix];
  const landlineRegion = LANDLINE_AREAS[prefix];

  if (!mobileCarrier && !landlineRegion) {
    return {
      valid: false,
      raw,
      digits,
      error: `Unrecognized Sri Lankan prefix "0${prefix}".`,
    };
  }

  const formatted = `+94 ${digits.slice(0, 2)} ${digits.slice(2, 5)} ${digits.slice(5)}`;
  return {
    valid: true,
    raw,
    e164: `+94${digits}`,
    local: `0${digits}`,
    formatted,
    type: mobileCarrier ? "mobile" : "landline",
    carrier: mobileCarrier ?? "Landline",
    region: landlineRegion,
  };
}
