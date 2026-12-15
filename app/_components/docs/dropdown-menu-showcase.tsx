"use client";

import { useState } from "react";
import {
  Check,
  ChevronDown,
  Copy,
  LogOut,
  Pencil,
  Settings,
  Trash2,
  User,
} from "lucide-react";

export function DropdownMenuShowcase({
  motion,
  onMotionChange,
}: {
  motion: boolean;
  onMotionChange: (m: boolean) => void;
}) {
  const [basicOpen, setBasicOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [checkOpen, setCheckOpen] = useState(false);
  const [cols, setCols] = useState<string[]>(["Status", "Amount"]);
  const [sortBy, setSortBy] = useState("Newest");

  const toggleCol = (c: string) =>
    setCols((prev) =>
      prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c],
    );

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

      <div className="flex flex-wrap items-start gap-8 p-6 pb-24">
        {/* Basic + Icons + Shortcuts */}
        <div className="relative">
          <p className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
            Icon + Shortcut Menu
          </p>
          <button
            type="button"
            aria-haspopup="menu"
            aria-expanded={basicOpen}
            onClick={() => setBasicOpen((o) => !o)}
            className={`inline-flex items-center gap-2 border-2 border-ink bg-saffron px-4 py-2 text-sm font-bold text-ink shadow-[3px_3px_0_0_#0a0a0a] ${motionCls}`}
          >
            Actions
            <ChevronDown
              className={`h-4 w-4 ${motion ? "transition-transform" : ""} ${
                basicOpen ? "rotate-180" : ""
              }`}
            />
          </button>
          {basicOpen && (
            <div
              role="menu"
              className="absolute left-0 z-20 mt-2 w-52 border-2 border-ink bg-white py-1 shadow-[4px_4px_0_0_#0a0a0a]"
            >
              {[
                { label: "Edit", icon: <Pencil className="h-4 w-4" />, shortcut: "Ctrl+E" },
                { label: "Duplicate", icon: <Copy className="h-4 w-4" />, shortcut: "Ctrl+D" },
              ].map((item) => (
                <button
                  key={item.label}
                  type="button"
                  role="menuitem"
                  onClick={() => setBasicOpen(false)}
                  className="flex w-full items-center justify-between px-3 py-2 text-left text-sm font-bold hover:bg-sky-200"
                >
                  <span className="flex items-center gap-2">
                    {item.icon}
                    {item.label}
                  </span>
                  <span className="font-mono text-[11px] text-ink/60">
                    {item.shortcut}
                  </span>
                </button>
              ))}
              <div className="my-1 border-t-2 border-ink/15" />
              <button
                type="button"
                role="menuitem"
                onClick={() => setBasicOpen(false)}
                className="flex w-full items-center justify-between px-3 py-2 text-left text-sm font-bold text-red-600 hover:bg-rose-100"
              >
                <span className="flex items-center gap-2">
                  <Trash2 className="h-4 w-4" />
                  Delete
                </span>
                <span className="font-mono text-[11px] text-red-500">Del</span>
              </button>
            </div>
          )}
        </div>

        {/* User Menu */}
        <div className="relative">
          <p className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
            User Menu
          </p>
          <button
            type="button"
            aria-haspopup="menu"
            aria-expanded={userOpen}
            onClick={() => setUserOpen((o) => !o)}
            className={`inline-flex items-center gap-2 border-2 border-ink bg-sky-300 px-3 py-2 text-sm font-bold text-ink shadow-[3px_3px_0_0_#0a0a0a] ${motionCls}`}
          >
            <span className="grid h-6 w-6 place-items-center border border-ink bg-white text-xs font-black">
              K
            </span>
            Kasun
            <ChevronDown className="h-4 w-4" />
          </button>
          {userOpen && (
            <div
              role="menu"
              className="absolute left-0 z-20 mt-2 w-44 border-2 border-ink bg-white py-1 shadow-[4px_4px_0_0_#0a0a0a]"
            >
              <button
                type="button"
                role="menuitem"
                onClick={() => setUserOpen(false)}
                className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm font-bold hover:bg-paper"
              >
                <User className="h-4 w-4" /> Profile
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={() => setUserOpen(false)}
                className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm font-bold hover:bg-paper"
              >
                <Settings className="h-4 w-4" /> Settings
              </button>
              <div className="my-1 border-t-2 border-ink/15" />
              <button
                type="button"
                role="menuitem"
                onClick={() => setUserOpen(false)}
                className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm font-bold text-red-600 hover:bg-rose-100"
              >
                <LogOut className="h-4 w-4" /> Logout
              </button>
            </div>
          )}
        </div>

        {/* Checkbox + Radio Menu */}
        <div className="relative">
          <p className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
            Checkbox &amp; Radio
          </p>
          <button
            type="button"
            aria-haspopup="menu"
            aria-expanded={checkOpen}
            onClick={() => setCheckOpen((o) => !o)}
            className={`inline-flex items-center gap-2 border-2 border-ink bg-violet-300 px-4 py-2 text-sm font-bold text-ink shadow-[3px_3px_0_0_#0a0a0a] ${motionCls}`}
          >
            View ({cols.length})
            <ChevronDown className="h-4 w-4" />
          </button>
          {checkOpen && (
            <div
              role="menu"
              className="absolute left-0 z-20 mt-2 w-48 border-2 border-ink bg-white py-1 shadow-[4px_4px_0_0_#0a0a0a]"
            >
              <p className="px-3 py-1 font-mono text-[10px] font-bold uppercase text-ink/50">
                Columns
              </p>
              {["Status", "Amount", "Date"].map((c) => {
                const checked = cols.includes(c);
                return (
                  <button
                    key={c}
                    type="button"
                    role="menuitemcheckbox"
                    aria-checked={checked}
                    onClick={() => toggleCol(c)}
                    className="flex w-full items-center justify-between px-3 py-1.5 text-left text-sm font-bold hover:bg-paper"
                  >
                    {c}
                    {checked && <Check className="h-4 w-4" />}
                  </button>
                );
              })}
              <div className="my-1 border-t-2 border-ink/15" />
              <p className="px-3 py-1 font-mono text-[10px] font-bold uppercase text-ink/50">
                Sort By
              </p>
              {["Newest", "Oldest"].map((s) => (
                <button
                  key={s}
                  type="button"
                  role="menuitemradio"
                  aria-checked={sortBy === s}
                  onClick={() => setSortBy(s)}
                  className="flex w-full items-center justify-between px-3 py-1.5 text-left text-sm font-bold hover:bg-paper"
                >
                  {s}
                  {sortBy === s && (
                    <span className="h-2 w-2 rounded-full bg-ink" />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
