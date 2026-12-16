import type { SeroLocale } from "./grapheme";

export type SLProvince = {
  code: string;
  en: string;
  si: string;
  ta: string;
};

export type SLDistrict = {
  code: string;
  provinceCode: string;
  en: string;
  si: string;
  ta: string;
  postalPrefix: string;
};

export const SL_PROVINCES: SLProvince[] = [
  { code: "WP", en: "Western", si: "බස්නාහිර", ta: "மேல்" },
  { code: "CP", en: "Central", si: "මධ්‍යම", ta: "மத்திய" },
  { code: "SP", en: "Southern", si: "දකුණු", ta: "தென்" },
  { code: "NP", en: "Northern", si: "උතුරු", ta: "வடக்கு" },
  { code: "EP", en: "Eastern", si: "නැගෙනහිර", ta: "கிழக்கு" },
  { code: "NW", en: "North Western", si: "වයඹ", ta: "வடமேல்" },
  { code: "NC", en: "North Central", si: "උතුරු මැද", ta: "வடமத்திய" },
  { code: "UP", en: "Uva", si: "ඌව", ta: "ஊவா" },
  { code: "SG", en: "Sabaragamuwa", si: "සබරගමුව", ta: "சபரகமுவ" },
];

export const SL_DISTRICTS: SLDistrict[] = [
  { code: "LK-11", provinceCode: "WP", en: "Colombo", si: "කොළඹ", ta: "கொழும்பு", postalPrefix: "00" },
  { code: "LK-12", provinceCode: "WP", en: "Gampaha", si: "ගම්පහ", ta: "கம்பஹா", postalPrefix: "11" },
  { code: "LK-13", provinceCode: "WP", en: "Kalutara", si: "කළුතර", ta: "களுத்துறை", postalPrefix: "12" },
  { code: "LK-21", provinceCode: "CP", en: "Kandy", si: "මහනුවර", ta: "கண்டி", postalPrefix: "20" },
  { code: "LK-22", provinceCode: "CP", en: "Matale", si: "මාතලේ", ta: "மாத்தளை", postalPrefix: "21" },
  { code: "LK-23", provinceCode: "CP", en: "Nuwara Eliya", si: "නුවරඑළිය", ta: "நுவரெலியா", postalPrefix: "22" },
  { code: "LK-31", provinceCode: "SP", en: "Galle", si: "ගාල්ල", ta: "காலி", postalPrefix: "80" },
  { code: "LK-32", provinceCode: "SP", en: "Matara", si: "මාතර", ta: "மாத்தறை", postalPrefix: "81" },
  { code: "LK-33", provinceCode: "SP", en: "Hambantota", si: "හම්බන්තොට", ta: "அம்பாந்தோட்டை", postalPrefix: "82" },
  { code: "LK-41", provinceCode: "NP", en: "Jaffna", si: "යාපනය", ta: "யாழ்ப்பாணம்", postalPrefix: "40" },
  { code: "LK-42", provinceCode: "NP", en: "Kilinochchi", si: "කිලිනොච්චිය", ta: "கிளிநொச்சி", postalPrefix: "44" },
  { code: "LK-43", provinceCode: "NP", en: "Mannar", si: "මන්නාරම", ta: "மன்னார்", postalPrefix: "41" },
  { code: "LK-44", provinceCode: "NP", en: "Vavuniya", si: "වවුනියාව", ta: "வவுனியா", postalPrefix: "43" },
  { code: "LK-45", provinceCode: "NP", en: "Mullaitivu", si: "මුලතිව්", ta: "முல்லைத்தீவு", postalPrefix: "42" },
  { code: "LK-51", provinceCode: "EP", en: "Batticaloa", si: "මඩකලපුව", ta: "மட்டக்களப்பு", postalPrefix: "30" },
  { code: "LK-52", provinceCode: "EP", en: "Ampara", si: "අම්පාර", ta: "அம்பாறை", postalPrefix: "32" },
  { code: "LK-53", provinceCode: "EP", en: "Trincomalee", si: "ත්‍රිකුණාමලය", ta: "திருகோணமலை", postalPrefix: "31" },
  { code: "LK-61", provinceCode: "NW", en: "Kurunegala", si: "කුරුණෑගල", ta: "குருநாகல்", postalPrefix: "60" },
  { code: "LK-62", provinceCode: "NW", en: "Puttalam", si: "පුත්තලම", ta: "புத்தளம்", postalPrefix: "61" },
  { code: "LK-71", provinceCode: "NC", en: "Anuradhapura", si: "අනුරාධපුරය", ta: "அனுராதபுரம்", postalPrefix: "50" },
  { code: "LK-72", provinceCode: "NC", en: "Polonnaruwa", si: "පොළොන්නරුව", ta: "பொலன்னறுவை", postalPrefix: "51" },
  { code: "LK-81", provinceCode: "UP", en: "Badulla", si: "බදුල්ල", ta: "பதுளை", postalPrefix: "90" },
  { code: "LK-82", provinceCode: "UP", en: "Monaragala", si: "මොණරාගල", ta: "மொனராகலை", postalPrefix: "91" },
  { code: "LK-91", provinceCode: "SG", en: "Ratnapura", si: "රත්නපුරය", ta: "இரத்தினபுரி", postalPrefix: "70" },
  { code: "LK-92", provinceCode: "SG", en: "Kegalle", si: "කෑගල්ල", ta: "கேகாலை", postalPrefix: "71" },
];

export function getDistrictName(
  district: SLDistrict,
  locale: SeroLocale = "en",
): string {
  return district[locale];
}

export function getProvinceName(
  province: SLProvince,
  locale: SeroLocale = "en",
): string {
  return province[locale];
}
