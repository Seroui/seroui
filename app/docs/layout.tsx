import type { Metadata } from "next";
import type { ReactNode } from "react";
import { DocsMotionProvider } from "../_components/docs/motion-provider";
import { DocsPageNav } from "../_components/docs/docs-page-nav";
import { SiteSearch } from "../_components/docs/site-search";
import { GithubStarButton } from "../_components/github-star-button";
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
        <header className="sticky top-0 z-40 hidden items-center justify-between gap-4 border-b-2 border-ink/10 bg-paper/95 px-10 py-3 backdrop-blur lg:flex">
          <p className="font-mono text-[10px] font-black uppercase tracking-widest text-ink/45">
            Documentation
          </p>
          <div className="flex items-center gap-3">
            <SiteSearch />
            <GithubStarButton />
          </div>
        </header>
        <main className="px-5 py-10 lg:px-10 lg:py-14">
          <div className="mx-auto max-w-6xl">
            {children}
            <DocsPageNav />
          </div>
        </main>
        <SiteFooter />
      </div>
    </DocsMotionProvider>
  );
}
