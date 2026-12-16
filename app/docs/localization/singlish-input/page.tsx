import type { Metadata } from "next";
import { SinglishDoc } from "../../../_components/docs/l10n/singlish-doc";

export const metadata: Metadata = {
  title: "Singlish & Tanglish Input",
  description:
    "Real-time phonetic Singlish to Sinhala and Tanglish to Tamil Unicode input component.",
};

export default function SinglishInputPage() {
  return <SinglishDoc />;
}
