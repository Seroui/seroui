"use client";

import { ComponentPreview, PreviewThemeProvider } from "./preview-theme";
import { useState } from "react";
import { FabShowcase } from "./fab-showcase";
import { FabUsageDemo } from "./fab-usage-demo";

export function FabInteractiveSections() {
  const [motion, setMotion] = useState(true);

  return (
    <PreviewThemeProvider>
      <section id="preview" className="scroll-mt-24 space-y-4">
        <h2 className="text-2xl font-black tracking-tight text-ink">Preview</h2>
        <ComponentPreview>
          <FabShowcase motion={motion} onMotionChange={setMotion} />
        </ComponentPreview>
      </section>

      <section id="usage" className="scroll-mt-24 space-y-4">
        <h2 className="text-2xl font-black tracking-tight text-ink">Usage</h2>
        <FabUsageDemo motion={motion} />
      </section>
    </PreviewThemeProvider>
  );
}
