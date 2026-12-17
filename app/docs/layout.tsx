import type { Metadata } from "next";
import type { ReactNode } from "react";
import { DocsMotionProvider } from "../_components/docs/motion-provider";
import { Sidebar } from "../_components/sidebar";
import { SiteFooter } from "../_components/site-footer";

export const metadata: Metadata = {
  title: {
    default: "Introduction — Sero UI",
    template: "%s — Sero UI",
  },
};

export default function DocsLayout({ children }: { children: ReactNode }) {
  return (
    <DocsMotionProvider>
      <div className="min-h-screen bg-paper text-ink lg:pl-72">
        <Sidebar />
        <main className="px-5 py-10 lg:px-10 lg:py-14">
          <div className="mx-auto max-w-6xl">{children}</div>
        </main>
        <SiteFooter />
      </div>
    </DocsMotionProvider>
  );
}
