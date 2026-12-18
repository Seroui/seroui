import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "../../_components/legal/legal-page";
import {
  LegalCallout,
  LegalSection,
  LegalTable,
} from "../../_components/legal/legal-section";
import { legalInfo } from "../../_lib/legal";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description:
    "The cookies and browser storage used by the Sero UI documentation site, including strictly necessary hosting cookies and the current absence of analytics or advertising cookies.",
};

const toc = [
  { id: "what-are-cookies", label: "What cookies are" },
  { id: "our-position", label: "Our position" },
  { id: "categories", label: "Categories" },
  { id: "analytics", label: "Analytics and advertising" },
  { id: "managing", label: "Managing cookies" },
  { id: "changes", label: "Changes" },
  { id: "contact", label: "Contact" },
];

export default function CookiesPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Cookie Policy"
      breadcrumb="Sero UI documentation"
      updated={legalInfo.lastUpdated}
      intro="The short version: this site does not currently use analytics, advertising, or personalisation cookies. Some strictly necessary storage may be used by the hosting platform."
      toc={toc}
    >
      <LegalSection id="what-are-cookies" title="What cookies are" index={1}>
        <p>
          Cookies are small text files that a website can store in your browser.
          Similar technologies include local storage, session storage, and
          security tokens. They can remember state, keep a session secure, or
          support measurement and advertising.
        </p>
      </LegalSection>

      <LegalSection id="our-position" title="Our position" index={2}>
        <p>
          The Sero UI documentation is a mostly static site. At the time of this
          policy, it does not set cookies for analytics, advertising,
          personalisation, or cross-site tracking. It does not use a cookie
          consent banner because there are no non-essential cookies to consent to.
        </p>
        <LegalCallout>
          If analytics, advertising, accounts, or other non-essential storage are
          added later, this policy and the consent approach will be updated before
          those features are deployed.
        </LegalCallout>
      </LegalSection>

      <LegalSection id="categories" title="Categories" index={3}>
        <LegalTable
          head={["Category", "Used", "Details"]}
          rows={[
            [
              "Strictly necessary",
              "Possible",
              "The hosting and security infrastructure may set short-lived cookies or tokens for load balancing, routing, abuse prevention, and secure delivery. Sero UI application code does not set these directly.",
            ],
            [
              "Analytics",
              "No",
              "We do not currently use analytics services or measurement cookies.",
            ],
            [
              "Advertising",
              "No",
              "We do not use advertising pixels, retargeting, or cross-context behavioural advertising.",
            ],
            [
              "Preferences",
              "No",
              "The site does not persist theme, language, or layout preferences in cookies or browser storage.",
            ],
          ]}
        />
        <p>
          We do not list cookie names that we cannot verify. If a provider changes
          its strictly necessary cookies, the practical effect is limited to
          security and delivery; it does not create an analytics or advertising
          profile.
        </p>
      </LegalSection>

      <LegalSection id="analytics" title="Analytics and advertising" index={4}>
        <p>
          The site does not currently include Google Analytics, Vercel Analytics,
          Plausible, PostHog, advertising pixels, or session-recording tools. If
          that changes, we will name the service, describe its purpose, list the
          relevant cookies or storage, and provide a way to refuse non-essential
          tracking where required.
        </p>
      </LegalSection>

      <LegalSection id="managing" title="Managing cookies" index={5}>
        <p>
          You can block or delete cookies in your browser settings. Blocking
          strictly necessary storage may affect how some sites load or keep you
          signed in, but Sero UI documentation has no sign-in or saved
          preferences to lose.
        </p>
        <p>
          Browser help pages explain how to manage cookies for Chrome, Safari,
          Firefox, and Edge. Because we do not currently use non-essential
          cookies, there is no site-level consent withdrawal step.
        </p>
        <p>
          For more information about how we handle personal data, read the{" "}
          <Link
            href="/privacy"
            className="font-bold text-ink underline decoration-2 underline-offset-4"
          >
            Privacy Policy
          </Link>
          .
        </p>
      </LegalSection>

      <LegalSection id="changes" title="Changes" index={6}>
        <p>
          We will update this policy if the site adds analytics, advertising,
          accounts, embedded media, or other features that use non-essential
          cookies. The effective date at the top of the page will change when the
          policy is revised.
        </p>
      </LegalSection>

      <LegalSection id="contact" title="Contact" index={7}>
        <p>
          Questions about cookies or privacy are handled through the{" "}
          <a
            href={legalInfo.githubOrgUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-ink underline decoration-2 underline-offset-4"
          >
            {legalInfo.githubHandle} GitHub organization
          </a>{" "}
          and{" "}
          <a
            href={legalInfo.issues}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-ink underline decoration-2 underline-offset-4"
          >
            issue tracker
          </a>
          . Sero UI does not publish an email address; please do not post
          personal or sensitive information in a public issue.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
