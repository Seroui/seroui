"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { SiteSearch } from "../docs/site-search";
import { GithubStarButton } from "../github-star-button";

const links = [
  { label: "Docs", href: "/docs/introduction" },
  { label: "Components", href: "/docs/components/actions/buttons" },
  { label: "License", href: "/license" },
  { label: "Contact", href: "/contact" },
];

export function LegalHeader() {
  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-50 border-b-2 border-ink bg-paper/95 backdrop-blur"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 lg:px-10">
        <Link
          href="/docs/introduction"
          className="group flex items-center gap-2 font-mono text-xs font-black uppercase tracking-widest text-ink"
        >
          <span className="border-2 border-ink bg-saffron px-1.5 py-0.5 shadow-[2px_2px_0_0_#0a0a0a] transition group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 group-hover:shadow-[4px_4px_0_0_#0a0a0a]">
            Sero
          </span>
          <span aria-hidden className="h-px w-4 bg-ink/30" />
          Legal
        </Link>

        <div className="flex items-center gap-3 sm:gap-4">
          <SiteSearch className="hidden w-48 md:block xl:w-56" />
          <nav aria-label="Legal pages" className="flex items-center gap-3 sm:gap-5">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[11px] font-bold text-ink/65 underline decoration-transparent decoration-2 underline-offset-4 transition hover:text-ink hover:decoration-saffron sm:text-xs"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="hidden sm:block">
            <GithubStarButton />
          </div>
        </div>
      </div>
    </motion.header>
  );
}
