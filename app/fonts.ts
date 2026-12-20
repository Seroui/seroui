import {
  Abhaya_Libre,
  Anek_Tamil,
  Architects_Daughter,
  Arima,
  Baloo_Thambi_2,
  Catamaran,
  Geist,
  Geist_Mono,
  Gemunu_Libre,
  Google_Sans,
  Kavivanar,
  Maname,
  Noto_Sans_Sinhala,
  Noto_Sans_Tamil,
  Noto_Serif_Sinhala,
  Noto_Serif_Tamil,
  Nunito,
  Stick_No_Bills,
  Yaldevi,
} from "next/font/google";
import localFont from "next/font/local";

/* Core preloaded UI fonts */
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/* Doodle (LearnDock-aligned) humanist sans + draftsman hand display fonts */
const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  preload: false,
  display: "swap",
});

const architectsDaughter = Architects_Daughter({
  variable: "--font-hand-face",
  subsets: ["latin"],
  weight: "400",
  preload: false,
  display: "swap",
});

const notoSinhala = Noto_Sans_Sinhala({
  variable: "--font-noto-sinhala",
  subsets: ["sinhala"],
  weight: ["400", "500", "700"],
  preload: false,
  display: "swap",
});

const notoTamil = Noto_Sans_Tamil({
  variable: "--font-noto-tamil",
  subsets: ["tamil"],
  weight: ["400", "500", "700"],
});

/* On-demand Sinhala Google Fonts (fetched lazily when selected) */
const notoSerifSinhala = Noto_Serif_Sinhala({
  variable: "--font-noto-serif-sinhala",
  subsets: ["sinhala"],
  weight: ["400", "500", "700"],
  preload: false,
  display: "swap",
});

const gemunuLibre = Gemunu_Libre({
  variable: "--font-gemunu-libre",
  subsets: ["sinhala"],
  weight: ["400", "500", "700"],
  preload: false,
  display: "swap",
});

const abhayaLibre = Abhaya_Libre({
  variable: "--font-abhaya-libre",
  subsets: ["sinhala"],
  weight: ["400", "500", "700", "800"],
  preload: false,
  display: "swap",
});

const yaldevi = Yaldevi({
  variable: "--font-yaldevi",
  subsets: ["sinhala"],
  weight: ["400", "500", "700"],
  preload: false,
  display: "swap",
});

const stickNoBills = Stick_No_Bills({
  variable: "--font-stick-no-bills",
  subsets: ["sinhala"],
  weight: ["400", "500", "700", "800"],
  preload: false,
  display: "swap",
});

const maname = Maname({
  variable: "--font-maname",
  subsets: ["sinhala"],
  weight: "400",
  preload: false,
  display: "swap",
});

const googleSansIndic = Google_Sans({
  variable: "--font-google-sans-indic",
  subsets: ["sinhala", "tamil"],
  weight: ["400", "500", "700"],
  preload: false,
  display: "swap",
  adjustFontFallback: false,
});

/* On-demand Local Unicode Sinhala TrueType Fonts */
const afSandarenu = localFont({
  src: "./fonts/AFSandarenu-Regular.ttf",
  variable: "--font-af-sandarenu",
  weight: "400",
  preload: false,
  display: "swap",
});

const warna = localFont({
  src: "./fonts/WARNA.ttf",
  variable: "--font-warna",
  weight: "400",
  preload: true,
  display: "swap",
});

/* On-demand Tamil Google Fonts */
const notoSerifTamil = Noto_Serif_Tamil({
  variable: "--font-noto-serif-tamil",
  subsets: ["tamil"],
  weight: ["400", "500", "700"],
  preload: false,
  display: "swap",
});

const balooThambi = Baloo_Thambi_2({
  variable: "--font-baloo-thambi",
  subsets: ["tamil"],
  weight: ["400", "500", "700"],
  preload: false,
  display: "swap",
});

const anekTamil = Anek_Tamil({
  variable: "--font-anek-tamil",
  subsets: ["tamil"],
  weight: ["400", "500", "700"],
  preload: false,
  display: "swap",
});

const catamaran = Catamaran({
  variable: "--font-catamaran",
  subsets: ["tamil"],
  weight: ["400", "500", "700"],
  preload: false,
  display: "swap",
});

const arima = Arima({
  variable: "--font-arima",
  subsets: ["tamil"],
  weight: ["400", "500", "700"],
  preload: false,
  display: "swap",
});

const kavivanar = Kavivanar({
  variable: "--font-kavivanar",
  subsets: ["tamil"],
  weight: "400",
  preload: false,
  display: "swap",
});

export const allFontVariables = [
  geistSans.variable,
  geistMono.variable,
  nunito.variable,
  architectsDaughter.variable,
  notoSinhala.variable,
  notoSerifSinhala.variable,
  gemunuLibre.variable,
  abhayaLibre.variable,
  yaldevi.variable,
  stickNoBills.variable,
  maname.variable,
  googleSansIndic.variable,
  afSandarenu.variable,
  warna.variable,
  notoTamil.variable,
  notoSerifTamil.variable,
  balooThambi.variable,
  anekTamil.variable,
  catamaran.variable,
  arima.variable,
  kavivanar.variable,
].join(" ");
