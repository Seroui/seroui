export type TransliterationMode = "si" | "ta" | "en";

/* High-frequency Sri Lankan names, places, greetings, and UI words */
const SINGLISH_WORDS: Record<string, string> = {
  // Greetings & everyday words
  ayubowan: "ආයුබෝවන්",
  aayubowan: "ආයුබෝවන්",
  subha: "සුභ",
  udasanak: "උදෑසනක්",
  udasenak: "උදෑසනක්",
  udasana: "උදෑසන",
  sandhyawak: "සන්ධ්‍යාවක්",
  rathriyak: "රාත්‍රියක්",
  sthuthi: "ස්තුතියි",
  sthuthiyi: "ස්තුතියි",
  istuthi: "ස්තුතියි",
  kohomada: "කොහොමද",
  hondai: "හොඳයි",
  hondin: "හොඳින්",
  mama: "මම",
  oya: "ඔයා",
  oyaa: "ඔයා",
  obe: "ඔබේ",
  oba: "ඔබ",
  api: "අපි",
  anawuma: "ඇණවුම",
  ada: "අද",
  heta: "හෙට",
  iye: "ඊයේ",
  nomile: "නොමිලේ",
  sinhala: "සිංහල",
  demala: "දෙමළ",
  ingrisi: "ඉංග්‍රීසි",
  krama: "ක්‍රම",
  rupial: "රුපියල්",
  rupiyal: "රුපියල්",
  gedara: "ගෙදර",
  wada: "වැඩ",
  hari: "හරි",
  lassana: "ලස්සන",
  aluth: "අලුත්",
  parana: "පරණ",
  loku: "ලොකු",
  podi: "පොඩි",
  wathura: "වතුර",
  kema: "කෑම",
  bath: "බත්",
  the: "තේ",
  kiri: "කිරි",
  salli: "සල්ලි",
  mila: "මිල",
  ganna: "ගන්න",
  denna: "දෙන්න",
  yanna: "යන්න",
  enna: "එන්න",
  balanna: "බලන්න",
  surakinna: "සුරකින්න",

  // Sri Lanka & 25 Districts / Cities
  sri: "ශ්‍රී",
  lanka: "ලංකා",
  lankawa: "ලංකාව",
  colombo: "කොළඹ",
  kolamba: "කොළඹ",
  gampaha: "ගම්පහ",
  kalutara: "කළුතර",
  kandy: "මහනුවර",
  mahanuwara: "මහනුවර",
  nuwara: "නුවර",
  matale: "මාතලේ",
  nuwaraeliya: "නුවරඑළිය",
  eliya: "එළිය",
  galle: "ගාල්ල",
  matara: "මාතර",
  hambantota: "හම්බන්තොට",
  jaffna: "යාපනය",
  yapanaya: "යාපනය",
  negombo: "මීගමුව",
  meegamuwa: "මීගමුව",
  kurunegala: "කුරුණෑගල",
  puttalam: "පුත්තලම",
  anuradhapura: "අනුරාධපුරය",
  polonnaruwa: "පොළොන්නරුව",
  badulla: "බදුල්ල",
  monaragala: "මොණරාගල",
  ratnapura: "රත්නපුරය",
  kegalle: "කෑගල්ල",
  batticaloa: "මඩකලපුව",
  ampara: "අම්පාර",
  trincomalee: "ත්‍රිකුණාමලය",
  vavuniya: "වවුනියාව",
  mannar: "මන්නාරම",
  kilinochchi: "කිලිනොච්චිය",
  mullaitivu: "මුලතිව්",

  // Common Sri Lankan Names & Surnames
  kasun: "කසුන්",
  perera: "පෙරේරා",
  silva: "සිල්වා",
  fernando: "ප්‍රනාන්දු",
  de: "ද",
  bandara: "බණ්ඩාර",
  kumara: "කුමාර",
  kumari: "කුමාරි",
  jayasinghe: "ජයසිංහ",
  ranasinghe: "රණසිංහ",
  wijesinghe: "විජේසිංහ",
  wickramasinghe: "වික්‍රමසිංහ",
  senanayake: "සේනානායක",
  dissanayake: "දිසානායක",
  rathnayake: "රත්නායක",
  ratnayake: "රත්නායක",
  karunaratne: "කරුණාරත්න",
  gunasekara: "ගුණසේකර",
  herath: "හේරත්",
  gamage: "ගමගේ",
  pathirana: "පතිරණ",
  liyanage: "ලියනගේ",
  mendiz: "මෙන්ඩිස්",
  mendis: "මෙන්ඩිස්",
  peiris: "පීරිස්",
  fonseka: "ෆොන්සේකා",
  nimal: "නිමල්",
  kamal: "කමල්",
  saman: "සමන්",
  nuwan: "නුවන්",
  ruwan: "රුවන්",
  chamara: "චාමර",
  dilshan: "දිල්ෂාන්",
  tharindu: "තරිඳු",
  kavindu: "කවිඳු",
  pasindu: "පසිඳු",
  sanduni: "සඳුනි",
  nethmi: "නෙත්මි",
  ishara: "ඉෂාර",
  hashini: "හෂිනි",
  chathura: "චතුර",
  malith: "මලිත්",
  shehan: "ශෙහාන්",
  sahan: "සහන්",
  dinithi: "දිනිති",
  amaya: "අමායා",
};

const TANGLISH_WORDS: Record<string, string> = {
  // Greetings & everyday words
  vanakkam: "வணக்கம்",
  nandri: "நன்றி",
  nanri: "நன்றி",
  sri: "ஸ்ரீ",
  lanka: "லங்கா",
  ilankai: "இலங்கை",
  tamil: "தமிழ்",
  tamizh: "தமிழ்",
  thamizh: "தமிழ்",
  eppadi: "எப்படி",
  irukkinga: "இருக்கீங்க",
  nalla: "நல்ல",
  nallathu: "நல்லது",
  kaalai: "காலை",
  maalai: "மாலை",
  iravu: "இரவு",
  ungal: "உங்கள்",
  en: "என்",
  naan: "நான்",
  nee: "நீ",
  neenga: "நீங்கள்",
  indru: "இன்று",
  naalai: "நாளை",
  netru: "நேற்று",
  roobai: "ரூபாய்",
  rupay: "ரூபாய்",
  vilai: "விலை",
  vanga: "வாங்க",
  ponga: "போங்க",
  veedu: "வீடு",
  kadai: "கடை",
  thanni: "தண்ணி",
  saapadu: "சாப்பாடு",
  theer: "தேர்",
  anbu: "அன்பு",
  arivu: "அறிவு",
  nanban: "நண்பன்",
  thozhan: "தோழன்",
  ilavasam: "இலவசம்",

  // Sri Lankan Places
  colombo: "கொழும்பு",
  kolumbu: "கொழும்பு",
  jaffna: "யாழ்ப்பாணம்",
  yazhppanam: "யாழ்ப்பாணம்",
  kandy: "கண்டி",
  galle: "காலி",
  matara: "மாத்தறை",
  batticaloa: "மட்டக்களப்பு",
  trincomalee: "திருகோணமலை",
  mannar: "மன்னார்",
  vavuniya: "வவுனியா",
  kilinochchi: "கிளிநொச்சி",
  mullaitivu: "முல்லைத்தீவு",
  ampara: "அம்பாறை",
  negombo: "நீர்கொழும்பு",

  // Common Names
  kumar: "குமார்",
  raja: "ராஜா",
  selvam: "செல்வம்",
  suresh: "சுரேஷ்",
  ramesh: "ரமேஷ்",
  priya: "பிரியா",
  kavitha: "கவிதா",
  anitha: "அனிதா",
  nirmala: "நிர்மலா",
  arun: "அருண்",
  karthik: "கார்த்திக்",
  kasun: "கசுன்",
  perera: "பெரேரா",
  silva: "சில்வா",
};

const SINHALA_CONSONANTS: [string, string][] = [
  ["nndh", "ඳ"],
  ["nnd", "ඬ"],
  ["nng", "ඟ"],
  ["mmb", "ඹ"],
  ["shr", "ශ්‍ර"],
  ["sh", "ශ"],
  ["Sh", "ෂ"],
  ["ch", "ච"],
  ["Ch", "ඡ"],
  ["kh", "ඛ"],
  ["gh", "ඝ"],
  ["th", "ත"],
  ["Th", "ථ"],
  ["dh", "ද"],
  ["Dh", "ධ"],
  ["ph", "ඵ"],
  ["bh", "භ"],
  ["gn", "ඥ"],
  ["kn", "ඤ"],
  ["ng", "ං"],
  ["k", "ක"],
  ["g", "ග"],
  ["c", "ච"],
  ["j", "ජ"],
  ["T", "ට"],
  ["D", "ඩ"],
  ["N", "ණ"],
  ["t", "ත"],
  ["d", "ද"],
  ["n", "න"],
  ["p", "ප"],
  ["f", "ෆ"],
  ["b", "බ"],
  ["m", "ම"],
  ["y", "ය"],
  ["r", "ර"],
  ["l", "ල"],
  ["L", "ළ"],
  ["v", "ව"],
  ["w", "ව"],
  ["s", "ස"],
  ["S", "ෂ"],
  ["h", "හ"],
];

const SINHALA_VOWELS: [string, string, string][] = [
  // [roman, independent, dependent vowel sign]
  ["aee", "ඈ", "ෑ"],
  ["aa", "ආ", "ා"],
  ["ae", "ඇ", "ැ"],
  ["ii", "ඊ", "ී"],
  ["ee", "ඒ", "ේ"],
  ["ie", "ඊ", "ී"],
  ["uu", "ඌ", "ූ"],
  ["oo", "ඕ", "ෝ"],
  ["ei", "ඒ", "ේ"],
  ["ea", "ඒ", "ේ"],
  ["ai", "ඓ", "ෛ"],
  ["au", "ඖ", "ෞ"],
  ["ou", "ඖ", "ෞ"],
  ["oa", "ඕ", "ෝ"],
  ["A", "ආ", "ා"],
  ["E", "ඒ", "ේ"],
  ["I", "ඊ", "ී"],
  ["O", "ඕ", "ෝ"],
  ["U", "ඌ", "ූ"],
  ["a", "අ", ""],
  ["i", "ඉ", "ි"],
  ["u", "උ", "ු"],
  ["e", "එ", "ෙ"],
  ["o", "ඔ", "ො"],
];

const TAMIL_CONSONANTS: [string, string][] = [
  ["ksh", "க்ஷ"],
  ["ng", "ங"],
  ["nj", "ஞ"],
  ["nt", "ந்த"],
  ["nd", "ந்த"],
  ["th", "த"],
  ["dh", "த"],
  ["sh", "ஷ"],
  ["zh", "ழ"],
  ["ch", "ச"],
  ["kh", "க"],
  ["gh", "க"],
  ["ph", "ப"],
  ["bh", "ப"],
  ["k", "க"],
  ["g", "க"],
  ["c", "ச"],
  ["s", "ச"],
  ["S", "ஸ"],
  ["j", "ஜ"],
  ["t", "ட"],
  ["d", "ட"],
  ["N", "ண"],
  ["n", "ன"],
  ["p", "ப"],
  ["b", "ப"],
  ["m", "ம"],
  ["y", "ய"],
  ["r", "ர"],
  ["R", "ற"],
  ["l", "ல"],
  ["L", "ள"],
  ["v", "வ"],
  ["w", "வ"],
  ["h", "ஹ"],
];

const TAMIL_VOWELS: [string, string, string][] = [
  ["aa", "ஆ", "ா"],
  ["ii", "ஈ", "ீ"],
  ["ee", "ஈ", "ீ"],
  ["uu", "ஊ", "ூ"],
  ["oo", "ஊ", "ூ"],
  ["ai", "ஐ", "ை"],
  ["au", "ஔ", "ௌ"],
  ["ou", "ஔ", "ௌ"],
  ["A", "ஆ", "ா"],
  ["I", "ஈ", "ீ"],
  ["U", "ஊ", "ூ"],
  ["E", "ஏ", "ே"],
  ["O", "ஓ", "ோ"],
  ["a", "அ", ""],
  ["i", "இ", "ி"],
  ["u", "உ", "ு"],
  ["e", "எ", "ெ"],
  ["o", "ஒ", "ொ"],
];

function startsWithVowel(
  word: string,
  pos: number,
  vowels: [string, string, string][],
): boolean {
  return vowels.some((v) => word.startsWith(v[0], pos));
}

function transliterateSinhalaWord(word: string): string {
  let out = "";
  let i = 0;

  while (i < word.length) {
    let matchedConsonant: [string, string] | null = null;
    for (const entry of SINHALA_CONSONANTS) {
      if (word.startsWith(entry[0], i)) {
        matchedConsonant = entry;
        break;
      }
    }

    if (matchedConsonant) {
      const [rom, base] = matchedConsonant;
      i += rom.length;

      let cluster = base;

      // Rakaranshaya: consonant + r + vowel (e.g. kr -> ක්‍ර)
      if (
        base !== "ර" &&
        base !== "ං" &&
        !base.endsWith("්‍ර") &&
        word[i] === "r" &&
        startsWithVowel(word, i + 1, SINHALA_VOWELS)
      ) {
        cluster += "්\u200Dර";
        i += 1;
      }
      // Yansaya: consonant + y + vowel (e.g. ky -> ක්‍ය, vy -> ව්‍ය)
      else if (
        base !== "ය" &&
        base !== "ං" &&
        word[i] === "y" &&
        startsWithVowel(word, i + 1, SINHALA_VOWELS)
      ) {
        cluster += "්\u200Dය";
        i += 1;
      }

      let matchedVowel: [string, string, string] | null = null;
      for (const v of SINHALA_VOWELS) {
        if (word.startsWith(v[0], i)) {
          matchedVowel = v;
          break;
        }
      }

      if (matchedVowel) {
        out += cluster + matchedVowel[2];
        i += matchedVowel[0].length;
      } else if (base === "ං") {
        out += base;
      } else {
        out += cluster + "්";
      }
      continue;
    }

    let matchedVowel: [string, string, string] | null = null;
    for (const v of SINHALA_VOWELS) {
      if (word.startsWith(v[0], i)) {
        matchedVowel = v;
        break;
      }
    }
    if (matchedVowel) {
      out += matchedVowel[1];
      i += matchedVowel[0].length;
      continue;
    }

    out += word[i];
    i += 1;
  }

  return out;
}

function transliterateTamilWord(word: string): string {
  let out = "";
  let i = 0;

  while (i < word.length) {
    let matchedConsonant: [string, string] | null = null;
    for (const entry of TAMIL_CONSONANTS) {
      if (word.startsWith(entry[0], i)) {
        matchedConsonant = entry;
        break;
      }
    }

    if (matchedConsonant) {
      const [rom, rawBase] = matchedConsonant;
      // Word-initial 'n' uses dental ந; medial/final 'n' uses alveolar ன (ன்)
      const base = rom === "n" && i === 0 ? "ந" : rawBase;
      i += rom.length;

      let matchedVowel: [string, string, string] | null = null;
      for (const v of TAMIL_VOWELS) {
        if (word.startsWith(v[0], i)) {
          matchedVowel = v;
          break;
        }
      }

      if (matchedVowel) {
        out += base + matchedVowel[2];
        i += matchedVowel[0].length;
      } else {
        out += base + "்";
      }
      continue;
    }

    let matchedVowel: [string, string, string] | null = null;
    for (const v of TAMIL_VOWELS) {
      if (word.startsWith(v[0], i)) {
        matchedVowel = v;
        break;
      }
    }
    if (matchedVowel) {
      out += matchedVowel[1];
      i += matchedVowel[0].length;
      continue;
    }

    out += word[i];
    i += 1;
  }

  return out;
}

export function transliterateSinglish(input: string): string {
  if (!input) return "";
  return input
    .split(/(\s+)/)
    .map((token) => {
      if (!token || /^\s+$/.test(token)) return token;
      const lower = token.toLowerCase();
      if (SINGLISH_WORDS[lower]) return SINGLISH_WORDS[lower];
      return transliterateSinhalaWord(token);
    })
    .join("");
}

export function transliterateTanglish(input: string): string {
  if (!input) return "";
  return input
    .split(/(\s+)/)
    .map((token) => {
      if (!token || /^\s+$/.test(token)) return token;
      const lower = token.toLowerCase();
      if (TANGLISH_WORDS[lower]) return TANGLISH_WORDS[lower];
      return transliterateTamilWord(token);
    })
    .join("");
}

export function transliteratePhonetic(
  input: string,
  mode: TransliterationMode,
): string {
  if (mode === "si") return transliterateSinglish(input);
  if (mode === "ta") return transliterateTanglish(input);
  return input;
}
