export type NICFormat = "old" | "new";
export type NICGender = "male" | "female";
export type NICVoterStatus = "voter" | "non-voter" | "not-applicable";

export type NICParseResult =
  | {
      valid: false;
      normalized: string;
      error: string;
    }
  | {
      valid: true;
      normalized: string;
      format: NICFormat;
      birthYear: number;
      dayOfYear: number;
      birthDate: Date;
      birthDateISO: string;
      age: number | null;
      gender: NICGender;
      voterStatus: NICVoterStatus;
      newFormat: string;
    };

const OLD_NIC_REGEX = /^(\d{2})(\d{3})(\d{4})([VX])$/;
const NEW_NIC_REGEX = /^(\d{4})(\d{3})(\d{5})$/;

/**
 * Sri Lankan NIC day-of-year always uses a 366-day calendar (Feb has 29 days
 * even on non-leap years in the Department of Registration of Persons table).
 */
const MONTH_DAYS_SL = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

function dayOfYearToMonthDay(dayOfYear: number): { month: number; day: number } | null {
  if (dayOfYear < 1 || dayOfYear > 366) return null;
  let remaining = dayOfYear;
  for (let m = 0; m < MONTH_DAYS_SL.length; m += 1) {
    if (remaining <= MONTH_DAYS_SL[m]) {
      return { month: m + 1, day: remaining };
    }
    remaining -= MONTH_DAYS_SL[m];
  }
  return null;
}

export function normalizeNIC(input: string): string {
  return input.replace(/[\s-]/g, "").toUpperCase();
}

/**
 * Converts a legacy 9-digit + V/X Sri Lankan NIC to the modern 12-digit format.
 * Example: 951234567V -> 199512304567
 */
export function oldToNewNIC(oldNic: string): string | null {
  const normalized = normalizeNIC(oldNic);
  const match = OLD_NIC_REGEX.exec(normalized);
  if (!match) return null;
  const [, yy, ddd, serial] = match;
  return `19${yy}${ddd}0${serial}`;
}

/**
 * Validates and extracts structured metadata from both legacy (9 digits + V/X)
 * and modern (12 digits) Sri Lankan National Identity Card numbers.
 */
export function parseSriLankanNIC(
  input: string,
  referenceDate?: Date,
): NICParseResult {
  const normalized = normalizeNIC(input);
  if (!normalized) {
    return { valid: false, normalized, error: "Enter a 9-digit (V/X) or 12-digit NIC." };
  }

  let format: NICFormat;
  let birthYear: number;
  let rawDay: number;
  let voterStatus: NICVoterStatus;
  let newFormat: string;

  const oldMatch = OLD_NIC_REGEX.exec(normalized);
  const newMatch = NEW_NIC_REGEX.exec(normalized);

  if (oldMatch) {
    format = "old";
    birthYear = 1900 + Number(oldMatch[1]);
    rawDay = Number(oldMatch[2]);
    voterStatus = oldMatch[4] === "V" ? "voter" : "non-voter";
    newFormat = `19${oldMatch[1]}${oldMatch[2]}0${oldMatch[3]}`;
  } else if (newMatch) {
    format = "new";
    birthYear = Number(newMatch[1]);
    rawDay = Number(newMatch[2]);
    voterStatus = "not-applicable";
    newFormat = normalized;
    const maxYear = referenceDate ? referenceDate.getUTCFullYear() : 2100;
    if (birthYear < 1900 || birthYear > maxYear) {
      return {
        valid: false,
        normalized,
        error: `Birth year ${birthYear} is outside the valid range.`,
      };
    }
  } else {
    return {
      valid: false,
      normalized,
      error: "Use 9 digits + V/X (e.g. 951234567V) or 12 digits (e.g. 199512304567).",
    };
  }

  const isFemale = rawDay > 500;
  const dayOfYear = isFemale ? rawDay - 500 : rawDay;
  const md = dayOfYearToMonthDay(dayOfYear);

  if (!md) {
    return {
      valid: false,
      normalized,
      error: "Invalid day-of-year digits (must be 001–366 for male or 501–866 for female).",
    };
  }

  const birthDate = new Date(Date.UTC(birthYear, md.month - 1, md.day));
  const birthDateISO = `${birthYear}-${String(md.month).padStart(2, "0")}-${String(md.day).padStart(2, "0")}`;

  let age: number | null = null;
  if (referenceDate) {
    age = referenceDate.getUTCFullYear() - birthYear;
    const monthDiff = referenceDate.getUTCMonth() + 1 - md.month;
    if (
      monthDiff < 0 ||
      (monthDiff === 0 && referenceDate.getUTCDate() < md.day)
    ) {
      age -= 1;
    }
    age = Math.max(0, age);
  }

  return {
    valid: true,
    normalized,
    format,
    birthYear,
    dayOfYear,
    birthDate,
    birthDateISO,
    age,
    gender: isFemale ? "female" : "male",
    voterStatus,
    newFormat,
  };
}
