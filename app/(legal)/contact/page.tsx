import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "../../_components/legal/legal-page";
import {
  LegalCallout,
  LegalSection,
} from "../../_components/legal/legal-section";
import { legalInfo } from "../../_lib/legal";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Sero UI through the project's GitHub organization for general questions, privacy requests, security reports, and project issues.",
};

const toc = [
  { id: "general", label: "GitHub organization" },
  { id: "privacy", label: "Privacy requests" },
  { id: "security", label: "Security reports" },
  { id: "bugs", label: "Bugs and feature requests" },
  { id: "details", label: "What to include" },
];

const channels = [
  {
    label: "General",
    linkLabel: `${legalInfo.githubHandle} on GitHub`,
    href: legalInfo.githubOrgUrl,
    note: "Documentation, licensing, partnerships, and everything else.",
    tone: "bg-saffron",
  },
  {
    label: "Privacy",
    linkLabel: "Open a minimal issue",
    href: legalInfo.issues,
    note: "Ask for a private channel without posting personal or sensitive data.",
    tone: "bg-teal/30",
  },
  {
    label: "Security",
    linkLabel: "GitHub security advisories",
    href: `${legalInfo.repository}/security/advisories/new`,
    note: "Report vulnerabilities privately if advisory reporting is enabled.",
    tone: "bg-pink/25",
  },
];

export default function ContactPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Contact"
      breadcrumb="Sero UI project"
      updated={legalInfo.lastUpdated}
      intro="Sero UI does not publish an email address. Use the project's GitHub organization and issue tracker for questions, bugs, and feature requests. Do not post personal or security-sensitive details publicly."
      toc={toc}
    >
      <div className="grid gap-4 sm:grid-cols-3">
        {channels.map((channel, index) => (
          <LegalSection
            key={channel.label}
            id={index === 0 ? "general" : index === 1 ? "privacy" : "security"}
            title={channel.label}
            index={index + 1}
          >
            <div
              className={`border-2 border-ink ${channel.tone} p-3 shadow-[4px_4px_0_0_#0a0a0a]`}
            >
              <a
                href={channel.href}
                target="_blank"
                rel="noopener noreferrer"
                className="break-words font-mono text-xs font-black text-ink underline decoration-2 underline-offset-4"
              >
                {channel.linkLabel}
              </a>
              <p className="mt-2 text-xs leading-relaxed text-ink/75">
                {channel.note}
              </p>
            </div>
          </LegalSection>
        ))}
      </div>

      <LegalSection id="bugs" title="Bugs and feature requests" index={4}>
        <p>
          For reproducible bugs, documentation corrections, and public feature
          requests, open an issue in the{" "}
          <a
            href={legalInfo.issues}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-ink underline decoration-2 underline-offset-4"
          >
            Sero UI issue tracker
          </a>
          . Search existing issues first so the same problem is not reported
          twice.
        </p>
        <p>
          Do not put passwords, API keys, personal data, or unpublished security
          details in a public issue. Use GitHub&apos;s private security advisory
          channel for vulnerabilities.
        </p>
      </LegalSection>

      <LegalSection id="details" title="What to include" index={5}>
        <p>To help us respond usefully, include:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>The page, component, or file involved.</li>
          <li>Your framework and package versions, when reporting a bug.</li>
          <li>Clear reproduction steps and the expected result.</li>
          <li>Relevant logs or screenshots with secrets removed.</li>
          <li>
            For privacy requests, a brief description of the request. Do not
            include identity documents or sensitive personal data in a public
            issue.
          </li>
        </ul>
        <LegalCallout>
          We aim to acknowledge legitimate requests within five business days.
          Complex security or legal matters may take longer. This is a practical
          target, not a guaranteed service level.
        </LegalCallout>
        <p>
          For how we handle personal data, read the{" "}
          <Link
            href="/privacy"
            className="font-bold text-ink underline decoration-2 underline-offset-4"
          >
            Privacy Policy
          </Link>
          . For project licensing, read the{" "}
          <Link
            href="/license"
            className="font-bold text-ink underline decoration-2 underline-offset-4"
          >
            License page
          </Link>
          .
        </p>
      </LegalSection>
    </LegalPage>
  );
}
