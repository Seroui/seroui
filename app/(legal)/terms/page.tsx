import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "../../_components/legal/legal-page";
import {
  LegalCallout,
  LegalSection,
} from "../../_components/legal/legal-section";
import { legalInfo } from "../../_lib/legal";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Terms for using the Sero UI documentation site, the Sero UI name and branding, and the project's open-source code and documentation.",
};

const toc = [
  { id: "agreement", label: "Agreement" },
  { id: "site", label: "The site" },
  { id: "acceptable-use", label: "Acceptable use" },
  { id: "code-licence", label: "Code licence" },
  { id: "docs-licence", label: "Documentation licence" },
  { id: "trademarks", label: "Trademarks" },
  { id: "ai-guidance", label: "AI-assisted guidance" },
  { id: "third-party", label: "Third-party services" },
  { id: "warranty", label: "No warranty" },
  { id: "liability", label: "Liability" },
  { id: "changes", label: "Changes" },
  { id: "law", label: "Governing law" },
  { id: "contact", label: "Contact" },
];

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms of Use"
      breadcrumb="Sero UI documentation"
      updated={legalInfo.lastUpdated}
      intro="These terms govern use of the Sero UI documentation site. The open-source licence governs the code itself."
      toc={toc}
    >
      <LegalSection id="agreement" title="Agreement" index={1}>
        <p>
          By using seroui.dev and its documentation, you agree to these terms. If
          you do not agree, do not use the site. These terms apply to the website
          and documentation, not to your use of Sero UI source code, which is
          governed by the applicable open-source licence.
        </p>
        <p>
          The site is operated under the{" "}
          <strong className="font-bold text-ink">Vertexcore AI</strong> name in{" "}
          {legalInfo.jurisdiction}.
        </p>
      </LegalSection>

      <LegalSection id="site" title="The site" index={2}>
        <p>
          Sero UI provides documentation, examples, setup guidance, and an
          installable agent kit for an open-source React and Next.js component
          library. We may add, change, or remove pages and features at any time.
          Documentation can lag behind the code, and examples may need adaptation
          for your project.
        </p>
      </LegalSection>

      <LegalSection id="acceptable-use" title="Acceptable use" index={3}>
        <p>You may read, link to, and use the documentation for lawful purposes.</p>
        <p>You must not:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            Attempt to gain unauthorised access to the site, its infrastructure,
            or another person&apos;s data.
          </li>
          <li>
            Disrupt the site, bypass rate limits, or use automated requests in a
            way that harms availability.
          </li>
          <li>
            Misrepresent an affiliation with Sero UI or Vertexcore AI, or use the
            project&apos;s branding in a misleading way.
          </li>
          <li>Use the site to distribute malware or unlawful content.</li>
        </ul>
        <p>
          We may restrict access where necessary to protect the site, its users,
          or legal rights.
        </p>
      </LegalSection>

      <LegalSection id="code-licence" title="Code licence" index={4}>
        <p>
          Sero UI source code is released under the{" "}
          <strong className="font-bold text-ink">MIT License</strong>. The MIT
          licence permits use, copying, modification, and distribution of the
          code, subject to its conditions, including keeping the copyright and
          permission notice with substantial portions of the software.
        </p>
        <p>
          Read the full text in the{" "}
          <a
            href={`${legalInfo.repository}/blob/main/LICENSE`}
            className="font-bold text-ink underline decoration-2 underline-offset-4"
          >
            LICENSE file
          </a>{" "}
          or on the{" "}
          <Link
            href="/license"
            className="font-bold text-ink underline decoration-2 underline-offset-4"
          >
            License page
          </Link>
          .
        </p>
        <LegalCallout>
          The MIT licence applies to the code. It does not automatically grant
          rights to the Sero UI or Vertexcore AI names, logos, or other brand
          identifiers.
        </LegalCallout>
      </LegalSection>

      <LegalSection id="docs-licence" title="Documentation licence" index={5}>
        <p>
          Documentation prose, examples, and diagrams on this site are licensed
          under{" "}
          <strong className="font-bold text-ink">
            Creative Commons Attribution 4.0 International (CC BY 4.0)
          </strong>
          , unless a page or file states otherwise. You may share and adapt the
          documentation for any purpose if you give appropriate credit, link to
          the licence, and indicate changes.
        </p>
        <p>
          Code snippets embedded in documentation may also be used under the MIT
          licence. Third-party fonts, icons, and dependencies remain under their
          own licences.
        </p>
      </LegalSection>

      <LegalSection id="trademarks" title="Trademarks" index={6}>
        <p>
          Sero UI, Vertexcore AI, and associated logos and visual identifiers are
          project branding. Nothing in these terms or the open-source licences
          grants permission to use them in a way that suggests endorsement,
          partnership, or official status without prior written permission.
        </p>
        <p>
          Nominative references such as &quot;built with Sero UI&quot; are
          permitted where they are accurate and not misleading.
        </p>
      </LegalSection>

      <LegalSection id="ai-guidance" title="AI-assisted guidance" index={7}>
        <p>
          The documentation and agent kit are guidance for developers and coding
          agents. They are not a guarantee that generated code is correct,
          secure, accessible, or suitable for production.
        </p>
        <p>
          You remain responsible for reviewing code, testing behaviour, checking
          accessibility and security, and complying with the licences of your
          dependencies. Model output can be incomplete, outdated, or wrong.
        </p>
      </LegalSection>

      <LegalSection id="third-party" title="Third-party services" index={8}>
        <p>
          The site may link to GitHub, package registries, fonts, or other
          third-party services. We do not control those services and are not
          responsible for their content, availability, or practices. Your use of a
          third-party service is governed by its own terms.
        </p>
      </LegalSection>

      <LegalSection id="warranty" title="No warranty" index={9}>
        <p>
          To the maximum extent permitted by applicable law, the site and its
          documentation are provided &quot;as is&quot; and &quot;as
          available&quot;, without warranties of any kind, whether express or
          implied, including warranties of merchantability, fitness for a
          particular purpose, and non-infringement.
        </p>
        <p>
          We do not warrant that the site will be uninterrupted, error-free, or
          free of harmful components.
        </p>
      </LegalSection>

      <LegalSection id="liability" title="Limitation of liability" index={10}>
        <p>
          To the maximum extent permitted by applicable law, Sero UI, Vertexcore
          AI, and their contributors will not be liable for indirect, incidental,
          special, consequential, or punitive damages, or for loss of profits,
          data, goodwill, or business opportunity, arising from or related to use
          of the site or documentation.
        </p>
        <p>
          Where liability cannot be excluded, it is limited to the minimum amount
          required by applicable law. Nothing in these terms limits liability that
          cannot lawfully be limited.
        </p>
      </LegalSection>

      <LegalSection id="changes" title="Changes to these terms" index={11}>
        <p>
          We may revise these terms when the site or applicable law changes. The
          updated version will be published on this page with a new effective
          date. Continued use of the site after publication means you accept the
          revised terms.
        </p>
      </LegalSection>

      <LegalSection id="law" title="Governing law" index={12}>
        <p>
          These terms are governed by the laws of{" "}
          {legalInfo.jurisdiction}, without regard to conflict-of-law rules.
          Disputes will be handled by the courts of {legalInfo.jurisdiction},
          unless applicable law requires a different forum.
        </p>
        <p>
          If any provision is found unenforceable, the remaining provisions
          continue in effect.
        </p>
      </LegalSection>

      <LegalSection id="contact" title="Contact" index={13}>
        <p>
          Questions about these terms can be raised through the{" "}
          <a
            href={legalInfo.githubOrgUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-ink underline decoration-2 underline-offset-4"
          >
            {legalInfo.githubHandle} GitHub organization
          </a>{" "}
          or in the{" "}
          <a
            href={legalInfo.issues}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-ink underline decoration-2 underline-offset-4"
          >
            Sero UI issue tracker
          </a>
          . Do not include personal or sensitive information in a public issue.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
