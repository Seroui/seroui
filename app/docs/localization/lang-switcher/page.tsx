import type { Metadata } from "next";
import { LangSwitcherDoc } from "../../../_components/docs/l10n/lang-switcher-doc";

export const metadata: Metadata = {
  title: "Lang Switcher",
  description:
    "Tri-lingual English, Sinhala, and Tamil language switcher built with Base UI Menu and Motion layoutId.",
};

export default function LangSwitcherPage() {
  return <LangSwitcherDoc />;
}
