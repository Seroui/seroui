"use client";

import { useState } from "react";
import { IconButtonShowcase } from "./icon-button-showcase";
import { IconButtonUsageDemo } from "./icon-button-usage-demo";

export function IconButtonsInteractiveSections() {
  const [motion, setMotion] = useState(true);

  return (
    <>
      <section id="preview" className="scroll-mt-24 space-y-4">
        <h2 className="text-2xl font-black tracking-tight text-ink">Preview</h2>
        <IconButtonShowcase motion={motion} onMotionChange={setMotion} />
      </section>

      <section id="usage" className="scroll-mt-24 space-y-4">
        <h2 className="text-2xl font-black tracking-tight text-ink">Usage</h2>
        <IconButtonUsageDemo motion={motion} />
      </section>
    </>
  );
}
