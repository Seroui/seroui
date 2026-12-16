"use client";

import { useState } from "react";
import { TabsShowcase } from "./tabs-showcase";
import { TabsUsageDemo } from "./tabs-usage-demo";

export function TabsInteractiveSections() {
  const [motion, setMotion] = useState(true);

  return (
    <>
      <section id="preview" className="scroll-mt-24 space-y-4">
        <h2 className="text-2xl font-black tracking-tight text-ink">Preview</h2>
        <TabsShowcase motion={motion} onMotionChange={setMotion} />
      </section>

      <section id="usage" className="scroll-mt-24 space-y-4">
        <h2 className="text-2xl font-black tracking-tight text-ink">Usage</h2>
        <TabsUsageDemo motion={motion} />
      </section>
    </>
  );
}
