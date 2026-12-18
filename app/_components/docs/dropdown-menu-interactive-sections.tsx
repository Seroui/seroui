"use client";

import { ComponentPreview, PreviewThemeProvider } from "./preview-theme";
import { useState } from "react";
import { DropdownMenuShowcase } from "./dropdown-menu-showcase";
import { DropdownMenuUsageDemo } from "./dropdown-menu-usage-demo";

export function DropdownMenuInteractiveSections() {
  const [motion, setMotion] = useState(true);

  return (
    <PreviewThemeProvider>
      <section id="preview" className="scroll-mt-24 space-y-4">
        <h2 className="text-2xl font-black tracking-tight text-ink">Preview</h2>
        <ComponentPreview>
          <DropdownMenuShowcase motion={motion} onMotionChange={setMotion} />
        </ComponentPreview>
      </section>

      <section id="usage" className="scroll-mt-24 space-y-4">
        <h2 className="text-2xl font-black tracking-tight text-ink">Usage</h2>
        <DropdownMenuUsageDemo motion={motion} />
      </section>
    </PreviewThemeProvider>
  );
}
