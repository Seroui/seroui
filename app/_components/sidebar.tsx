"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronRight, Menu, X } from "lucide-react";
import { navGroups, type NavItem } from "../_lib/docs/nav";
import { SiteSearch } from "./docs/site-search";

function NavItemRow({
  item,
  active,
  nested = false,
  onNavigate,
}: {
  item: NavItem;
  active?: boolean;
  nested?: boolean;
  onNavigate?: () => void;
}) {
  if (!item.href || item.status === "soon") {
    return (
      <span
        aria-disabled="true"
        title="Coming soon"
        className={`flex items-center justify-between gap-2 rounded-[3px] py-1.5 text-[13.5px] font-medium text-muted/65 ${
          nested ? "pl-3.5 pr-2" : "px-2.5"
        }`}
      >
        <span className="truncate">{item.label}</span>
        <span className="font-mono text-[9px] uppercase tracking-wider opacity-65">
          Soon
        </span>
      </span>
    );
  }

  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={`relative flex items-center justify-between gap-2 rounded-[3px] py-1.5 text-[13.5px] transition-colors ${
        nested ? "pl-3.5 pr-2" : "px-2.5"
      } ${
        active
          ? "bg-saffron/35 font-bold text-ink before:absolute before:bottom-1 before:left-0 before:top-1 before:w-[2.5px] before:bg-ink"
          : "font-medium text-ink/75 hover:bg-parchment/75 hover:text-ink"
      }`}
    >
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

  function toggleSubGroup(key: string) {
    setOpenSubGroups((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  return (
    <div className="flex h-full flex-col bg-paper">
      <div className="flex items-center justify-between border-b border-ink/12 px-5 py-4">
        <Link
          href="/"
          onClick={onNavigate}
          className="inline-flex items-center gap-2"
        >
          <SeroLogo />
        </Link>
        {onClose ? (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="grid h-8 w-8 place-items-center rounded-[3px] border border-ink/20 bg-white text-ink transition hover:bg-parchment"
          >
            <X className="h-4 w-4" />
          </button>
        ) : (
          <Link
            href="/"
            className="font-mono text-[10px] font-semibold text-muted transition hover:text-ink"
          >
            Home
          </Link>
        )}
      </div>

      <nav
        aria-label="Docs"
        className="no-scrollbar flex-1 space-y-6 overflow-y-auto px-4 py-5"
      >
        {navGroups.map((group) => (
          <div key={group.title} className="space-y-1.5">
            <p className="px-2.5 font-mono text-[10px] font-bold uppercase tracking-widest text-muted">
              {group.title}
            </p>

            <div className="flex flex-col gap-0.5">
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
                        className={`flex w-full items-center justify-between gap-2 rounded-[3px] px-2.5 py-1.5 text-left text-[13.5px] transition-colors ${
                          hasSubActive
                            ? "font-bold text-ink"
                            : "font-semibold text-ink/80 hover:bg-parchment/75 hover:text-ink"
                        }`}
                      >
                        <span className="flex min-w-0 items-center gap-1.5">
                          <ChevronRight
                            className={`h-3.5 w-3.5 shrink-0 text-muted transition-transform duration-200 ${
                              isSubOpen ? "rotate-90 text-ink" : ""
                            }`}
                          />
                          <span className="truncate">{item.label}</span>
                        </span>
                        <span className="font-mono text-[10px] font-semibold tabular-nums text-muted">
                          {item.items.length}
                        </span>
                      </button>

                      <div
                        className={`grid transition-[grid-template-rows] duration-200 ease-out ${
                          isSubOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="ml-4 mt-0.5 flex flex-col gap-0.5 border-l border-ink/15 pl-1.5 pb-1">
                            {item.items.map((subItem) => (
                              <NavItemRow
                                key={subItem.label}
                                item={subItem}
                                nested
                                active={
                                  !!subItem.href && subItem.href === pathname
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
        ))}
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
            : "text-xl font-black tracking-tight text-ink"
        }
      >
        Sero
      </span>
      <span
        className={
          compact
            ? "grid h-6 place-items-center rounded-[3px] border-2 border-ink bg-saffron px-1.5 text-xs font-black tracking-tight text-ink shadow-[2px_2px_0_0_#14110f]"
            : "grid h-7 place-items-center rounded-[3px] border-2 border-ink bg-saffron px-1.5 text-sm font-black tracking-tight text-ink shadow-[2px_2px_0_0_#14110f]"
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
      {/* Small screens: compact bar with search and menu button */}
      <div className="sticky top-0 z-50 flex items-center gap-2.5 border-b border-ink/15 bg-paper/95 px-4 py-3 backdrop-blur lg:hidden">
        <Link href="/" className="flex shrink-0 items-center">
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
          className="grid h-9 w-9 shrink-0 place-items-center rounded-[3px] border-2 border-ink bg-white text-ink shadow-[2px_2px_0_0_#14110f] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
        >
          <Menu className="h-4 w-4" />
        </button>
      </div>

      {/* Small screens: slide-in drawer */}
      {open && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="absolute inset-0 h-full w-full bg-ink/50 backdrop-blur-[2px]"
          />
          <div className="absolute inset-y-0 left-0 w-72 max-w-[85%] border-r border-ink/20 shadow-xl">
            <SidebarPanel
              onNavigate={() => setOpen(false)}
              onClose={() => setOpen(false)}
            />
          </div>
        </div>
      )}

      {/* Large screens: fixed editorial rail */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-72 border-r border-ink/15 lg:block">
        <SidebarPanel />
      </aside>
    </>
  );
}
