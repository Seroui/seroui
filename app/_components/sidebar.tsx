"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navGroups, type NavItem } from "../_lib/docs/nav";
import { SiteSearch } from "./docs/site-search";

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 12 12"
      className={`h-3 w-3 shrink-0 transition-transform duration-200 ${open ? "rotate-90" : ""}`}
    >
      <path d="M4 2.5 L8.5 6 L4 9.5 Z" fill="currentColor" />
    </svg>
  );
}

function FolderIcon() {
  return (
    <svg aria-hidden viewBox="0 0 16 16" className="h-4 w-4 shrink-0">
      <path
        d="M1.5 3.5h4l1.5 1.5h7.5v8h-13z"
        fill="#ffb703"
        stroke="#0a0a0a"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FileIcon({ muted }: { muted?: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      className={`h-4 w-4 shrink-0 ${muted ? "opacity-50" : ""}`}
    >
      <path
        d="M3.5 1.5h6l3 3v10h-9z"
        fill="#fffdf5"
        stroke="#0a0a0a"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 1.5v3h3"
        fill="none"
        stroke="#0a0a0a"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Tick() {
  return (
    <span
      aria-hidden
      className="absolute left-0 top-1/2 w-2.5 border-t-2 border-ink/25"
    />
  );
}

function NavItemRow({
  item,
  active,
  onNavigate,
}: {
  item: NavItem;
  active?: boolean;
  onNavigate?: () => void;
}) {
  if (!item.href || item.status === "soon") {
    return (
      <span
        aria-disabled="true"
        title="Coming soon"
        className="relative flex items-center justify-between gap-2 py-1 pl-4 pr-2 text-[15px] font-medium text-muted"
      >
        <span className="flex min-w-0 items-center gap-2">
          <Tick />
          <FileIcon muted />
          <span className="truncate">{item.label}</span>
        </span>
      </span>
    );
  }

  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={`relative flex items-center gap-2 py-1 pl-4 pr-2 text-[15px] transition ${
        active
          ? "bg-ink/[0.06] font-bold text-ink"
          : "font-semibold text-ink/80 hover:bg-white hover:text-ink"
      }`}
    >
      <Tick />
      <FileIcon />
      <span className="truncate">{item.label}</span>
    </Link>
  );
}

function SidebarPanel({
  onNavigate,
  onClose,
}: {
  onNavigate?: () => void;
  onClose?: () => void;
}) {
  const pathname = usePathname();
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(navGroups.map((group) => [group.title, true])),
  );

  const [openSubGroups, setOpenSubGroups] = useState<Record<string, boolean>>(
    () => {
      const initial: Record<string, boolean> = {};
      for (const group of navGroups) {
        for (const item of group.items) {
          if (item.items && item.items.length > 0) {
            const key = `${group.title}:${item.label}`;
            initial[key] = item.items.some((sub) => sub.href === pathname);
          }
        }
      }
      return initial;
    },
  );

  function toggleGroup(title: string) {
    setOpenGroups((prev) => ({ ...prev, [title]: !prev[title] }));
  }

  function toggleSubGroup(key: string) {
    setOpenSubGroups((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  return (
    <div className="flex h-full flex-col bg-paper">
      <div className="flex items-start justify-between border-b-2 border-ink/10 p-5 pb-4">
        <Link
          href="/docs/introduction"
          onClick={onNavigate}
          className="flex items-center"
        >
          <SeroLogo />
        </Link>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="grid h-8 w-8 place-items-center border-2 border-ink bg-white font-black shadow-[2px_2px_0_0_#0a0a0a] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
          >
            ✕
          </button>
        )}
      </div>

      <nav
        aria-label="Docs"
        className="no-scrollbar flex-1 space-y-0.5 overflow-y-auto px-3 py-3"
      >
        {navGroups.map((group) => {
          const isOpen = openGroups[group.title] ?? true;
          const hasActive = group.items.some(
            (item) => item.href && item.href === pathname,
          );
          const groupId = `nav-${group.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

          return (
            <div key={group.title}>
              <button
                type="button"
                onClick={() => toggleGroup(group.title)}
                aria-expanded={isOpen}
                aria-controls={groupId}
                className={`flex w-full items-center gap-2 px-2 py-1 text-left text-sm tracking-tight transition hover:bg-white ${
                  hasActive ? "font-black text-ink" : "font-bold text-ink/85"
                }`}
              >
                <Chevron open={isOpen} />
                <FolderIcon />
                <span className="truncate">{group.title}</span>
              </button>

              <div
                className={`grid transition-[grid-template-rows] duration-200 ease-out ${
                  isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <div
                    id={groupId}
                    className="ml-[22px] flex flex-col border-l-2 border-ink/20 pb-1"
                  >
                    {group.items.map((item) => {
                      if (item.items && item.items.length > 0) {
                        const subKey = `${group.title}:${item.label}`;
                        const isSubOpen = !!openSubGroups[subKey];
                        const hasSubActive = item.items.some(
                          (sub) => sub.href === pathname,
                        );
                        return (
                          <div key={item.label}>
                            <button
                              type="button"
                              onClick={() => toggleSubGroup(subKey)}
                              aria-expanded={isSubOpen}
                              className={`relative flex w-full items-center gap-2 py-1 pl-4 pr-2 text-left text-[15px] tracking-tight transition hover:bg-white ${
                                hasSubActive
                                  ? "bg-ink/5 font-bold text-ink"
                                  : "font-medium text-ink/80"
                              }`}
                            >
                              <Tick />
                              <Chevron open={isSubOpen} />
                              <FolderIcon />
                              <span className="truncate">{item.label}</span>
                            </button>
                            <div
                              className={`grid transition-[grid-template-rows] duration-200 ease-out ${
                                isSubOpen
                                  ? "grid-rows-[1fr]"
                                  : "grid-rows-[0fr]"
                              }`}
                            >
                              <div className="overflow-hidden">
                                <div className="ml-[28px] flex flex-col border-l-2 border-ink/20 pb-1">
                                  {item.items.map((subItem) => (
                                    <NavItemRow
                                      key={subItem.label}
                                      item={subItem}
                                      active={
                                        !!subItem.href &&
                                        subItem.href === pathname
                                      }
                                      onNavigate={onNavigate}
                                    />
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      }

                      return (
                        <NavItemRow
                          key={item.label}
                          item={item}
                          active={!!item.href && item.href === pathname}
                          onNavigate={onNavigate}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </nav>
    </div>
  );
}

function SeroLogo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span
        className={
          compact
            ? "text-xl font-black tracking-tight text-ink"
            : "text-2xl font-black tracking-tight text-ink"
        }
      >
        Sero
      </span>
      <span
        className={
          compact
            ? "grid h-7 place-items-center border-2 border-ink bg-saffron px-1.5 text-sm font-black tracking-tight text-ink shadow-[2px_2px_0_0_#0a0a0a]"
            : "grid h-8 place-items-center border-2 border-ink bg-saffron px-2 text-base font-black tracking-tight text-ink shadow-[3px_3px_0_0_#0a0a0a]"
        }
      >
        UI
      </span>
    </span>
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

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <>
      {/* Small screens: compact bar with the menu button */}
      <div className="sticky top-0 z-50 flex items-center gap-2.5 border-b-4 border-ink bg-paper/95 px-4 py-3 backdrop-blur lg:hidden">
        <Link href="/docs/introduction" className="flex shrink-0 items-center">
          <SeroLogo compact />
        </Link>
        <div className="ml-auto min-w-0 max-w-sm flex-1">
          <SiteSearch className="w-full" />
        </div>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          aria-expanded={open}
          className="flex shrink-0 items-center gap-2 border-2 border-ink bg-white px-3 py-1.5 text-xs font-black uppercase tracking-widest shadow-[3px_3px_0_0_#0a0a0a] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none"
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
            <SidebarPanel
              onNavigate={() => setOpen(false)}
              onClose={() => setOpen(false)}
            />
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
