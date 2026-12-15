"use client";

import { useState } from "react";
import { LinkButtonShowcase } from "./link-button-showcase";
import { LinkButtonUsageDemo } from "./link-button-usage-demo";

export function LinkButtonInteractiveSections() {
  const [motion, setMotion] = useState(true);

  return (
    <>
      <section id="preview" className="scroll-mt-24 space-y-4">
        <h2 className="text-2xl font-black tracking-tight text-ink">Preview</h2>
        <LinkButtonShowcase motion={motion} onMotionChange={setMotion} />
      </section>

      <section id="usage" className="scroll-mt-24 space-y-4">
        <h2 className="text-2xl font-black tracking-tight text-ink">Usage</h2>
        <LinkButtonUsageDemo motion={motion} />
      </section>
    </>
  );
}
