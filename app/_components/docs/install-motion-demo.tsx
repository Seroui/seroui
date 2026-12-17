"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion as fm } from "motion/react";

const ASCII_LOGO = `  ___  ___ _ __ ___        _   _(_)
 / __|/ _ \\ '__/ _ \\ _____| | | | |
 \\__ \\  __/ | | (_) |_____| |_| | |
 |___/\\___|_|  \\___/       \\__,_|_|`;

const AGENTS = [
  "OpenCode",
  "Claude Code",
  "Freebuff",
  "Gemini CLI",
  "Codex",
  "Cursor",
];

const TOTAL_STEPS = 8;

export function InstallMotionDemo() {
  const [step, setStep] = useState(0);
  const [typedChars, setTypedChars] = useState(0);
  const [cursorTick, setCursorTick] = useState(0);
  const termRef = useRef<HTMLDivElement>(null);

  const cmd = "npx sero-ui init";

  // Typewriter effect for step 0
  useEffect(() => {
    if (step !== 0) return;
    if (typedChars < cmd.length) {
      const t = setTimeout(() => setTypedChars((c) => c + 1), 65);
      return () => clearTimeout(t);
    }
    const next = setTimeout(() => setStep(1), 450);
    return () => clearTimeout(next);
  }, [step, typedChars]);

  // Animate cursor movement inside active dropdown steps (2..6)
  useEffect(() => {
    if (step < 2 || step > 6) {
      setCursorTick(0);
      return;
    }
    setCursorTick(0);
    const t1 = setTimeout(() => setCursorTick(1), 420);
    const t2 = setTimeout(() => setCursorTick(2), 840);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [step]);

  // Auto-advance steps 1..8 and loop continuously
  useEffect(() => {
    if (step === 0) return;
    if (step >= TOTAL_STEPS) {
      const loopTimer = setTimeout(() => {
        setTypedChars(0);
        setStep(0);
      }, 2600);
      return () => clearTimeout(loopTimer);
    }
    const delay = step >= 2 && step <= 6 ? 1500 : 1200;
    const t = setTimeout(() => setStep((s) => s + 1), delay);
    return () => clearTimeout(t);
  }, [step]);

  // Auto-scroll terminal to bottom as new steps appear
  useEffect(() => {
    const el = termRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [step, typedChars, cursorTick]);

  return (
    <div className="border-2 border-ink bg-white shadow-[6px_6px_0_0_#0a0a0a]">
      {/* Window Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-ink bg-paper px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full border border-ink bg-rose-400" />
          <span className="h-3 w-3 rounded-full border border-ink bg-amber-300" />
          <span className="h-3 w-3 rounded-full border border-ink bg-emerald-400" />
          <span className="ml-2 font-mono text-xs font-bold text-ink/70">
            terminal — sero-ui init
          </span>
        </div>
      </div>

      {/* Scrollable Fixed-Height Terminal Body */}
      <div
        ref={termRef}
        className="h-[340px] overflow-hidden bg-[#0d0d0d] p-5 font-mono text-xs leading-relaxed text-[#e5e5e5] sm:text-[13px]"
      >
        {/* Command line */}
        <div className="flex items-center gap-2">
          <span className="font-bold text-emerald-400">$</span>
          <span className="text-white">
            {step === 0 ? cmd.slice(0, typedChars) : cmd}
          </span>
          {step === 0 && (
            <span className="inline-block h-4 w-2 animate-pulse bg-amber-400" />
          )}
        </div>

        <AnimatePresence>
          {step >= 1 && (
            <fm.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-3 space-y-2.5"
            >
              {/* ASCII Banner */}
              <pre className="overflow-x-auto text-[10px] leading-tight text-amber-400 sm:text-xs">
                {ASCII_LOGO}
              </pre>
              <p className="text-white">
                <span className="text-neutral-500">┌  </span>
                Welcome to Sero UI — Lanka Brutal Installer
              </p>

              {/* Step 2: Agents */}
              {step === 2 ? (
                <fm.div initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}>
                  <p className="text-cyan-400">
                    ◆  <span className="text-white">Which coding agents do you use? (space = select, enter = next)</span>
                  </p>
                  <div className="ml-2 mt-1 space-y-0.5 border-l border-cyan-500/60 pl-3">
                    {AGENTS.map((ag, i) => {
                      const focused = cursorTick === i;
                      const checked = (i === 0 && cursorTick >= 1) || (i === 1 && cursorTick >= 2);
                      return (
                        <div
                          key={ag}
                          className={focused ? "font-bold text-cyan-300" : checked ? "text-emerald-300" : "text-neutral-400"}
                        >
                          {checked ? "◼ " : "◻ "}
                          {ag}
                        </div>
                      );
                    })}
                    <p className="pt-1 text-[11px] text-neutral-500">
                      ↑/↓ to navigate • Space: select • Enter: confirm
                    </p>
                  </div>
                </fm.div>
              ) : (
                step > 2 && (
                  <div>
                    <p><span className="text-emerald-400">◇  </span><span className="text-white">Which coding agents do you use?</span></p>
                    <p className="text-neutral-400">│  OpenCode</p>
                  </div>
                )
              )}

              {/* Step 3: Script group */}
              {step === 3 ? (
                <fm.div initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}>
                  <p className="text-cyan-400">
                    ◆  <span className="text-white">Choose a script group</span>
                  </p>
                  <div className="ml-2 mt-1 space-y-0.5 border-l border-cyan-500/60 pl-3">
                    {["Sinhala", "English", "Tamil"].map((sc, i) => {
                      const active = (cursorTick === 1 ? 1 : 0) === i;
                      return (
                        <div key={sc} className={active ? "font-bold text-white" : "text-neutral-400"}>
                          <span className={active ? "text-emerald-400" : ""}>{active ? "●" : "○"}</span> {sc}
                        </div>
                      );
                    })}
                    <p className="pt-1 text-[11px] text-neutral-500">↑/↓ to navigate • Enter: confirm</p>
                  </div>
                </fm.div>
              ) : (
                step > 3 && (
                  <div>
                    <p><span className="text-emerald-400">◇  </span><span className="text-white">Choose a script group</span></p>
                    <p className="text-neutral-400">│  Sinhala</p>
                  </div>
                )
              )}

              {/* Step 4: Font family */}
              {step === 4 ? (
                <fm.div initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}>
                  <p className="text-cyan-400">
                    ◆  <span className="text-white">Choose a font family (sinhala)</span>
                  </p>
                  <div className="ml-2 mt-1 space-y-0.5 border-l border-cyan-500/60 pl-3">
                    {[
                      { name: "Noto Sans", hint: "" },
                      { name: "Noto Serif", hint: " ('Noto Serif Sinhala', serif)" },
                      { name: "Gemunu Libre", hint: "" },
                      { name: "Abhaya Libre", hint: "" },
                      { name: "Yaldevi", hint: "" },
                    ].map((f, i) => {
                      const active = (cursorTick === 0 ? 0 : cursorTick === 1 ? 2 : 1) === i;
                      return (
                        <div key={f.name} className={active ? "font-bold text-white" : "text-neutral-400"}>
                          <span className={active ? "text-emerald-400" : ""}>{active ? "●" : "○"}</span> {f.name}
                          {active && f.hint && <span className="font-normal text-neutral-500">{f.hint}</span>}
                        </div>
                      );
                    })}
                    <div className="text-neutral-500">...</div>
                    <p className="pt-1 text-[11px] text-neutral-500">↑/↓ to navigate • Enter: confirm</p>
                  </div>
                </fm.div>
              ) : (
                step > 4 && (
                  <div>
                    <p><span className="text-emerald-400">◇  </span><span className="text-white">Choose a font family (sinhala)</span></p>
                    <p className="text-neutral-400">│  Noto Serif</p>
                  </div>
                )
              )}

              {/* Step 5: Visual style */}
              {step === 5 ? (
                <fm.div initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}>
                  <p className="text-cyan-400">
                    ◆  <span className="text-white">Choose default visual style</span>
                  </p>
                  <div className="ml-2 mt-1 space-y-0.5 border-l border-cyan-500/60 pl-3">
                    <div className="font-bold text-white"><span className="text-emerald-400">●</span> Lanka Brutal</div>
                    <div className="text-neutral-400">○ Clean Outline</div>
                    <div className="text-neutral-400">○ Soft Tinted</div>
                    <p className="pt-1 text-[11px] text-neutral-500">↑/↓ to navigate • Enter: confirm</p>
                  </div>
                </fm.div>
              ) : (
                step > 5 && (
                  <div>
                    <p><span className="text-emerald-400">◇  </span><span className="text-white">Choose default visual style</span></p>
                    <p className="text-neutral-400">│  Lanka Brutal</p>
                  </div>
                )
              )}

              {/* Step 6: Starter modules */}
              {step === 6 ? (
                <fm.div initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}>
                  <p className="text-cyan-400">
                    ◆  <span className="text-white">Choose starter modules to configure</span>
                  </p>
                  <div className="ml-2 mt-1 space-y-0.5 border-l border-cyan-500/60 pl-3">
                    <div className="font-bold text-white"><span className="text-emerald-400">●</span> Core + Feedback + Motion</div>
                    <div className="text-neutral-400">○ Cards &amp; Layouts Only</div>
                    <div className="text-neutral-400">○ Minimal Base Only</div>
                    <p className="pt-1 text-[11px] text-neutral-500">↑/↓ to navigate • Enter: confirm</p>
                  </div>
                </fm.div>
              ) : (
                step > 6 && (
                  <div>
                    <p><span className="text-emerald-400">◇  </span><span className="text-white">Choose starter modules to configure</span></p>
                    <p className="text-neutral-400">│  Core + Feedback + Motion</p>
                  </div>
                )
              )}

              {/* Step 7: Installation Plan Box */}
              {step >= 7 && (
                <fm.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
                  <div className="my-2 max-w-lg border border-neutral-600 p-3 text-[11px] text-neutral-300">
                    <p className="mb-1.5 font-bold text-amber-400">Installation Plan</p>
                    <p>Package Manager : npm</p>
                    <p>Script          : sinhala</p>
                    <p>Font Family     : Noto Serif (&apos;Noto Serif Sinhala&apos;, serif)</p>
                    <p>Style Preset    : brutal</p>
                    <p>Starter Pack    : core-feedback-motion</p>
                    <p>AI Agents       : opencode</p>
                  </div>
                </fm.div>
              )}

              {/* Step 8: Done */}
              {step >= 8 && (
                <fm.div
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-1 pb-2 pt-1"
                >
                  <p className="text-emerald-400">✓  Core &amp; font packages installed</p>
                  <p className="text-emerald-400">✓  Configuration &amp; agent files written</p>
                  <p className="pt-2 text-sm font-black">
                    <span className="bg-gradient-to-r from-rose-400 via-orange-400 to-amber-300 bg-clip-text text-transparent">
                      Sero UI is ready!
                    </span>
                  </p>
                </fm.div>
              )}
            </fm.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
