"use client";

import { ComponentPreview, PreviewThemeProvider } from "./preview-theme";
import { useState } from "react";
import { ButtonShowcase } from "./button-showcase";
import { ButtonUsageDemo } from "./button-usage-demo";

export function ButtonsInteractiveSections() {
  const [motion, setMotion] = useState(true);
  const [loading, setLoading] = useState(false);

  const triggerLoading = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 1400);
  };

  return (
    <PreviewThemeProvider>
      <section id="preview" className="scroll-mt-24 space-y-4">
        <h2 className="text-2xl font-black tracking-tight text-ink">Preview</h2>
        <ComponentPreview>
          <ButtonShowcase
          motion={motion}
          onMotionChange={setMotion}
          loading={loading}
          onTriggerLoading={triggerLoading}
        />
        </ComponentPreview>
      </section>

      <section id="usage" className="scroll-mt-24 space-y-4">
        <h2 className="text-2xl font-black tracking-tight text-ink">Usage</h2>
        <ButtonUsageDemo motion={motion} />
      </section>
    </PreviewThemeProvider>
  );
}
