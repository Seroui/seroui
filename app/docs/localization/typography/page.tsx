import type { Metadata } from "next";
import { TypographyDoc } from "../../../_components/docs/l10n/typography-doc";

export const metadata: Metadata = {
  title: "Sinhala, English & Tamil Type",
  description:
    "Grapheme-safe Sinhala, English & Tamil text reveals, Intl.Segmenter conjunct protection, and curated tri-lingual typography.",
};

export default function TypographyPage() {
  return <TypographyDoc />;
}
