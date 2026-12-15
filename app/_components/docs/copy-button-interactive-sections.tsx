"use client";

import { useState } from "react";
import { CopyButtonShowcase } from "./copy-button-showcase";
import { CopyButtonUsageDemo } from "./copy-button-usage-demo";

export function CopyButtonInteractiveSections() {
  const [motion, setMotion] = useState(true);

  return (
    <>
      <section id="preview" className="scroll-mt-24 space-y-4">
        <h2 className="text-2xl font-black tracking-tight text-ink">Preview</h2>
        <CopyButtonShowcase motion={motion} onMotionChange={setMotion} />
      </section>

      <section id="usage" className="scroll-mt-24 space-y-4">
        <h2 className="text-2xl font-black tracking-tight text-ink">Usage</h2>
        <CopyButtonUsageDemo motion={motion} />
      </section>
    </>
  );
}
