import type { Metadata } from "next";
import { LkrDoc } from "../../../_components/docs/l10n/lkr-doc";

export const metadata: Metadata = {
  title: "LKR Currency",
  description:
    "Sri Lankan Rupee (රු. / ரூ. / LKR) formatting with animated tabular numerals, editable currency inputs, and Colombo dates.",
};

export default function LkrCurrencyPage() {
  return <LkrDoc />;
}
