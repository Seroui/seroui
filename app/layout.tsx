import type { Metadata } from "next";
import { allFontVariables } from "./fonts";
import "drawably/style.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sero UI — Sri Lanka–First Animated React UI Library by Vertexcore AI",
  description:
    "An open-source, MIT-licensed animated React and Tailwind CSS component library by Vertexcore AI. Dual Bold & Clean themes, AI-native setup, and first-class Sinhala & Tamil localization.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="bold"
      className={`${allFontVariables} scroll-smooth [scrollbar-gutter:stable]`}
    >
      <body className="min-h-full font-sans">{children}</body>
    </html>
  );
}
