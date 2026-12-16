import type { Metadata } from "next";
import { NicPhoneDoc } from "../../../_components/docs/l10n/nic-phone-doc";

export const metadata: Metadata = {
  title: "NIC & +94 Phone",
  description:
    "Sri Lankan Old & New NIC validator/parser, carrier-aware +94 phone input, and tri-lingual 25-district Base UI selector.",
};

export default function NicPhonePage() {
  return <NicPhoneDoc />;
}
