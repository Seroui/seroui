"use client";

import { useState } from "react";
import { ToggleShowcase } from "./toggle-showcase";
import { ToggleUsageDemo } from "./toggle-usage-demo";

export function ToggleInteractiveSections() {
  const [motion, setMotion] = useState(true);

  return (
    <>
      <section id="preview" className="scroll-mt-24 space-y-4">
        <h2 className="text-2xl font-black tracking-tight text-ink">Preview</h2>
        <ToggleShowcase motion={motion} onMotionChange={setMotion} />
      </section>

      <section id="usage" className="scroll-mt-24 space-y-4">
        <h2 className="text-2xl font-black tracking-tight text-ink">Usage</h2>
        <ToggleUsageDemo motion={motion} />
      </section>
    </>
  );
}
