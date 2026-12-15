"use client";

import { useState } from "react";
import { ToggleGroupShowcase } from "./toggle-group-showcase";
import { ToggleGroupUsageDemo } from "./toggle-group-usage-demo";

export function ToggleGroupInteractiveSections() {
  const [motion, setMotion] = useState(true);

  return (
    <>
      <section id="preview" className="scroll-mt-24 space-y-4">
        <h2 className="text-2xl font-black tracking-tight text-ink">Preview</h2>
        <ToggleGroupShowcase motion={motion} onMotionChange={setMotion} />
      </section>

      <section id="usage" className="scroll-mt-24 space-y-4">
        <h2 className="text-2xl font-black tracking-tight text-ink">Usage</h2>
        <ToggleGroupUsageDemo motion={motion} />
      </section>
    </>
  );
}
