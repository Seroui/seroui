"use client";

import { useState } from "react";
import { NavbarShowcase } from "./navbar-showcase";
import { NavbarUsageDemo } from "./navbar-usage-demo";

export function NavbarInteractiveSections() {
  const [motion, setMotion] = useState(true);

  return (
    <>
      <section id="preview" className="scroll-mt-24 space-y-4">
        <h2 className="text-2xl font-black tracking-tight text-ink">Preview</h2>
        <NavbarShowcase motion={motion} onMotionChange={setMotion} />
      </section>

      <section id="usage" className="scroll-mt-24 space-y-4">
        <h2 className="text-2xl font-black tracking-tight text-ink">Usage</h2>
        <NavbarUsageDemo motion={motion} />
      </section>
    </>
  );
}
