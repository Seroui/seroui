"use client";

import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type RefObject,
} from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { navGroups, type NavItem } from "../../_lib/docs/nav";

type SearchEntry = {
  label: string;
  href: string;
  trail: string;
  keywords: string;
};

const POPULAR_HREFS = [
  "/docs/introduction",
  "/docs/installation",
  "/docs/components/actions/buttons",
  "/docs/components/date-time/calendar",
  "/docs/components/forms/form",
  "/docs/components/data-display/stat-card",
  "/docs/components/charts/line-area-chart",
  "/docs/components/feedback/toast",
];

const ALIASES: Record<string, string> = {
  "/docs/components/data-display/stat-card": "kpi metrics dashboard numbers revenue",
  "/docs/components/feedback/status-badge": "pill tag label status chip badge live dot",
  "/docs/components/data-display/cascade": "folder file explorer hierarchy permissions tree view",
  "/docs/components/date-time/calendar": "date month range picker schedule",
  "/docs/components/date-time/event-calendar": "schedule events agenda week",
  "/docs/components/forms/otp-input": "code verification 2fa one time password",
  "/docs/components/forms/file-drop-zone": "upload drag drop attachment",
  "/docs/components/forms/image-upload": "photo avatar gallery cover",
  "/docs/components/forms/sign-in-form": "login signin auth password account credentials alerts",
  "/docs/components/charts/line-area-chart": "graph data visualization line area",
  "/docs/components/charts/bar-chart": "graph data visualization column",
  "/docs/components/charts/pie-donut-chart": "graph data visualization segment",
  "/docs/components/charts/sparkline": "graph mini trend kpi",
  "/docs/components/feedback/toast": "notification alert snackbar",
  "/docs/components/animations/text-effects": "kinetic typography wave scramble glitch liquid gradient circular 3d text explosion sinhala tamil",
  "/docs/components/animations/entrance-scroll": "parallax pinned scroll depth zoom split screen mask horizontal reveal",
  "/docs/components/animations/hover-micro": "magnetic spotlight border beam liquid button elastic dock distortion cursor follower",
  "/docs/components/animations/background-ambient": "aurora mesh gradient particle universe starfield liquid blob wave ocean 3d grid digital rain doodle energy",
  "/docs/components/animations/transitions-layout": "shared layout morphing gallery circular portal curtain 3d page flip fluid tabs modal",
  "/docs/components/animations/3d-interactive": "3d earth planet spinning countries globe province kandy colombo galle jaffna usa europe japan carousel sphere orbit product exploded stack perspective spatial grid",
  "/docs/components/animations/number-data": "rolling odometer 3d flip counter live dashboard morphing chart radial circular particle data",
  "/docs/components/animations/media-loading": "cinematic image reveal displacement liquid transition preloader orbital morphing waveform skeleton shimmer",
};

function collectEntries(items: NavItem[], trail: string, parentLabel: string | null, out: SearchEntry[]) {
  for (const item of items) {
    const nextTrail = parentLabel ? `${trail} / ${parentLabel}` : trail;

    if (item.href && item.status !== "soon") {
      out.push({
        label: item.label,
        href: item.href,
        trail: nextTrail,
        keywords: `${item.label} ${nextTrail} ${item.href} ${ALIASES[item.href] ?? ""}`.toLowerCase(),
      });
    }

    if (item.items?.length) {
      collectEntries(item.items, trail, item.label, out);
    }
  }
}

const SEARCH_INDEX: SearchEntry[] = (() => {
  const entries: SearchEntry[] = [];
  for (const group of navGroups) {
    collectEntries(group.items, group.title, null, entries);
  }
  return entries;
})();

const POPULAR_ENTRIES: SearchEntry[] = POPULAR_HREFS.map((href) =>
  SEARCH_INDEX.find((entry) => entry.href === href)
).filter((entry): entry is SearchEntry => Boolean(entry));

function searchEntries(query: string): SearchEntry[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return POPULAR_ENTRIES;

  const tokens = normalized.split(/\s+/).filter(Boolean);
  const labelCache = new Map<string, string>();
  const labelOf = (entry: SearchEntry) => {
    let cached = labelCache.get(entry.href);
    if (cached === undefined) {
      cached = entry.label.toLowerCase();
      labelCache.set(entry.href, cached);
    }
    return cached;
  };

  return SEARCH_INDEX.filter((entry) =>
    tokens.every((token) => entry.keywords.includes(token))
  )
    .map((entry) => {
      const label = labelOf(entry);
      let score = 0;
      if (label === normalized) score += 100;
      else if (label.startsWith(normalized)) score += 60;
      else if (label.includes(normalized)) score += 40;
      if (entry.trail.toLowerCase().includes(normalized)) score += 20;
      if (entry.href.includes(normalized)) score += 10;
      return { entry, score };
    })
    .sort((a, b) => b.score - a.score || a.entry.label.localeCompare(b.entry.label))
    .slice(0, 12)
    .map(({ entry }) => entry);
}

function SearchBox({
  autoFocus = false,
  inputRef,
  onClose,
  className = "",
}: {
  autoFocus?: boolean;
  inputRef?: RefObject<HTMLInputElement | null>;
  onClose?: () => void;
  className?: string;
}) {
  const router = useRouter();
  const baseId = useId().replace(/:/g, "");
  const listId = `${baseId}-results`;
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const internalInputRef = useRef<HTMLInputElement>(null);
  const resolvedInputRef = inputRef ?? internalInputRef;

  const results = useMemo(() => searchEntries(query), [query]);
  const active = results.length > 0 ? Math.min(activeIndex, results.length - 1) : -1;
  const optionId = (index: number) => `${baseId}-option-${index}`;

  useEffect(() => {
    function onPointerDown(event: PointerEvent) {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, []);

  function select(entry: SearchEntry) {
    setOpen(false);
    setQuery("");
    onClose?.();
    router.push(entry.href);
  }

  function handleKeyDown(event: ReactKeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setOpen(true);
      setActiveIndex((index) => (results.length ? (index + 1) % results.length : 0));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setOpen(true);
      setActiveIndex((index) =>
        results.length ? (index - 1 + results.length) % results.length : 0
      );
    } else if (event.key === "Enter") {
      if (open && active >= 0) {
        event.preventDefault();
        select(results[active]);
      }
    } else if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
      resolvedInputRef.current?.blur();
      onClose?.();
    }
  }

  const isPopular = query.trim().length === 0;

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <div className="relative">
        <Search
          aria-hidden
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/50"
        />
        <input
          ref={resolvedInputRef}
          type="text"
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={open && active >= 0 ? optionId(active) : undefined}
          aria-label="Search documentation"
          autoFocus={autoFocus}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActiveIndex(0);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder="Search components, guides..."
          autoComplete="off"
          spellCheck={false}
          className="w-full border-2 border-ink bg-white py-1.5 pl-9 pr-14 text-sm font-bold text-ink shadow-[2px_2px_0_0_#0a0a0a] placeholder:font-medium placeholder:text-ink/40 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        />
        <kbd className="pointer-events-none absolute right-2 top-1/2 hidden -translate-y-1/2 border border-ink/25 bg-paper px-1.5 py-0.5 font-mono text-[9px] font-black text-ink/50 sm:block">
          Ctrl K
        </kbd>
      </div>

      {open && (
        <div
          id={listId}
          className="absolute right-0 top-full z-50 mt-2 w-[min(22rem,calc(100vw-2rem))] border-2 border-ink bg-white shadow-[5px_5px_0_0_#0a0a0a]"
        >
          <div className="flex items-center justify-between gap-2 border-b-2 border-ink/10 bg-paper px-3 py-1.5">
            <span className="font-mono text-[9px] font-black uppercase tracking-widest text-ink/55">
              {isPopular ? "Popular pages" : `Results · ${results.length}`}
            </span>
            {query && (
              <button
                type="button"
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => {
                  setQuery("");
                  setActiveIndex(0);
                  resolvedInputRef.current?.focus();
                }}
                className="font-mono text-[9px] font-black uppercase text-ink/50 underline decoration-2 underline-offset-2 hover:text-ink"
              >
                Clear
              </button>
            )}
          </div>

          {results.length > 0 ? (
            <ul role="listbox" aria-label="Search results" className="max-h-80 overflow-y-auto p-1">
              {results.map((entry, index) => {
                const selected = index === active;
                return (
                  <li
                    key={entry.href}
                    id={optionId(index)}
                    role="option"
                    aria-selected={selected}
                  >
                    <button
                      type="button"
                      tabIndex={-1}
                      onMouseEnter={() => setActiveIndex(index)}
                      onMouseDown={(event) => event.preventDefault()}
                      onClick={() => select(entry)}
                      className={`flex w-full items-center justify-between gap-3 px-2.5 py-2 text-left transition ${
                        selected ? "bg-saffron" : "bg-white hover:bg-paper"
                      }`}
                    >
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-black text-ink">
                          {entry.label}
                        </span>
                        <span className="mt-0.5 block truncate font-mono text-[9px] font-bold uppercase tracking-wider text-ink/50">
                          {entry.trail}
                        </span>
                      </span>
                      {selected && (
                        <span className="shrink-0 border border-ink bg-white px-1 py-0.5 font-mono text-[8px] font-black uppercase">
                          Enter
                        </span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="px-4 py-5 text-center">
              <p className="text-sm font-black">No matches for “{query.trim()}”</p>
              <p className="mt-1 text-xs font-medium text-ink/55">
                Try a component name like calendar, otp, chart, or toast.
              </p>
            </div>
          )}

          <div className="flex items-center gap-3 border-t-2 border-ink/10 bg-paper px-3 py-1.5 font-mono text-[9px] font-bold text-ink/45">
            <span>↑↓ navigate</span>
            <span>Enter open</span>
            <span>Esc close</span>
          </div>
        </div>
      )}
    </div>
  );
}

export function SiteSearch({
  variant = "inline",
  className,
  buttonClassName,
}: {
  variant?: "inline" | "trigger";
  className?: string;
  buttonClassName?: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [overlayOpen, setOverlayOpen] = useState(false);

  useEffect(() => {
    function isVisible() {
      return Boolean(rootRef.current && rootRef.current.getClientRects().length > 0);
    }

    function onKeyDown(event: KeyboardEvent) {
      if (!event || typeof event.key !== "string") return;
      if (!isVisible()) return;

      const key = event.key;
      const target = event.target as HTMLElement | null;
      const editable = Boolean(
        target &&
          (target.tagName === "INPUT" ||
            target.tagName === "TEXTAREA" ||
            target.tagName === "SELECT" ||
            target.isContentEditable)
      );

      const isCommandK =
        (key === "k" || key === "K") && (event.metaKey || event.ctrlKey);

      if (isCommandK || (key === "/" && !editable)) {
        event.preventDefault();
        if (variant === "trigger") setOverlayOpen(true);
        else inputRef.current?.focus();
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [variant]);

  useEffect(() => {
    if (!overlayOpen) return;
    function onKey(event: KeyboardEvent) {
      if (event && event.key === "Escape") setOverlayOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [overlayOpen]);

  if (variant === "trigger") {
    return (
      <div ref={rootRef} className={className}>
        <button
          type="button"
          onClick={() => setOverlayOpen(true)}
          aria-label="Search documentation"
          aria-haspopup="dialog"
          aria-expanded={overlayOpen}
          className={
            buttonClassName ??
            "grid h-9 w-9 place-items-center border-2 border-ink bg-white shadow-[2px_2px_0_0_#0a0a0a] transition active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
          }
        >
          <Search className="h-4 w-4" aria-hidden />
        </button>

        {overlayOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Search documentation"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setOverlayOpen(false);
            }}
            className="fixed inset-0 z-[80] flex items-start justify-center bg-ink/50 px-4 pt-20 backdrop-blur-[1px]"
          >
            <div className="w-full max-w-lg border-2 border-ink bg-paper p-3 shadow-[6px_6px_0_0_#0a0a0a]">
              <div className="mb-2 flex items-center justify-between gap-2 px-1">
                <span className="font-mono text-[10px] font-black uppercase tracking-widest text-ink/55">
                  Search Sero UI
                </span>
                <button
                  type="button"
                  onClick={() => setOverlayOpen(false)}
                  className="border border-ink bg-white px-1.5 py-0.5 font-mono text-[10px] font-black transition hover:bg-rose-200"
                >
                  ESC
                </button>
              </div>
              <SearchBox
                autoFocus
                onClose={() => setOverlayOpen(false)}
                className="[&_kbd]:hidden"
              />
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div ref={rootRef} className={className ?? "w-64 sm:w-72"}>
      <SearchBox inputRef={inputRef} />
    </div>
  );
}
