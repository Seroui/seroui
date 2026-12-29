import { SL_DISTRICTS, SL_PROVINCES } from "@/lib/sero/l10n";

export type CountryFlagTheme = {
  flagId: string;
  canvasBg: string;
  strokeColor: string;
  titleColor: string;
  paletteLabel: string;
};

/** How Sri Lankan districts & provinces are filled */
export type LkFillMode = "pastel" | "national-flag" | "province-flag";

export type SLProvinceFlagEmblem =
  | "lamp"
  | "lion"
  | "wave"
  | "sun"
  | "conch"
  | "leaf"
  | "stupa"
  | "arch"
  | "gem";

export type SLProvinceFlagStyle = {
  name: string;
  field: string;
  hoist: string;
  accent: string;
  emblem: SLProvinceFlagEmblem;
  stroke: string;
  canvas: string;
};

/**
 * Stylized, province-flag-inspired palettes & emblems for Sri Lanka's 9 provinces.
 * These are design approximations, not official flag artwork. Pass real artwork via
 * `provinceFlagImages` on <ProvinceContourExplorer /> for official usage.
 */
export const SL_PROVINCE_FLAG_STYLES: Record<string, SLProvinceFlagStyle> = {
  WP: { name: "Western", field: "#8d153a", hoist: "#ffb703", accent: "#ffd166", emblem: "lamp", stroke: "#5c0d24", canvas: "#fff3f3" },
  CP: { name: "Central", field: "#d9531e", hoist: "#7a1f12", accent: "#ffd166", emblem: "lion", stroke: "#7a1f12", canvas: "#fff5ee" },
  SP: { name: "Southern", field: "#0e5e8c", hoist: "#ffb703", accent: "#ffe38a", emblem: "wave", stroke: "#0b3b58", canvas: "#eef6fb" },
  NP: { name: "Northern", field: "#b91c1c", hoist: "#facc15", accent: "#fde68a", emblem: "sun", stroke: "#7f1d1d", canvas: "#fff4f2" },
  EP: { name: "Eastern", field: "#0f766e", hoist: "#fbbf24", accent: "#fef3c7", emblem: "conch", stroke: "#134e4a", canvas: "#effaf8" },
  NW: { name: "North Western", field: "#166534", hoist: "#eab308", accent: "#fef08a", emblem: "leaf", stroke: "#14532d", canvas: "#f0f9f2" },
  NC: { name: "North Central", field: "#7c2d12", hoist: "#f59e0b", accent: "#fde68a", emblem: "stupa", stroke: "#5a1f0c", canvas: "#fdf6ef" },
  UP: { name: "Uva", field: "#1e3a8a", hoist: "#f59e0b", accent: "#fde68a", emblem: "arch", stroke: "#172554", canvas: "#eff3fc" },
  SG: { name: "Sabaragamuwa", field: "#4c1d95", hoist: "#facc15", accent: "#c4b5fd", emblem: "gem", stroke: "#2e1065", canvas: "#f5f1fd" },
};

export type GeoContourEntry = {
  id: string;
  label: string;
  kind: "sl-district" | "sl-province" | "country";
  /** Sri Lankan province code (WP, CP, SP…) for districts & provinces */
  provinceCode?: string;
  lat: number;
  lon: number;
  /** SVG paths inside a 260x260 viewBox */
  paths: readonly string[];
  aliases: readonly string[];
  /** 3-band pastel palette [top, middle, bottom] for Sri Lanka provinces & districts */
  bands?: readonly [string, string, string];
  /** Full national/regional flag theme used when kind === "country" */
  flagTheme?: CountryFlagTheme;
};

/**
 * Detailed cartographic outlines normalized to viewBox="0 0 260 260"
 * for Sri Lanka's 25 districts & 9 provinces.
 */
const SL_DISTRICT_PATHS: Record<string, string> = {
  // Kandy District — faithful multi-vertex contour
  Kandy:
    "M 158 34 L 166 34 L 178 52 L 185 74 L 191 102 L 196 122 L 208 138 L 199 150 L 199 166 L 186 184 L 177 192 L 183 196 L 177 212 L 173 215 L 170 207 L 166 215 L 163 211 L 164 192 L 160 180 L 154 174 L 155 162 L 148 156 L 151 165 L 149 178 L 142 195 L 128 190 L 120 198 L 111 195 L 103 206 L 90 207 L 80 206 L 62 226 L 59 182 L 64 181 L 74 186 L 76 198 L 81 198 L 90 185 L 88 170 L 94 161 L 97 142 L 110 137 L 125 116 L 128 92 L 133 73 L 133 54 L 147 47 Z",

  Colombo:
    "M 66 56 L 98 54 L 132 64 L 176 68 L 204 82 L 214 106 L 202 132 L 210 156 L 194 182 L 162 192 L 134 188 L 108 206 L 78 210 L 72 178 L 68 138 L 64 96 Z",

  Gampaha:
    "M 74 36 L 118 32 L 164 46 L 198 68 L 204 108 L 192 148 L 198 184 L 166 212 L 124 216 L 82 212 L 72 174 L 66 132 L 72 96 L 68 62 Z",

  Kalutara:
    "M 68 48 L 112 44 L 156 56 L 194 78 L 210 116 L 202 158 L 184 196 L 146 218 L 104 216 L 82 204 L 74 164 L 68 118 L 66 78 Z",

  Matale:
    "M 118 26 L 156 28 L 178 52 L 186 92 L 192 134 L 182 176 L 164 212 L 136 226 L 102 214 L 84 186 L 92 146 L 86 106 L 98 68 L 106 42 Z",

  "Nuwara Eliya":
    "M 96 44 L 138 38 L 176 58 L 204 92 L 208 134 L 192 172 L 174 206 L 136 222 L 98 210 L 66 184 L 54 146 L 68 114 L 64 82 L 82 62 Z",

  Galle:
    "M 84 46 L 128 38 L 174 52 L 206 84 L 214 126 L 196 168 L 212 198 L 184 218 L 138 212 L 96 196 L 62 168 L 52 128 L 66 86 Z",

  Matara:
    "M 96 34 L 144 36 L 182 64 L 202 108 L 198 156 L 184 198 L 144 222 L 104 218 L 72 198 L 64 156 L 72 112 L 78 68 Z",

  Hambantota:
    "M 34 142 L 66 104 L 112 86 L 162 72 L 208 56 L 230 78 L 218 118 L 186 154 L 142 178 L 94 194 L 52 196 L 28 172 Z",

  Jaffna:
    "M 46 68 L 88 52 L 142 46 L 198 58 L 222 86 L 204 114 L 162 108 L 184 144 L 212 186 L 188 206 L 146 168 L 114 136 L 82 146 L 56 126 L 38 96 Z",

  Kilinochchi:
    "M 46 96 L 94 68 L 154 62 L 208 78 L 222 118 L 194 156 L 156 182 L 106 188 L 64 168 L 38 134 Z",

  Mannar:
    "M 32 104 L 74 92 L 118 66 L 168 58 L 208 82 L 216 128 L 194 174 L 148 198 L 104 186 L 78 152 L 42 132 Z",

  Vavuniya:
    "M 96 34 L 146 38 L 186 68 L 198 116 L 188 166 L 158 212 L 112 218 L 76 188 L 66 138 L 74 84 Z",

  Mullaitivu:
    "M 76 42 L 128 34 L 174 58 L 206 104 L 214 156 L 184 196 L 134 212 L 86 196 L 58 154 L 56 96 Z",

  Trincomalee:
    "M 96 26 L 138 34 L 168 74 L 154 104 L 184 128 L 204 176 L 184 222 L 136 226 L 104 192 L 86 144 L 72 92 L 78 52 Z",

  Batticaloa:
    "M 94 24 L 132 32 L 158 76 L 178 128 L 192 182 L 174 232 L 136 228 L 114 184 L 96 134 L 82 78 Z",

  Ampara:
    "M 84 36 L 136 28 L 178 54 L 196 106 L 208 164 L 188 224 L 146 232 L 122 194 L 128 148 L 96 122 L 64 96 L 66 62 Z",

  Kurunegala:
    "M 94 28 L 144 32 L 184 62 L 202 108 L 196 162 L 172 206 L 128 228 L 84 214 L 62 174 L 58 122 L 72 72 Z",

  Puttalam:
    "M 92 22 L 126 28 L 146 68 L 168 118 L 174 174 L 158 228 L 112 232 L 92 192 L 88 138 L 72 104 L 78 56 Z",

  Anuradhapura:
    "M 88 28 L 142 24 L 188 48 L 212 94 L 204 148 L 182 196 L 138 226 L 92 218 L 58 182 L 48 132 L 62 78 Z",

  Polonnaruwa:
    "M 88 34 L 142 28 L 186 58 L 204 112 L 196 168 L 166 216 L 114 224 L 76 194 L 64 142 L 68 84 Z",

  Badulla:
    "M 116 24 L 158 32 L 186 68 L 196 118 L 184 168 L 166 216 L 122 232 L 82 212 L 68 168 L 84 126 L 78 82 L 94 46 Z",

  Monaragala:
    "M 86 32 L 142 28 L 188 58 L 212 108 L 208 166 L 182 216 L 132 228 L 84 208 L 58 164 L 56 112 L 68 66 Z",

  Ratnapura:
    "M 62 56 L 108 42 L 158 52 L 202 82 L 218 126 L 204 174 L 166 208 L 116 216 L 72 196 L 46 154 L 44 102 Z",

  Kegalle:
    "M 86 34 L 138 32 L 182 58 L 198 106 L 192 158 L 168 206 L 122 224 L 78 206 L 58 162 L 62 108 L 72 64 Z",
};

const SL_PROVINCE_CONTOURS: Record<
  string,
  { path: string; lat: number; lon: number }
> = {
  WP: {
    lat: 6.93,
    lon: 79.85,
    path: "M 88 26 L 144 32 L 168 78 L 176 138 L 186 204 L 138 232 L 98 226 L 82 164 L 76 92 Z",
  },
  CP: {
    lat: 7.29,
    lon: 80.63,
    path: "M 116 22 L 162 26 L 186 68 L 198 118 L 188 174 L 164 224 L 118 228 L 74 204 L 84 152 L 78 98 L 96 54 Z",
  },
  SP: {
    lat: 6.05,
    lon: 80.22,
    path: "M 28 134 L 68 94 L 118 86 L 168 98 L 226 118 L 234 146 L 186 188 L 122 204 L 64 196 L 34 166 Z",
  },
  NP: {
    lat: 9.66,
    lon: 80.02,
    path: "M 86 24 L 142 32 L 168 78 L 144 92 L 194 158 L 164 214 L 106 218 L 62 198 L 68 128 L 98 86 L 74 52 Z",
  },
  EP: {
    lat: 8.58,
    lon: 81.21,
    path: "M 86 18 L 126 22 L 162 84 L 192 158 L 204 216 L 172 242 L 138 218 L 136 154 L 104 108 L 82 68 Z",
  },
  NW: {
    lat: 7.48,
    lon: 80.36,
    path: "M 84 26 L 128 44 L 164 104 L 176 178 L 138 224 L 78 220 L 64 144 L 76 76 Z",
  },
  NC: {
    lat: 8.31,
    lon: 80.4,
    path: "M 82 48 L 136 42 L 172 18 L 206 68 L 214 156 L 174 204 L 114 212 L 88 148 Z",
  },
  UP: {
    lat: 6.99,
    lon: 81.05,
    path: "M 108 24 L 154 76 L 162 162 L 202 188 L 168 232 L 104 214 L 86 184 L 92 132 L 122 92 Z",
  },
  SG: {
    lat: 6.68,
    lon: 80.4,
    path: "M 68 58 L 122 28 L 112 96 L 126 158 L 172 178 L 168 232 L 96 206 L 78 134 Z",
  },
};

const COUNTRY_CONTOURS: readonly GeoContourEntry[] = [
  {
    id: "country-sri-lanka",
    label: "Sri Lanka",
    kind: "country",
    lat: 7.87,
    lon: 80.77,
    aliases: ["sri lanka", "lanka", "ceylon", "ශ්‍රී ලංකාව", "இலங்கை"],
    paths: [
      "M 114 22 L 136 28 L 148 54 L 138 64 L 162 96 L 188 138 L 204 188 L 194 222 L 162 240 L 120 242 L 90 222 L 78 184 L 70 138 L 78 96 L 96 62 L 92 38 Z",
    ],
    flagTheme: {
      flagId: "sri-lanka",
      canvasBg: "#fff7e6",
      strokeColor: "#5c0d24",
      titleColor: "#5c0d24",
      paletteLabel: "Lion Flag Maroon, Saffron Gold, Teal & Orange",
    },
  },
  {
    id: "country-usa",
    label: "United States",
    kind: "country",
    lat: 38.9,
    lon: -96.0,
    aliases: ["usa", "united states", "america", "us", "u.s.a"],
    paths: [
      "M 26 72 L 76 74 L 134 74 L 166 84 L 188 78 L 214 60 L 228 68 L 218 92 L 204 114 L 196 142 L 204 174 L 192 182 L 180 158 L 154 158 L 136 172 L 126 194 L 110 186 L 96 162 L 66 158 L 42 146 L 22 118 L 18 92 Z",
    ],
    flagTheme: {
      flagId: "usa",
      canvasBg: "#eef3fb",
      strokeColor: "#1e3a5f",
      titleColor: "#1e3a5f",
      paletteLabel: "Stars & Stripes Navy (#3c3b6e), Crimson (#b22234) & White",
    },
  },
  {
    id: "country-europe",
    label: "Europe",
    kind: "country",
    lat: 49.5,
    lon: 11.5,
    aliases: ["europe", "eu", "european union"],
    paths: [
      "M 112 26 L 146 22 L 168 44 L 158 76 L 194 74 L 224 96 L 218 142 L 188 168 L 172 204 L 156 208 L 146 180 L 132 198 L 122 194 L 124 168 L 96 174 L 72 206 L 40 202 L 42 170 L 66 156 L 62 130 L 88 112 L 106 88 L 98 56 Z",
      "M 46 98 L 62 92 L 68 118 L 50 124 Z",
    ],
    flagTheme: {
      flagId: "europe",
      canvasBg: "#edf2ff",
      strokeColor: "#002673",
      titleColor: "#002673",
      paletteLabel: "European Royal Blue (#003399) & 12 Golden Stars (#ffcc00)",
    },
  },
  {
    id: "country-japan",
    label: "Japan",
    kind: "country",
    lat: 36.2,
    lon: 138.2,
    aliases: ["japan", "jp", "tokyo", "nihon"],
    paths: [
      "M 164 26 L 198 34 L 212 54 L 188 68 L 164 66 L 156 48 Z",
      "M 158 76 L 174 84 L 172 116 L 162 148 L 138 168 L 104 176 L 78 174 L 74 160 L 104 150 L 132 132 L 146 104 Z",
      "M 96 182 L 120 178 L 122 192 L 98 196 Z",
      "M 62 182 L 84 182 L 86 218 L 66 226 L 54 204 Z",
    ],
    flagTheme: {
      flagId: "japan",
      canvasBg: "#fff3f5",
      strokeColor: "#7f1d1d",
      titleColor: "#881337",
      paletteLabel: "Hinomaru Pure White & Crimson Sun (#bc002d)",
    },
  },
  {
    id: "country-uk",
    label: "United Kingdom",
    kind: "country",
    lat: 54.0,
    lon: -2.5,
    aliases: ["uk", "united kingdom", "britain", "england", "london", "scotland"],
    paths: [
      "M 112 24 L 146 30 L 152 56 L 138 78 L 154 106 L 168 144 L 184 168 L 176 196 L 142 208 L 96 220 L 86 206 L 112 186 L 98 164 L 114 142 L 106 112 L 96 82 L 102 52 Z",
      "M 64 114 L 88 110 L 92 136 L 68 140 Z",
    ],
    flagTheme: {
      flagId: "uk",
      canvasBg: "#eef2f9",
      strokeColor: "#012169",
      titleColor: "#012169",
      paletteLabel: "Union Jack Royal Navy (#012169), Crimson (#c8102e) & White",
    },
  },
  {
    id: "country-india",
    label: "India",
    kind: "country",
    lat: 21.0,
    lon: 78.9,
    aliases: ["india", "in", "bharat", "delhi", "mumbai"],
    paths: [
      "M 102 22 L 132 28 L 142 52 L 168 72 L 214 78 L 222 102 L 192 112 L 168 134 L 148 168 L 128 228 L 114 232 L 96 178 L 76 134 L 46 116 L 48 92 L 76 84 L 86 52 Z",
    ],
    flagTheme: {
      flagId: "india",
      canvasBg: "#fff8ed",
      strokeColor: "#172554",
      titleColor: "#172554",
      paletteLabel: "Tiranga Saffron (#ff9933), White, India Green (#138808) & Navy Chakra",
    },
  },
  {
    id: "country-australia",
    label: "Australia",
    kind: "country",
    lat: -25.3,
    lon: 133.8,
    aliases: ["australia", "au", "sydney", "melbourne"],
    paths: [
      "M 96 52 L 134 46 L 154 68 L 172 42 L 192 66 L 222 108 L 224 148 L 196 186 L 166 192 L 142 172 L 106 168 L 62 182 L 34 166 L 28 118 L 56 84 Z",
      "M 176 206 L 194 206 L 188 226 L 174 222 Z",
    ],
    flagTheme: {
      flagId: "australia",
      canvasBg: "#eef5ff",
      strokeColor: "#0f2557",
      titleColor: "#0f2557",
      paletteLabel: "Southern Cross Navy (#00008b), Union Canton & White Stars",
    },
  },
  {
    id: "country-canada",
    label: "Canada",
    kind: "country",
    lat: 56.1,
    lon: -106.3,
    aliases: ["canada", "ca", "toronto", "vancouver"],
    paths: [
      "M 34 66 L 78 44 L 136 42 L 188 58 L 226 98 L 216 138 L 186 164 L 158 152 L 124 156 L 38 154 L 22 112 Z",
    ],
    flagTheme: {
      flagId: "canada",
      canvasBg: "#fff2f2",
      strokeColor: "#7f1d1d",
      titleColor: "#991b1b",
      paletteLabel: "Maple Leaf Crimson (#d80621) & Crisp White",
    },
  },
  {
    id: "country-brazil",
    label: "Brazil",
    kind: "country",
    lat: -14.2,
    lon: -51.9,
    aliases: ["brazil", "br", "brasil", "rio", "sao paulo"],
    paths: [
      "M 76 48 L 136 38 L 184 62 L 222 92 L 208 136 L 178 176 L 144 224 L 122 216 L 124 176 L 84 148 L 42 118 L 44 82 Z",
    ],
    flagTheme: {
      flagId: "brazil",
      canvasBg: "#eefaf2",
      strokeColor: "#064e3b",
      titleColor: "#064e3b",
      paletteLabel: "Auriverde Green (#009c3b), Gold Diamond (#ffdf00) & Celestial Blue",
    },
  },
  {
    id: "country-china",
    label: "China",
    kind: "country",
    lat: 35.8,
    lon: 104.2,
    aliases: ["china", "cn", "beijing", "shanghai"],
    paths: [
      "M 166 36 L 212 46 L 224 78 L 196 98 L 206 132 L 188 168 L 148 192 L 108 186 L 68 158 L 32 132 L 38 92 L 84 78 L 128 74 Z",
    ],
    flagTheme: {
      flagId: "china",
      canvasBg: "#fff3ef",
      strokeColor: "#7f1d1d",
      titleColor: "#991b1b",
      paletteLabel: "Five-Star Vermilion (#ee1c25) & Imperial Gold (#ffde00)",
    },
  },
  {
    id: "country-france",
    label: "France",
    kind: "country",
    lat: 46.2,
    lon: 2.2,
    aliases: ["france", "fr", "paris"],
    paths: [
      "M 118 36 L 158 48 L 198 78 L 188 128 L 202 174 L 164 206 L 104 208 L 68 184 L 74 126 L 46 92 L 88 72 Z",
    ],
    flagTheme: {
      flagId: "france",
      canvasBg: "#f0f5fc",
      strokeColor: "#1e3a8a",
      titleColor: "#1e3a8a",
      paletteLabel: "Tricolore Cobalt (#0055a4), White & Red (#ef4135)",
    },
  },
  {
    id: "country-germany",
    label: "Germany",
    kind: "country",
    lat: 51.2,
    lon: 10.4,
    aliases: ["germany", "de", "berlin", "munich"],
    paths: [
      "M 106 28 L 152 34 L 184 66 L 192 116 L 168 148 L 182 192 L 146 222 L 92 216 L 72 174 L 66 118 L 84 68 Z",
    ],
    flagTheme: {
      flagId: "germany",
      canvasBg: "#fcf8ec",
      strokeColor: "#18181b",
      titleColor: "#18181b",
      paletteLabel: "Schwarz-Rot-Gold (#1a1a1a, #dd0000, #ffce00)",
    },
  },
  {
    id: "country-italy",
    label: "Italy",
    kind: "country",
    lat: 42.5,
    lon: 12.5,
    aliases: ["italy", "it", "rome", "milan"],
    paths: [
      "M 68 34 L 122 28 L 146 56 L 138 92 L 178 138 L 212 176 L 198 196 L 182 178 L 172 206 L 154 196 L 146 158 L 106 116 L 78 78 Z",
      "M 126 212 L 158 210 L 148 232 L 122 224 Z",
    ],
    flagTheme: {
      flagId: "italy",
      canvasBg: "#f1f9f4",
      strokeColor: "#14532d",
      titleColor: "#14532d",
      paletteLabel: "Il Tricolore Green (#009246), White & Scarlet (#ce2b37)",
    },
  },
  {
    id: "country-spain",
    label: "Spain",
    kind: "country",
    lat: 40.4,
    lon: -3.7,
    aliases: ["spain", "es", "madrid", "barcelona"],
    paths: [
      "M 46 56 L 128 52 L 208 68 L 216 112 L 184 168 L 124 202 L 68 196 L 68 146 L 44 126 Z",
    ],
    flagTheme: {
      flagId: "spain",
      canvasBg: "#fff8eb",
      strokeColor: "#7f1d1d",
      titleColor: "#7f1d1d",
      paletteLabel: "Rojigualda Red (#aa151b) & Golden Yellow (#f1bf00)",
    },
  },
  {
    id: "country-south-korea",
    label: "South Korea",
    kind: "country",
    lat: 36.5,
    lon: 127.8,
    aliases: ["south korea", "korea", "kr", "seoul"],
    paths: [
      "M 96 36 L 156 44 L 182 96 L 184 158 L 152 206 L 94 214 L 74 172 L 82 118 L 72 74 Z",
    ],
    flagTheme: {
      flagId: "south-korea",
      canvasBg: "#f2f6fc",
      strokeColor: "#0f172a",
      titleColor: "#0f172a",
      paletteLabel: "Taegeukgi White, Red (#cd2e3a), Blue (#0047a0) & Trigrams",
    },
  },
  {
    id: "country-singapore",
    label: "Singapore",
    kind: "country",
    lat: 1.35,
    lon: 103.82,
    aliases: ["singapore", "sg"],
    paths: [
      "M 32 132 L 76 86 L 144 78 L 218 112 L 226 138 L 176 168 L 106 176 L 48 162 Z",
    ],
    flagTheme: {
      flagId: "singapore",
      canvasBg: "#fff4f5",
      strokeColor: "#881337",
      titleColor: "#881337",
      paletteLabel: "Crescent & Five Stars Red (#ef3340) & White",
    },
  },
  {
    id: "country-uae",
    label: "United Arab Emirates",
    kind: "country",
    lat: 24.4,
    lon: 54.4,
    aliases: ["uae", "dubai", "abu dhabi", "emirates"],
    paths: [
      "M 34 158 L 96 142 L 156 96 L 194 52 L 214 68 L 206 148 L 158 188 L 54 192 Z",
    ],
    flagTheme: {
      flagId: "uae",
      canvasBg: "#f6f8f3",
      strokeColor: "#14532d",
      titleColor: "#18181b",
      paletteLabel: "Pan-Arab Red (#ff0000), Green (#00732f), White & Black",
    },
  },
  {
    id: "country-russia",
    label: "Russia",
    kind: "country",
    lat: 61.5,
    lon: 95.0,
    aliases: ["russia", "ru", "moscow"],
    paths: [
      "M 18 106 L 58 76 L 122 66 L 188 68 L 238 88 L 228 134 L 182 152 L 112 158 L 48 148 L 22 132 Z",
    ],
    flagTheme: {
      flagId: "russia",
      canvasBg: "#eff4fc",
      strokeColor: "#1e3a8a",
      titleColor: "#1e3a8a",
      paletteLabel: "White, Royal Blue (#0039a6) & Crimson (#d52b1e)",
    },
  },
  {
    id: "country-mexico",
    label: "Mexico",
    kind: "country",
    lat: 23.6,
    lon: -102.5,
    aliases: ["mexico", "mx", "mexico city"],
    paths: [
      "M 34 52 L 96 58 L 138 92 L 166 146 L 206 158 L 224 142 L 226 168 L 188 192 L 136 184 L 94 142 L 58 108 L 32 76 Z",
    ],
    flagTheme: {
      flagId: "mexico",
      canvasBg: "#f0f9f4",
      strokeColor: "#064e3b",
      titleColor: "#064e3b",
      paletteLabel: "Emerald (#006847), White, Golden Emblem & Red (#ce1126)",
    },
  },
  {
    id: "country-argentina",
    label: "Argentina",
    kind: "country",
    lat: -38.4,
    lon: -63.6,
    aliases: ["argentina", "ar", "buenos aires"],
    paths: [
      "M 106 24 L 156 32 L 174 74 L 158 124 L 138 178 L 122 234 L 98 226 L 92 162 L 88 96 Z",
    ],
    flagTheme: {
      flagId: "argentina",
      canvasBg: "#edf7ff",
      strokeColor: "#0c4a6e",
      titleColor: "#0c4a6e",
      paletteLabel: "Celeste Sky (#74acdf), White & Sun of May (#f6b40e)",
    },
  },
  {
    id: "country-egypt",
    label: "Egypt",
    kind: "country",
    lat: 26.8,
    lon: 30.8,
    aliases: ["egypt", "eg", "cairo"],
    paths: [
      "M 46 48 L 164 46 L 206 68 L 194 106 L 208 198 L 52 198 Z",
    ],
    flagTheme: {
      flagId: "egypt",
      canvasBg: "#fcf6ec",
      strokeColor: "#27272a",
      titleColor: "#27272a",
      paletteLabel: "Crimson (#ce1126), White, Golden Eagle & Black",
    },
  },
  {
    id: "country-south-africa",
    label: "South Africa",
    kind: "country",
    lat: -30.5,
    lon: 22.9,
    aliases: ["south africa", "za", "cape town", "johannesburg"],
    paths: [
      "M 46 92 L 106 72 L 178 58 L 216 96 L 198 158 L 136 198 L 62 196 L 36 146 Z",
    ],
    flagTheme: {
      flagId: "south-africa",
      canvasBg: "#f1f8f4",
      strokeColor: "#064e3b",
      titleColor: "#064e3b",
      paletteLabel: "Rainbow Y-Pall Green (#007749), Gold, Red, Blue & Black",
    },
  },
  {
    id: "country-new-zealand",
    label: "New Zealand",
    kind: "country",
    lat: -41.0,
    lon: 174.0,
    aliases: ["new zealand", "nz", "auckland", "wellington"],
    paths: [
      "M 148 34 L 176 68 L 192 104 L 164 128 L 146 102 L 138 62 Z",
      "M 134 138 L 154 152 L 112 218 L 84 212 L 106 168 Z",
    ],
    flagTheme: {
      flagId: "new-zealand",
      canvasBg: "#eef3fb",
      strokeColor: "#0f172a",
      titleColor: "#0f172a",
      paletteLabel: "Royal Blue (#012169) & Crimson Southern Cross (#cc142b)",
    },
  },
  {
    id: "country-pakistan",
    label: "Pakistan",
    kind: "country",
    lat: 30.4,
    lon: 69.3,
    aliases: ["pakistan", "pk", "karachi", "lahore", "islamabad"],
    paths: [
      "M 138 32 L 184 38 L 196 76 L 164 122 L 144 178 L 96 208 L 54 196 L 62 154 L 98 118 L 114 68 Z",
    ],
    flagTheme: {
      flagId: "pakistan",
      canvasBg: "#eff9f3",
      strokeColor: "#064e3b",
      titleColor: "#064e3b",
      paletteLabel: "Crescent & Star Deep Green (#01411c) & White",
    },
  },
  {
    id: "country-thailand",
    label: "Thailand",
    kind: "country",
    lat: 15.8,
    lon: 100.9,
    aliases: ["thailand", "th", "bangkok"],
    paths: [
      "M 86 28 L 144 32 L 178 72 L 172 118 L 132 132 L 122 184 L 138 228 L 112 232 L 96 178 L 82 118 L 68 68 Z",
    ],
    flagTheme: {
      flagId: "thailand",
      canvasBg: "#f0f4fb",
      strokeColor: "#1e293b",
      titleColor: "#1e293b",
      paletteLabel: "Trairanga Red (#a51931), White & Navy (#2d2a4a)",
    },
  },
  {
    id: "country-turkey",
    label: "Turkey",
    kind: "country",
    lat: 39.0,
    lon: 35.2,
    aliases: ["turkey", "turkiye", "tr", "istanbul", "ankara"],
    paths: [
      "M 26 92 L 88 78 L 166 76 L 228 88 L 224 148 L 154 162 L 74 158 L 28 136 Z",
    ],
    flagTheme: {
      flagId: "turkey",
      canvasBg: "#fff2f2",
      strokeColor: "#7f1d1d",
      titleColor: "#991b1b",
      paletteLabel: "Ay-Yıldız Crimson (#e30a17) & White Crescent-Star",
    },
  },
];

/* Build unified searchable index of SL Districts, SL Provinces, and Global Countries */
export const ALL_GEO_CONTOURS: readonly GeoContourEntry[] = (() => {
  const entries: GeoContourEntry[] = [];

  for (const d of SL_DISTRICTS) {
    const path = SL_DISTRICT_PATHS[d.en] ?? SL_DISTRICT_PATHS.Kandy;
    entries.push({
      id: `district-${d.code}`,
      label: d.en,
      kind: "sl-district",
      provinceCode: d.provinceCode,
      lat: 7.87,
      lon: 80.77,
      paths: [path],
      aliases: [d.en.toLowerCase(), d.si, d.ta],
    });
  }

  for (const p of SL_PROVINCES) {
    const shape = SL_PROVINCE_CONTOURS[p.code];
    if (!shape) continue;
    entries.push({
      id: `province-${p.code}`,
      label: `${p.en} Province`,
      kind: "sl-province",
      provinceCode: p.code,
      lat: shape.lat,
      lon: shape.lon,
      paths: [shape.path],
      aliases: [
        p.en.toLowerCase(),
        `${p.en.toLowerCase()} province`,
        p.code.toLowerCase(),
        p.si,
        p.ta,
      ],
    });
  }

  entries.push(...COUNTRY_CONTOURS);
  return entries;
})();

const CITY_TO_DISTRICT_ALIAS: Record<string, string> = {
  ella: "badulla",
  sigiriya: "matale",
  dambulla: "matale",
  negombo: "gampaha",
  mirissa: "matara",
  weligama: "matara",
  unawatuna: "galle",
  bentota: "galle",
  peradeniya: "kandy",
  nawalapitiya: "kandy",
  katunayake: "gampaha",
  moratuwa: "colombo",
  dehiwala: "colombo",
  kotte: "colombo",
};

export function findGeoContour(rawQuery: string): GeoContourEntry | null {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return null;

  const mapped = CITY_TO_DISTRICT_ALIAS[q] ?? q;

  // 1. Exact match on label or alias
  const exact = ALL_GEO_CONTOURS.find(
    (e) =>
      e.label.toLowerCase() === mapped ||
      e.aliases.some((a) => a.toLowerCase() === mapped || a === rawQuery.trim()),
  );
  if (exact) return exact;

  // 2. Prefix / substring match
  if (mapped.length >= 2) {
    const prefix = ALL_GEO_CONTOURS.find(
      (e) =>
        e.label.toLowerCase().startsWith(mapped) ||
        e.aliases.some((a) => a.toLowerCase().startsWith(mapped)),
    );
    if (prefix) return prefix;

    const partial = ALL_GEO_CONTOURS.find(
      (e) =>
        e.label.toLowerCase().includes(mapped) ||
        e.aliases.some((a) => a.toLowerCase().includes(mapped)),
    );
    if (partial) return partial;
  }

  return null;
}
