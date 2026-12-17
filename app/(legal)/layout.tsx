import type { Metadata } from "next";
import type { ReactNode } from "react";
import { LegalHeader } from "../_components/legal/legal-header";
import { LegalMotionProvider } from "../_components/legal/legal-motion-provider";
import { SiteFooter } from "../_components/site-footer";

export const metadata: Metadata = {
  title: {
    default: "Legal - Sero UI",
    template: "%s - Sero UI",
  },
  description:
    "Privacy, terms, cookie, licence, and contact information for the Sero UI documentation site and open-source project.",
};

export default function LegalLayout({ children }: { children: ReactNode }) {
  return (
    <LegalMotionProvider>
      <div id="top" className="min-h-screen bg-paper text-ink">
        <LegalHeader />
        <main>{children}</main>
        <SiteFooter />
      </div>
    </LegalMotionProvider>
  );
}
