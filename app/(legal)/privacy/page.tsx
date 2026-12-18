import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "../../_components/legal/legal-page";
import {
  LegalCallout,
  LegalSection,
} from "../../_components/legal/legal-section";
import { legalInfo } from "../../_lib/legal";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Sero UI and Vertexcore AI handle information on the documentation site, through GitHub project interactions, and in the local installer.",
};

const toc = [
  { id: "who-we-are", label: "Who we are" },
  { id: "scope", label: "Scope" },
  { id: "information", label: "Information we collect" },
  { id: "use", label: "How we use information" },
  { id: "legal-bases", label: "Legal bases" },
  { id: "cookies", label: "Cookies" },
  { id: "sharing", label: "Sharing" },
  { id: "transfers", label: "International transfers" },
  { id: "retention", label: "Retention" },
  { id: "security", label: "Security" },
  { id: "rights", label: "Your rights" },
  { id: "children", label: "Children" },
  { id: "third-party", label: "Third-party links" },
  { id: "changes", label: "Changes" },
  { id: "contact", label: "Contact" },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy Policy"
      breadcrumb="Sero UI documentation"
      updated={legalInfo.lastUpdated}
      intro="This policy explains what information is handled when you visit the Sero UI documentation, contact us, or run the local installer."
      toc={toc}
    >
      <LegalSection id="who-we-are" title="Who we are" index={1}>
        <p>
          <strong className="font-bold text-ink">seroui.dev</strong> is the
          documentation site for Sero UI, an open-source React and Next.js
          component library maintained under the{" "}
          <a
            href={legalInfo.githubOrgUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-ink underline decoration-2 underline-offset-4"
          >
            {legalInfo.githubHandle} GitHub organization
          </a>
          . The site is operated under the{" "}
          <strong className="font-bold text-ink">Vertexcore AI</strong> name in{" "}
          {legalInfo.jurisdiction}.
        </p>
        <p>
          Sero UI does not publish an email address. For privacy questions, use
          the project&apos;s GitHub organization and{" "}
          <a
            href={legalInfo.issues}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-ink underline decoration-2 underline-offset-4"
          >
            issue tracker
          </a>
          , and do not post personal or sensitive information publicly. If you
          need formal entity details for a legal request, open a minimal issue
          asking for an appropriate private channel.
        </p>
      </LegalSection>

      <LegalSection id="scope" title="Scope" index={2}>
        <p>This policy covers:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>The Sero UI documentation site, including pages under /docs.</li>
          <li>
            The public <code className="font-mono text-[13px]">/llms.txt</code>{" "}
            index.
          </li>
          <li>The Sero UI installer and command-line setup tool.</li>
          <li>
            Interactions you choose to start through the project&apos;s GitHub
            organization, such as issues, discussions, and pull requests.
          </li>
        </ul>
        <p>
          It does not cover third-party websites, package registries, or agent
          tools that you use separately from Sero UI. Those services have their
          own policies.
        </p>
        <LegalCallout>
          The installer runs locally on your machine. It writes configuration and
          instruction files into your project. It does not upload your project
          source, configuration, prompts, or generated code to Sero UI servers.
        </LegalCallout>
      </LegalSection>

      <LegalSection id="information" title="Information we collect" index={3}>
        <p>
          <strong className="font-bold text-ink">Server and security data.</strong>{" "}
          Our hosting infrastructure may automatically record information needed
          to serve and protect the site, including IP address, browser and device
          information, requested URL, referring page, timestamp, response status,
          and basic error or security data.
        </p>
        <p>
          <strong className="font-bold text-ink">Information you send us.</strong>{" "}
          When you open an issue, discussion, or pull request on GitHub, we
          receive the information you choose to include, such as your GitHub
          username, message, attachments, and any public profile information you
          make available.
        </p>
        <p>
          <strong className="font-bold text-ink">No accounts or payments.</strong>{" "}
          This site does not create user accounts, process payments, or provide a
          hosted AI service.
        </p>
        <p>
          <strong className="font-bold text-ink">No analytics or advertising.</strong>{" "}
          At the time of this policy, the site does not use analytics services,
          advertising pixels, session recording, or marketing cookies.
        </p>
      </LegalSection>

      <LegalSection id="use" title="How we use information" index={4}>
        <ul className="list-disc space-y-2 pl-5">
          <li>To serve documentation and respond to requests.</li>
          <li>To diagnose errors, prevent abuse, and maintain site security.</li>
          <li>To answer questions, privacy requests, and security reports.</li>
          <li>
            To understand aggregate reliability and improve documentation where
            the available information supports it.
          </li>
          <li>To comply with applicable legal obligations.</li>
        </ul>
        <p>
          We do not sell personal data. We do not use contact information to send
          marketing messages without a separate lawful basis or your consent.
        </p>
      </LegalSection>

      <LegalSection id="legal-bases" title="Legal bases" index={5}>
        <p>
          Where the Personal Data Protection Act No. 9 of 2022 applies, we rely on
          one or more of the following bases:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong className="font-bold text-ink">Legitimate interests</strong>{" "}
            in operating, securing, and improving the site.
          </li>
          <li>
            <strong className="font-bold text-ink">Consent</strong> where you
            voluntarily provide information for a specific purpose.
          </li>
          <li>
            <strong className="font-bold text-ink">Legal obligation</strong> where
            we must retain or disclose information.
          </li>
        </ul>
        <p>
          If you are outside Sri Lanka, local law may give you additional rights.
          We aim to handle requests consistently with the law that applies to you.
        </p>
      </LegalSection>

      <LegalSection id="cookies" title="Cookies and local storage" index={6}>
        <p>
          The site does not currently set cookies for analytics, advertising, or
          personalisation. The hosting platform may use strictly necessary
          cookies or similar storage for security, routing, and load balancing.
        </p>
        <p>
          Read the{" "}
          <Link
            href="/cookies"
            className="font-bold text-ink underline decoration-2 underline-offset-4"
          >
            Cookie Policy
          </Link>{" "}
          for the current categories and how to manage them.
        </p>
      </LegalSection>

      <LegalSection id="sharing" title="Sharing and processors" index={7}>
        <p>
          We share information only as needed to operate the project and only
          with parties that process it for us under appropriate terms. These may
          include:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Hosting and infrastructure providers.</li>
          <li>DNS, content delivery, and security providers.</li>
          <li>
            Source code hosting and issue tracking providers, including GitHub,
            when you choose to interact with the project there.
          </li>
          <li>
            Professional advisers, regulators, or authorities where required by
            law or necessary to protect legal rights.
          </li>
        </ul>
        <p>
          We do not sell personal data or share it for cross-context behavioural
          advertising.
        </p>
      </LegalSection>

      <LegalSection id="transfers" title="International transfers" index={8}>
        <p>
          Some service providers may process information outside Sri Lanka. Where
          we transfer personal data internationally, we use appropriate
          safeguards required by applicable law and limit the transfer to what is
          necessary for the relevant service.
        </p>
      </LegalSection>

      <LegalSection id="retention" title="Retention" index={9}>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            Server logs are kept only for the period needed for security,
            troubleshooting, and operational purposes, unless a longer period is
            required for an investigation.
          </li>
          <li>
            Issue reports and project discussions are kept for as long as needed
            to respond and maintain a record of the request.
          </li>
          <li>
            We do not retain analytics profiles because we do not currently use
            analytics.
          </li>
        </ul>
        <p>
          When information is no longer needed, we delete it or reduce it to an
          anonymous form where deletion is not practical.
        </p>
      </LegalSection>

      <LegalSection id="security" title="Security" index={10}>
        <p>
          We use reasonable technical and organisational measures to protect the
          site and the information we handle. These include HTTPS, access
          controls, dependency updates, and limiting access to those who need it.
        </p>
        <p>
          No internet transmission or storage system is completely secure. We
          cannot guarantee absolute security, and you should avoid posting
          sensitive personal data in public GitHub issues or discussions.
        </p>
      </LegalSection>

      <LegalSection id="rights" title="Your rights" index={11}>
        <p>
          Subject to applicable law, you may be able to access, correct, delete,
          restrict, or object to the processing of your personal data, and to
          withdraw consent where consent is the basis for processing.
        </p>
        <p>
          Sero UI does not publish an email address. To make a privacy request,
          open a minimal issue through the{" "}
          <a
            href={legalInfo.issues}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-ink underline decoration-2 underline-offset-4"
          >
            Sero UI issue tracker
          </a>{" "}
          asking for an appropriate private channel, without posting personal or
          sensitive data publicly. We may need to verify your identity before
          acting on a request. You may also complain to the Data Protection
          Authority of Sri Lanka or the supervisory authority in your
          jurisdiction.
        </p>
      </LegalSection>

      <LegalSection id="children" title="Children" index={12}>
        <p>
          The site and documentation are intended for developers and are not
          directed at children. We do not knowingly collect personal data from
          children. If you believe a child has provided personal data, contact us
          so we can review and delete it where appropriate.
        </p>
      </LegalSection>

      <LegalSection id="third-party" title="Third-party links" index={13}>
        <p>
          The documentation may link to third-party sites, package registries, or
          tools. We do not control those services and are not responsible for
          their privacy practices. Review their policies before providing
          personal data to them.
        </p>
      </LegalSection>

      <LegalSection id="changes" title="Changes to this policy" index={14}>
        <p>
          We may update this policy when the site, our providers, or applicable
          law changes. The revised version will be published on this page with a
          new effective date. Material changes may also be noted in the project
          changelog.
        </p>
      </LegalSection>

      <LegalSection id="contact" title="Contact" index={15}>
        <p>
          General questions and privacy requests are handled through the{" "}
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
          . Do not post personal or sensitive information in a public issue.
        </p>
        <p>
          This policy is provided for transparency and does not create rights
          beyond those available under applicable law.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
