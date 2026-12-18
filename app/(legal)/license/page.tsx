import type { Metadata } from "next";
import { LegalPage } from "../../_components/legal/legal-page";
import {
  LegalCallout,
  LegalSection,
  LegalTable,
} from "../../_components/legal/legal-section";
import { legalInfo } from "../../_lib/legal";

export const metadata: Metadata = {
  title: "License",
  description:
    "Sero UI licensing: MIT for source code, CC BY 4.0 for documentation, and separate terms for fonts, dependencies, and project branding.",
};

const toc = [
  { id: "code", label: "Source code" },
  { id: "docs", label: "Documentation" },
  { id: "dependencies", label: "Fonts and dependencies" },
  { id: "trademarks", label: "Branding" },
  { id: "mit-text", label: "MIT text" },
  { id: "questions", label: "Questions" },
];

export default function LicensePage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="License"
      breadcrumb="Sero UI project"
      updated={legalInfo.lastUpdated}
      intro="Sero UI uses a permissive code licence and a separate documentation licence. This page explains what each one covers."
      toc={toc}
    >
      <LegalSection id="code" title="Source code" index={1}>
        <p>
          Sero UI source code is licensed under the{" "}
          <strong className="font-bold text-ink">MIT License</strong>. You can
          use, copy, modify, merge, publish, distribute, sublicense, and sell
          copies of the code, provided you include the copyright notice and
          permission notice in substantial portions of the software.
        </p>
        <LegalCallout>
          The full licence text is in the{" "}
          <a
            href={`${legalInfo.repository}/blob/main/LICENSE`}
            className="font-bold text-ink underline decoration-2 underline-offset-4"
          >
            LICENSE file
          </a>{" "}
          at the root of the repository.
        </LegalCallout>
      </LegalSection>

      <LegalSection id="docs" title="Documentation" index={2}>
        <p>
          Documentation prose, examples, and diagrams on this site are licensed
          under{" "}
          <strong className="font-bold text-ink">
            Creative Commons Attribution 4.0 International (CC BY 4.0)
          </strong>
          , unless a page or file says otherwise.
        </p>
        <p>
          You may share and adapt the documentation for any purpose if you give
          appropriate credit, link to the licence, and indicate whether you made
          changes. Code snippets inside documentation may also be used under the
          MIT licence.
        </p>
      </LegalSection>

      <LegalSection id="dependencies" title="Fonts and dependencies" index={3}>
        <p>
          Sero UI depends on third-party packages, fonts, icons, and tools. Each
          one remains under its own licence. The project&apos;s open-source
          licences do not replace those terms.
        </p>
        <LegalTable
          head={["Material", "Licence"]}
          rows={[
            ["Sero UI source code", "MIT"],
            ["Documentation prose and examples", "CC BY 4.0"],
            ["Third-party npm dependencies", "Their respective licences"],
            ["Fonts and icon sets", "Their respective licences"],
            ["Sero UI and Vertexcore AI branding", "Not granted by MIT or CC BY"],
          ]}
        />
      </LegalSection>

      <LegalSection id="trademarks" title="Branding" index={4}>
        <p>
          The MIT licence and CC BY 4.0 licence do not grant permission to use the
          Sero UI or Vertexcore AI names, logos, or visual identity in a way that
          suggests endorsement, partnership, or official status.
        </p>
        <p>
          Accurate, non-misleading references such as &quot;built with Sero
          UI&quot; are fine. If you need to use the marks in a product name,
          event, or commercial promotion, contact us first.
        </p>
      </LegalSection>

      <LegalSection id="mit-text" title="MIT License text" index={5}>
        <pre className="overflow-x-auto border-2 border-ink bg-[#141414] p-4 font-mono text-[12px] leading-relaxed text-paper/85 shadow-[4px_4px_0_0_#0a0a0a]">
          <code>{`MIT License

Copyright (c) 2026 Vertexcore AI

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.`}</code>
        </pre>
      </LegalSection>

      <LegalSection id="questions" title="Questions" index={6}>
        <p>
          Licensing questions can be raised through the{" "}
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
          .
        </p>
        <p>
          Security reports should use{" "}
          <a
            href={`${legalInfo.repository}/security/advisories/new`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-ink underline decoration-2 underline-offset-4"
          >
            GitHub security advisories
          </a>
          . Sero UI does not publish an email address.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
