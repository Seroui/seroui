"use client";

import { useState } from "react";
import { ButtonGroupShowcase } from "./button-group-showcase";
import { ButtonGroupUsageDemo } from "./button-group-usage-demo";

export function ButtonGroupsInteractiveSections() {
  const [motion, setMotion] = useState(true);

  return (
    <>
      <section id="preview" className="scroll-mt-24 space-y-4">
        <h2 className="text-2xl font-black tracking-tight text-ink">Preview</h2>
        <ButtonGroupShowcase motion={motion} onMotionChange={setMotion} />
      </section>

      <section id="usage" className="scroll-mt-24 space-y-4">
        <h2 className="text-2xl font-black tracking-tight text-ink">Usage</h2>
        <ButtonGroupUsageDemo motion={motion} />
      </section>
    </>
  );
}
