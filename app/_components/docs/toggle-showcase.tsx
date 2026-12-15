"use client";

import { useState } from "react";
import { Bold, Bookmark, Heart, Lock, Moon, Sun, Unlock, Volume2, VolumeX } from "lucide-react";

export function ToggleShowcase({
  motion,
  onMotionChange,
}: {
  motion: boolean;
  onMotionChange: (m: boolean) => void;
}) {
  const [boldOn, setBoldOn] = useState(true);
  const [subscribed, setSubscribed] = useState(false);
  const [fav, setFav] = useState(false);
  const [dark, setDark] = useState(false);
  const [muted, setMuted] = useState(false);
  const [locked, setLocked] = useState(true);

  const motionCls = motion ? "transition duration-150" : "transition-none";

  return (
    <div className="border-2 border-ink bg-white shadow-[4px_4px_0_0_#0a0a0a]">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-ink/15 bg-paper px-4 py-3">
        <span className="font-mono text-xs font-bold uppercase tracking-widest text-ink/70">
          Interactive Preview
        </span>
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-ink/70">
            Motion
          </span>
          <div className="flex border-2 border-ink bg-white">
            {[
              { label: "On", value: true },
              { label: "Off", value: false },
            ].map((opt) => (
              <button
                key={opt.label}
                type="button"
                onClick={() => onMotionChange(opt.value)}
                className={`px-3 py-1 font-mono text-xs font-bold uppercase transition ${
                  motion === opt.value
                    ? "bg-saffron text-ink"
                    : "text-ink/70 hover:text-ink"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-6 p-6">
        {/* Icon toggle */}
        <div>
          <p className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
            Icon Toggle
          </p>
          <button
            type="button"
            aria-label="Toggle bold"
            aria-pressed={boldOn}
            onClick={() => setBoldOn((v) => !v)}
            className={`grid h-10 w-10 place-items-center border-2 border-ink ${motionCls} ${
              boldOn
                ? "translate-x-[2px] translate-y-[2px] bg-saffron text-ink shadow-none"
                : "bg-white text-ink shadow-[3px_3px_0_0_#0a0a0a] hover:bg-paper"
            }`}
          >
            <Bold className="h-4 w-4" />
          </button>
        </div>

        {/* Text toggle */}
        <div>
          <p className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
            Text Toggle
          </p>
          <button
            type="button"
            aria-pressed={subscribed}
            onClick={() => setSubscribed((v) => !v)}
            className={`border-2 border-ink px-4 py-2 text-sm font-bold ${motionCls} ${
              subscribed
                ? "translate-x-[2px] translate-y-[2px] bg-emerald-300 text-ink shadow-none"
                : "bg-white text-ink shadow-[3px_3px_0_0_#0a0a0a] hover:bg-sky-200"
            }`}
          >
            {subscribed ? "Subscribed" : "Subscribe"}
          </button>
        </div>

        {/* Favourite toggle */}
        <div>
          <p className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
            Favourite
          </p>
          <button
            type="button"
            aria-label="Favourite"
            aria-pressed={fav}
            onClick={() => setFav((v) => !v)}
            className={`inline-flex items-center gap-2 border-2 border-ink px-3.5 py-2 text-sm font-bold ${motionCls} ${
              fav
                ? "translate-x-[2px] translate-y-[2px] bg-rose-300 text-ink shadow-none"
                : "bg-white text-ink shadow-[3px_3px_0_0_#0a0a0a] hover:bg-rose-100"
            }`}
          >
            <Heart
              className={`h-4 w-4 ${fav ? "fill-red-600 text-red-600" : ""} ${
                motion && fav ? "scale-110" : ""
              }`}
            />
            Save
          </button>
        </div>

        {/* Theme toggle */}
        <div>
          <p className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
            Theme
          </p>
          <button
            type="button"
            aria-label="Toggle dark mode"
            aria-pressed={dark}
            onClick={() => setDark((v) => !v)}
            className={`grid h-10 w-10 place-items-center border-2 border-ink ${motionCls} ${
              dark
                ? "translate-x-[2px] translate-y-[2px] bg-violet-300 text-ink shadow-none"
                : "bg-amber-300 text-ink shadow-[3px_3px_0_0_#0a0a0a]"
            }`}
          >
            {dark ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>
        </div>

        {/* Mute & Lock */}
        <div>
          <p className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
            Mute &amp; Lock
          </p>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              aria-label="Mute audio"
              aria-pressed={muted}
              onClick={() => setMuted((v) => !v)}
              className={`grid h-10 w-10 place-items-center border-2 border-ink ${motionCls} ${
                muted
                  ? "translate-x-[2px] translate-y-[2px] bg-rose-200 shadow-none"
                  : "bg-white shadow-[3px_3px_0_0_#0a0a0a]"
              }`}
            >
              {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>
            <button
              type="button"
              aria-label="Toggle lock"
              aria-pressed={locked}
              onClick={() => setLocked((v) => !v)}
              className={`grid h-10 w-10 place-items-center border-2 border-ink ${motionCls} ${
                locked
                  ? "translate-x-[2px] translate-y-[2px] bg-sky-300 shadow-none"
                  : "bg-white shadow-[3px_3px_0_0_#0a0a0a]"
              }`}
            >
              {locked ? <Lock className="h-4 w-4" /> : <Unlock className="h-4 w-4" />}
            </button>
            <button
              type="button"
              aria-label="Bookmark"
              aria-pressed={false}
              className={`grid h-10 w-10 place-items-center border-2 border-ink bg-white shadow-[3px_3px_0_0_#0a0a0a] ${motionCls}`}
            >
              <Bookmark className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
