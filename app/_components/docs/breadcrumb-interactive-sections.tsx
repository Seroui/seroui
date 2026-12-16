"use client";

import { useState } from "react";
import { BreadcrumbShowcase } from "./breadcrumb-showcase";
import { BreadcrumbUsageDemo } from "./breadcrumb-usage-demo";

export function BreadcrumbInteractiveSections() {
  const [motion, setMotion] = useState(true);

  return (
    <>
      <section id="preview" className="scroll-mt-24 space-y-4">
        <h2 className="text-2xl font-black tracking-tight text-ink">Preview</h2>
        <BreadcrumbShowcase motion={motion} onMotionChange={setMotion} />
      </section>

      <section id="usage" className="scroll-mt-24 space-y-4">
        <h2 className="text-2xl font-black tracking-tight text-ink">Usage</h2>
        <BreadcrumbUsageDemo motion={motion} />
      </section>
    </>
  );
}
