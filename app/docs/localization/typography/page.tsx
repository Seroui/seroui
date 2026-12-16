import type { Metadata } from "next";
import { TypographyDoc } from "../../../_components/docs/l10n/typography-doc";

export const metadata: Metadata = {
  title: "Sinhala & Tamil Type",
  description:
    "Grapheme-safe Sinhala & Tamil text reveals, Intl.Segmenter conjunct protection, and 18 curated script fonts.",
};

export default function TypographyPage() {
  return <TypographyDoc />;
}
