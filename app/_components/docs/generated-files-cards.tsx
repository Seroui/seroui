"use client";

import { MotionConfig, motion as fm } from "motion/react";

const cards = [
  {
    file: "sero.config.json",
    bg: "bg-sky-200",
    desc: "Stores your chosen script, font family, style preset, starter pack, agents, and accessibility settings.",
  },
  {
    file: ".sero/skills/sero-ui/SKILL.md",
    bg: "bg-saffron/70",
    desc: "The shared workflow and task router every selected agent reads, with focused references for themes, components, accessibility, motion, testing, and security.",
  },
  {
    file: "Native agent files",
    bg: "bg-emerald-200",
    desc: "Only for your selected agents: SKILL.md in each agent's discovery folder, or a Cursor rule, plus a managed pointer in AGENTS.md, CLAUDE.md, or GEMINI.md.",
  },
  {
    file: ".sero/install-manifest.json",
    bg: "bg-violet-200",
    desc: "Records installed files and checksums so later setup runs update untouched files and preserve your edits.",
  },
];

export function GeneratedFilesCards() {
  return (
    <MotionConfig reducedMotion="never">
      <div className="grid gap-4 sm:grid-cols-2">
        {cards.map((card, i) => (
          <fm.div
            key={card.file}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: "some" }}
            whileHover={{ y: -5, x: -2, boxShadow: "6px 6px 0px #0a0a0a" }}
            whileTap={{ y: 2, x: 2, boxShadow: "1px 1px 0px #0a0a0a" }}
            transition={{
              type: "spring",
              stiffness: 380,
              damping: 22,
              delay: i * 0.08,
            }}
            style={{ boxShadow: "4px 4px 0px #0a0a0a" }}
            className={`cursor-pointer border-2 border-ink ${card.bg} p-4`}
          >
            <p className="break-words font-mono text-xs font-black uppercase">{card.file}</p>
            <p className="mt-1 text-xs font-bold text-ink/80">{card.desc}</p>
          </fm.div>
        ))}
      </div>
    </MotionConfig>
  );
}
