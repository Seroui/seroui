"use client";

import { ComponentPreview, PreviewThemeProvider } from "./preview-theme";
import { useState } from "react";
import { BreadcrumbShowcase } from "./breadcrumb-showcase";
import { BreadcrumbUsageDemo } from "./breadcrumb-usage-demo";

export function BreadcrumbInteractiveSections() {
  const [motion, setMotion] = useState(true);

  return (
    <PreviewThemeProvider>
      <section id="preview" className="scroll-mt-24 space-y-4">
        <h2 className="text-2xl font-black tracking-tight text-ink">Preview</h2>
        <ComponentPreview>
          <BreadcrumbShowcase motion={motion} onMotionChange={setMotion} />
        </ComponentPreview>
      </section>

      <section id="usage" className="scroll-mt-24 space-y-4">
        <h2 className="text-2xl font-black tracking-tight text-ink">Usage</h2>
        <BreadcrumbUsageDemo motion={motion} />
      </section>
    </PreviewThemeProvider>
  );
}
