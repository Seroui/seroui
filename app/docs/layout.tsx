import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Sidebar } from "../_components/sidebar";

export const metadata: Metadata = {
  title: {
    default: "Introduction — Sero UI",
    template: "%s — Sero UI",
  },
};

export default function DocsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-paper text-ink lg:pl-72">
      <Sidebar />
      <main className="px-5 py-10 lg:px-10 lg:py-14">
        <div className="mx-auto max-w-6xl">{children}</div>
      </main>
      <footer className="border-t-2 border-ink/10 px-5 py-8 lg:px-10">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-2 font-mono text-[11px] text-muted sm:flex-row">
          <p>© 2026 Sero UI · MIT License</p>
          <p>Built for AI-assisted development · React 19 · Tailwind v4</p>
        </div>
      </footer>
    </div>
  );
}
