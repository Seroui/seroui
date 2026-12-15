"use client";

import { useEffect, useState } from "react";

type NavItem = { label: string; href?: string; soon?: boolean };
type NavGroup = { title: string; items: NavItem[] };

const navGroups: NavGroup[] = [
  {
    title: "Getting Started",
    items: [
      { label: "Introduction", href: "#top" },
      { label: "Installation", href: "#install" },
      { label: "CLI (init)", href: "#install" },
      { label: "Changelog", soon: true },
    ],
  },
  {
    title: "AI Agents",
    items: [
      { label: "Agent Setup", href: "#agents" },
      { label: "Skill File", href: "#agents" },
      { label: "llms.txt", href: "#agents" },
    ],
  },
  {
    title: "Theming & Motion",
    items: [
      { label: "Design Tokens", href: "#themes" },
      { label: "Bold vs Clean", href: "#themes" },
      { label: "Motion Guidelines", href: "#components" },
    ],
  },
  {
    title: "Components",
    items: [
      { label: "Actions", href: "#components" },
      { label: "Navigation", href: "#components" },
      { label: "Cards & Layout", href: "#components" },
      { label: "Feedback", href: "#components" },
      { label: "Animations", href: "#components" },
    ],
  },
  {
    title: "Sinhala & Localization",
    items: [
      { label: "Sinhala Typography", href: "#sinhala" },
      { label: "Singlish Input", href: "#sinhala" },
      { label: "NIC & Phone", href: "#sinhala" },
      { label: "LKR Currency", href: "#sinhala" },
      { label: "Lang Switcher", href: "#sinhala" },
    ],
  },
];

function NavItemLink({ item, onNavigate }: { item: NavItem; onNavigate?: () => void }) {
  if (!item.href) {
    return (
      <span className="flex items-center justify-between gap-2 border-l-2 border-ink/15 px-3 py-2 text-[15px] font-medium text-muted">
        {item.label}
        <span className="border border-ink/30 px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest">
          soon
        </span>
      </span>
    );
  }

  return (
    <a
      href={item.href}
      onClick={onNavigate}
      className="flex items-center gap-2.5 border-l-2 border-ink/15 px-3 py-2 text-[15px] font-semibold transition hover:border-ink hover:bg-white"
    >
      <span
        aria-hidden
        className="h-2 w-2 shrink-0 border border-ink bg-saffron"
      />
      {item.label}
    </a>
  );
}

function SidebarPanel({
  onNavigate,
  onClose,
}: {
  onNavigate?: () => void;
  onClose?: () => void;
}) {
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({});

  function toggleGroup(title: string) {
    setOpenGroups((prev) => ({ ...prev, [title]: !prev[title] }));
  }

  return (
    <div className="flex h-full flex-col bg-paper">
      <div className="flex items-start justify-between border-b-2 border-ink/10 p-5 pb-4">
        <a href="#top" onClick={onNavigate} className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center border-2 border-ink bg-saffron text-lg font-black shadow-[3px_3px_0_0_#0a0a0a]">
            S
          </span>
          <span className="text-lg font-black tracking-tight">Sero UI</span>
        </a>
        {onClose ? (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="grid h-8 w-8 place-items-center border-2 border-ink bg-white font-black shadow-[2px_2px_0_0_#0a0a0a] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
          >
            ✕
          </button>
        ) : (
          <span className="mt-1 border-2 border-ink bg-lime px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase">
            v0.1.0
          </span>
        )}
      </div>

      <nav
        aria-label="Docs"
        className="no-scrollbar flex-1 space-y-2 overflow-y-auto px-3 py-4"
      >
        {navGroups.map((group) => {
          const isOpen = !!openGroups[group.title];
          const groupId = `nav-${group.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

          return (
            <div key={group.title}>
              <button
                type="button"
                onClick={() => toggleGroup(group.title)}
                aria-expanded={isOpen}
                aria-controls={groupId}
                className="flex w-full items-center justify-between gap-2 border-b-2 border-ink px-2 py-2 text-left text-sm font-bold tracking-tight transition hover:text-muted"
              >
                <span>{group.title}</span>
                <span
                  aria-hidden
                  className={`grid h-5 w-5 shrink-0 place-items-center border-2 border-ink text-[13px] leading-none ${
                    isOpen ? "bg-saffron" : "bg-white"
                  }`}
                >
                  {isOpen ? "−" : "+"}
                </span>
              </button>
              {isOpen && (
                <div id={groupId} className="mt-1 flex flex-col">
                  {group.items.map((item) => (
                    <NavItemLink key={item.label} item={item} onNavigate={onNavigate} />
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </nav>
    </div>
  );
}

export function Sidebar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      {/* Small screens: compact bar with the menu button */}
      <div className="sticky top-0 z-50 flex items-center justify-between border-b-4 border-ink bg-paper/95 px-4 py-3 backdrop-blur lg:hidden">
        <a href="#top" className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center border-2 border-ink bg-saffron font-black shadow-[2px_2px_0_0_#0a0a0a]">
            S
          </span>
          <span className="font-black tracking-tight">Sero UI</span>
        </a>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          aria-expanded={open}
          className="flex items-center gap-2 border-2 border-ink bg-white px-3 py-1.5 text-xs font-black uppercase tracking-widest shadow-[3px_3px_0_0_#0a0a0a] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none"
        >
          Menu
          <span aria-hidden className="flex flex-col gap-0.5">
            <span className="block h-0.5 w-4 bg-ink" />
            <span className="block h-0.5 w-4 bg-ink" />
            <span className="block h-0.5 w-4 bg-ink" />
          </span>
        </button>
      </div>

      {/* Small screens: slide-in drawer */}
      {open && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="absolute inset-0 h-full w-full bg-ink/60"
          />
          <div className="absolute inset-y-0 left-0 w-72 max-w-[85%] border-r-4 border-ink shadow-[8px_0_0_0_#0a0a0a]">
            <SidebarPanel onNavigate={() => setOpen(false)} onClose={() => setOpen(false)} />
          </div>
        </div>
      )}

      {/* Large screens: fixed sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-72 border-r-4 border-ink lg:block">
        <SidebarPanel />
      </aside>
    </>
  );
}
