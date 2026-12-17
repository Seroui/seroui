"use client";

import { MotionConfig, motion as fm } from "motion/react";

const cards = [
  {
    file: "sero.config.json",
    bg: "bg-sky-200",
    desc: "Stores your chosen script, font family, Lanka Brutal preset, starter pack, and Sinhala line-height tokens.",
  },
  {
    file: ".sero/agent-guide.json",
    bg: "bg-emerald-200",
    desc: "Gives OpenCode, Claude Code, Gemini CLI, Codex, and Cursor instant context on your Sero UI setup.",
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
            <p className="font-mono text-xs font-black uppercase">{card.file}</p>
            <p className="mt-1 text-xs font-bold text-ink/80">{card.desc}</p>
          </fm.div>
        ))}
      </div>
    </MotionConfig>
  );
}
