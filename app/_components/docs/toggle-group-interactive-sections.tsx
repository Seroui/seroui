"use client";

import { ComponentPreview, PreviewThemeProvider } from "./preview-theme";
import { useState } from "react";
import { ToggleGroupShowcase } from "./toggle-group-showcase";
import { ToggleGroupUsageDemo } from "./toggle-group-usage-demo";

export function ToggleGroupInteractiveSections() {
  const [motion, setMotion] = useState(true);

  return (
    <PreviewThemeProvider>
      <section id="preview" className="scroll-mt-24 space-y-4">
        <h2 className="text-2xl font-black tracking-tight text-ink">Preview</h2>
        <ComponentPreview>
          <ToggleGroupShowcase motion={motion} onMotionChange={setMotion} />
        </ComponentPreview>
      </section>

      <section id="usage" className="scroll-mt-24 space-y-4">
        <h2 className="text-2xl font-black tracking-tight text-ink">Usage</h2>
        <ToggleGroupUsageDemo motion={motion} />
      </section>
    </PreviewThemeProvider>
  );
}
