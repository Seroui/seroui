"use client";

import { useState } from "react";
import { ButtonShowcase } from "./button-showcase";
import { ButtonUsageDemo } from "./button-usage-demo";

export function ButtonsInteractiveSections() {
  const [theme, setTheme] = useState<"bold" | "clean">("bold");
  const [motion, setMotion] = useState(true);
  const [loading, setLoading] = useState(false);

  const triggerLoading = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 1400);
  };

  return (
    <>
      <section id="preview" className="scroll-mt-24 space-y-4">
        <h2 className="text-2xl font-black tracking-tight text-ink">Preview</h2>
        <ButtonShowcase
          theme={theme}
          onThemeChange={setTheme}
          motion={motion}
          onMotionChange={setMotion}
          loading={loading}
          onTriggerLoading={triggerLoading}
        />
      </section>

      <section id="usage" className="scroll-mt-24 space-y-4">
        <h2 className="text-2xl font-black tracking-tight text-ink">Usage</h2>
        <ButtonUsageDemo theme={theme} motion={motion} />
      </section>
    </>
  );
}
