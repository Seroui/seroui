import type { Metadata } from "next";
import { Geist, Geist_Mono, Noto_Sans_Sinhala } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const notoSinhala = Noto_Sans_Sinhala({
  variable: "--font-noto-sinhala",
  subsets: ["sinhala"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Sero UI — Animated React components for AI-assisted development",
  description:
    "An open-source, MIT-licensed animated React and Tailwind CSS component library built for AI-assisted development. Bold and Clean themes, agent-native setup, and first-class localization.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${notoSinhala.variable} scroll-smooth [scrollbar-gutter:stable]`}
    >
      <body className="min-h-full font-sans">{children}</body>
    </html>
  );
}
