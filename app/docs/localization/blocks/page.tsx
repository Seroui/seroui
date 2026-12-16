import type { Metadata } from "next";
import { BlocksDoc } from "../../../_components/docs/l10n/blocks-doc";

export const metadata: Metadata = {
  title: "Sri Lankan Blocks",
  description:
    "Complete tri-lingual Sri Lankan KYC & LKR Checkout production block combining all Sero UI localization components.",
};

export default function BlocksPage() {
  return <BlocksDoc />;
}
