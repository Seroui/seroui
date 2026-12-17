"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

type LegalSectionProps = {
  id: string;
  title: string;
  index: number;
  children: ReactNode;
};

export function LegalSection({ id, title, index, children }: LegalSectionProps) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="scroll-mt-24"
    >
      <div className="flex items-baseline gap-3">
        <span className="font-mono text-[10px] font-black tracking-widest text-ink/35">
          {String(index).padStart(2, "0")}
        </span>
        <h2 className="text-2xl font-black tracking-tight text-ink">{title}</h2>
      </div>
      <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-muted">
        {children}
      </div>
    </motion.section>
  );
}

export function LegalCallout({ children }: { children: ReactNode }) {
  return (
    <motion.aside
      initial={{ opacity: 0, x: -10 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="border-l-4 border-saffron bg-white px-4 py-3 text-sm leading-relaxed text-muted"
    >
      {children}
    </motion.aside>
  );
}

export function LegalTable({
  head,
  rows,
}: {
  head: string[];
  rows: ReactNode[][];
}) {
  return (
    <div className="overflow-x-auto border-2 border-ink bg-white shadow-[4px_4px_0_0_#0a0a0a]">
      <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
        <thead>
          <tr className="border-b-2 border-ink bg-paper font-mono text-[10px] uppercase tracking-wider">
            {head.map((cell) => (
              <th key={cell} className="px-4 py-3 font-bold">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-ink/15">
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((cell, cellIndex) => (
                <td
                  key={cellIndex}
                  className={`px-4 py-3 align-top ${
                    cellIndex === 0 ? "font-bold text-ink" : "text-ink/75"
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
