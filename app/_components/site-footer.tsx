"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { legalInfo } from "../_lib/legal";
import { GithubStarButton } from "./github-star-button";

const groups = [
  {
    title: "Documentation",
    links: [
      { label: "Introduction", href: "/docs/introduction" },
      { label: "Installation", href: "/docs/installation" },
      { label: "Agent Setup", href: "/docs/agents/setup" },
      { label: "Components", href: "/docs/components/actions/buttons" },
    ],
  },
  {
    title: "Project",
    links: [
      { label: "Contact page", href: "/contact" },
      { label: `${legalInfo.githubHandle} on GitHub`, href: legalInfo.githubOrgUrl },
      { label: "Report an issue", href: legalInfo.issues },
      { label: "Changelog", href: "/docs/changelog" },
      { label: "llms.txt", href: "/docs/agents/llms-txt" },
    ],
  },
];

const item = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0 },
};

export function SiteFooter() {
  return (
    <footer className="border-t-2 border-ink/10 px-5 pb-8 pt-10 lg:px-10">
      <motion.div
        aria-hidden
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto mb-9 h-0.5 max-w-6xl origin-left bg-saffron"
      />

      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        transition={{ staggerChildren: 0.07 }}
        className="mx-auto grid max-w-6xl gap-8 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]"
      >
        <motion.div variants={item} transition={{ duration: 0.35 }}>
          <Link
            href="/docs/introduction"
            className="font-mono text-sm font-black uppercase tracking-widest text-ink"
          >
            Sero UI
          </Link>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
            Sri Lanka-first React and Next.js components with an installable
            agent kit and first-class Sinhala and Tamil support.
          </p>
          <div className="mt-4">
            <GithubStarButton />
          </div>
          <p className="mt-4 font-mono text-[10px] font-bold uppercase tracking-widest text-ink/50">
            Built in Sri Lanka
          </p>
        </motion.div>

        {groups.map((group) => (
          <motion.nav
            key={group.title}
            variants={item}
            transition={{ duration: 0.35 }}
            aria-label={group.title}
          >
            <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-ink/50">
              {group.title}
            </p>
            <ul className="mt-3 space-y-2">
              {group.links.map((link) => (
                <li key={link.label}>
                  {link.href.startsWith("http") ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block text-sm font-semibold text-ink/75 underline decoration-transparent decoration-2 underline-offset-4 transition hover:text-ink hover:decoration-saffron"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      className="inline-block text-sm font-semibold text-ink/75 underline decoration-transparent decoration-2 underline-offset-4 transition hover:text-ink hover:decoration-saffron"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </motion.nav>
        ))}
      </motion.div>

      <div className="mx-auto mt-10 flex max-w-6xl flex-col justify-between gap-2 border-t border-ink/10 pt-5 font-mono text-[11px] text-muted sm:flex-row">
        <p>© 2026 Sero UI. Code licensed under MIT.</p>
        <p>Sinhala · Tamil · English</p>
      </div>
    </footer>
  );
}
