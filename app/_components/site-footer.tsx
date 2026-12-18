"use client";

import Link from "next/link";

const footerLinks = [
  { label: "Docs", href: "/docs/introduction" },
  { label: "Components", href: "/docs/components/actions/buttons" },
  { label: "Localization", href: "/docs/localization/typography" },
  { label: "CLI", href: "/docs/cli" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-ink/10 px-5 py-6 lg:px-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-xs text-muted sm:flex-row">
        <p className="font-normal text-ink/70">
          Sero UI by Vertexcore AI · MIT License
        </p>
        <nav aria-label="Footer" className="flex flex-wrap items-center gap-5">
          {footerLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-normal text-ink/70 underline decoration-transparent underline-offset-4 transition hover:text-ink hover:decoration-saffron"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
