"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type RefObject,
} from "react";

export type DrawablySketch = {
  resketch: (seed?: number) => void;
  destroy: () => void;
};

type Attacher = (
  el: HTMLElement,
  opts?: Record<string, unknown>,
) => DrawablySketch;

/**
 * LearnDock-aligned pen settings.
 * Panels draw with a grounded 3px stroke and gentle boil; buttons draw with a
 * finer 1.5px stroke and livelier boil so clickable controls read as tactile.
 */
export const DRAWABLY_BASE = {
  seed: 2281784240,
  roughness: 0.5,
  boil: 0.2,
  width: 3,
} as const;

export const DRAWABLY_BUTTON = {
  seed: 931344784,
  roughness: 0.55,
  boil: 0.55,
  width: 2,
} as const;

function hashString(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (Math.imul(31, h) + s.charCodeAt(i)) | 0;
  }
  return Math.abs(h % 100000);
}

const SketchContext = createContext(true);

export function useSketchEnabled() {
  return useContext(SketchContext);
}

export function NoSketch({ children }: { children: React.ReactNode }) {
  return (
    <SketchContext.Provider value={false}>{children}</SketchContext.Provider>
  );
}

export function SketchScope({
  enabled = true,
  children,
}: {
  enabled?: boolean;
  children: React.ReactNode;
}) {
  return (
    <SketchContext.Provider value={enabled}>{children}</SketchContext.Provider>
  );
}

/**
 * Attaches a drawably SVG sketch to a single element (for custom components).
 */
export function useDrawably<T extends HTMLElement>(
  name:
    | "drawablyButton"
    | "drawablyCard"
    | "drawablyInput"
    | "drawablySelect"
    | "drawablyBadge"
    | "drawablyDivider"
    | "drawablyUnderline"
    | "drawablyHighlight"
    | "drawablyCircle",
  {
    enabled = true,
    options,
    base = DRAWABLY_BASE,
  }: {
    enabled?: boolean;
    options?: Record<string, unknown>;
    base?: { seed: number; roughness: number; boil: number; width: number };
  } = {},
) {
  const [node, setNode] = useState<T | null>(null);
  const sketchRef = useRef<DrawablySketch | null>(null);
  const ref = useCallback((el: T | null) => setNode(el), []);
  const reactId = useId();
  const mark = `d${reactId.replace(/[^a-zA-Z0-9]/g, "")}`;
  const seed = base.seed + hashString(mark);
  const optionsKey = JSON.stringify(options ?? {});

  useEffect(() => {
    if (!enabled || !node) return;
    let cancelled = false;
    let sketch: DrawablySketch | undefined;

    import("drawably")
      .then((mod) => {
        if (cancelled) return;
        const attach = mod[name] as unknown as Attacher;
        if (typeof attach !== "function") return;
        const parsed = JSON.parse(optionsKey) as Record<string, unknown>;
        sketch = attach(node, {
          seed,
          roughness: base.roughness,
          boil: base.boil,
          width: base.width,
          ...parsed,
        });
        sketchRef.current = sketch;
        node.setAttribute("data-sketch", "true");
      })
      .catch(() => {
        // Graceful fallback to CSS border if drawably cannot attach
      });

    return () => {
      cancelled = true;
      sketch?.destroy();
      sketchRef.current = null;
      node.removeAttribute("data-sketch");
    };
  }, [enabled, node, name, seed, base.roughness, base.boil, base.width, optionsKey]);

  const resketch = useCallback((nextSeed?: number) => {
    sketchRef.current?.resketch(nextSeed);
  }, []);

  return {
    ref,
    resketch,
    props: {
      ref,
      "data-sketch-id": mark,
    },
  };
}

function hasFourSidedBorder(style: CSSStyleDeclaration): boolean {
  if (
    style.borderTopStyle === "none" ||
    style.borderRightStyle === "none" ||
    style.borderBottomStyle === "none" ||
    style.borderLeftStyle === "none"
  ) {
    return false;
  }
  const bt = parseFloat(style.borderTopWidth) || 0;
  const br = parseFloat(style.borderRightWidth) || 0;
  const bb = parseFloat(style.borderBottomWidth) || 0;
  const bl = parseFloat(style.borderLeftWidth) || 0;
  if (bt <= 0.1 || br <= 0.1 || bb <= 0.1 || bl <= 0.1) return false;
  return (
    style.borderTopColor !== "rgba(0, 0, 0, 0)" &&
    style.borderTopColor !== "transparent"
  );
}

function isSketchableControlGroup(el: HTMLElement): boolean {
  if (el.querySelector(".sero-preview-chrome")) return false;
  const rect = el.getBoundingClientRect();
  if (rect.width < 56 || rect.height < 26 || rect.height > 180) return false;
  const style = window.getComputedStyle(el);
  if (style.display === "none" || style.visibility === "hidden") return false;
  if (!hasFourSidedBorder(style)) return false;

  const directControls = el.querySelectorAll(":scope > button, :scope > a");
  if (directControls.length >= 2) return true;
  const role = el.getAttribute("role");
  return role === "group" || role === "tablist";
}

function isSketchableAutoButton(el: HTMLElement): boolean {
  if (el.closest("[data-sketch-group='true']")) return false;
  const role = el.getAttribute("role");
  if (
    role === "checkbox" ||
    role === "tab" ||
    role === "menuitem" ||
    role === "menuitemcheckbox" ||
    role === "menuitemradio" ||
    role === "option"
  ) {
    return false;
  }
  const rect = el.getBoundingClientRect();
  if (rect.width < 24 || rect.height < 22) return false;
  const style = window.getComputedStyle(el);
  if (style.display === "none" || style.visibility === "hidden") return false;
  const hasBorder = hasFourSidedBorder(style);
  const hasBg =
    style.backgroundColor !== "rgba(0, 0, 0, 0)" &&
    style.backgroundColor !== "transparent";
  return hasBorder || hasBg;
}

function isSketchableChip(el: HTMLElement): boolean {
  if (el.closest("[data-sketch-group='true'], [data-sketch='true']")) return false;
  const rect = el.getBoundingClientRect();
  if (rect.width < 36 || rect.height < 20 || rect.height > 44 || rect.width > 220) {
    return false;
  }
  const style = window.getComputedStyle(el);
  if (style.display === "none" || style.visibility === "hidden") return false;
  return hasFourSidedBorder(style);
}

function isSketchableFloatingPanel(el: HTMLElement): boolean {
  const role = el.getAttribute("role");
  if (role !== "menu" && role !== "listbox" && role !== "dialog") return false;
  const rect = el.getBoundingClientRect();
  if (rect.width < 60 || rect.height < 32) return false;
  const style = window.getComputedStyle(el);
  return style.display !== "none" && style.visibility !== "hidden";
}

function isSketchableAutoCard(el: HTMLElement): boolean {
  if (el.querySelector(".sero-preview-chrome")) return false;
  const rect = el.getBoundingClientRect();
  if (rect.width < 120 || rect.height < 44) return false;
  const style = window.getComputedStyle(el);
  if (style.display === "none" || style.visibility === "hidden") return false;
  return hasFourSidedBorder(style);
}

function isSketchableUnderlineLink(el: HTMLElement): boolean {
  if (el.closest("[data-sketch-group='true']")) return false;
  const rect = el.getBoundingClientRect();
  if (rect.width < 24 || rect.height < 14) return false;
  const style = window.getComputedStyle(el);
  if (style.display === "none" || style.visibility === "hidden") return false;
  if (hasFourSidedBorder(style)) return false;
  return (
    style.textDecorationLine.includes("underline") ||
    el.classList.contains("underline")
  );
}

/**
 * Automatically attaches seeded drawably SVG strokes to `[data-doodle]`
 * elements (and optionally auto-detected cards/groups/buttons in preview
 * canvases) inside `containerRef` whenever Doodle theme is active, and cleanly
 * destroys all SVG chrome when switching back to Bold or Clean.
 */
export function useDoodleContainer(
  containerRef: RefObject<HTMLElement | null>,
  enabled: boolean,
  reattachKey?: string,
  options?: { auto?: boolean },
) {
  const auto = options?.auto ?? false;

  useEffect(() => {
    const root = containerRef.current;
    if (!enabled || !root) return;

    let cancelled = false;
    let rafId = 0;
    let observer: MutationObserver | undefined;
    const attached = new Map<HTMLElement, DrawablySketch>();

    const attachElement = (
      mod: typeof import("drawably"),
      el: HTMLElement,
      kind: "card" | "group" | "rect" | "menu" | "button" | "button-solid" | "underline",
      seedIndex: number,
    ) => {
      if (attached.has(el)) return;
      if (el.closest(".sero-preview-chrome, [data-no-sketch]")) return;
      if (el.hasAttribute("data-sketch") || el.hasAttribute("data-sketch-underline")) {
        return;
      }

      try {
        if (kind === "card") {
          const sketch = mod.drawablyCard(el, {
            seed: DRAWABLY_BASE.seed + seedIndex * 97,
            roughness: DRAWABLY_BASE.roughness,
            boil: DRAWABLY_BASE.boil,
            width: DRAWABLY_BASE.width,
          });
          el.setAttribute("data-sketch", "true");
          attached.set(el, sketch);
        } else if (kind === "menu") {
          const sketch = mod.drawablyCard(el, {
            seed: DRAWABLY_BASE.seed + seedIndex * 107,
            roughness: 0.55,
            boil: 0.25,
            width: 2,
          });
          el.setAttribute("data-sketch", "true");
          el.setAttribute("data-sketch-group", "true");
          el.setAttribute("data-sketch-menu", "true");
          attached.set(el, sketch);
        } else if (kind === "group") {
          const sketch = mod.drawablyBadge(el, {
            seed: DRAWABLY_BUTTON.seed + seedIndex * 113,
            roughness: 0.5,
            boil: 0.3,
            width: 2.1,
          });
          el.setAttribute("data-sketch", "true");
          el.setAttribute("data-sketch-group", "true");
          el.setAttribute("data-sketch-rect", "true");
          attached.set(el, sketch);
        } else if (kind === "rect") {
          const sketch = mod.drawablyBadge(el, {
            seed: DRAWABLY_BUTTON.seed + seedIndex * 127,
            roughness: 0.55,
            boil: 0.35,
            width: 1.9,
          });
          el.setAttribute("data-sketch", "true");
          el.setAttribute("data-sketch-rect", "true");
          attached.set(el, sketch);
        } else if (kind === "underline") {
          const sketch = mod.drawablyUnderline(el, {
            seed: DRAWABLY_BUTTON.seed + seedIndex * 149,
            roughness: 0.7,
            boil: 0.35,
            width: 1.6,
          });
          el.setAttribute("data-sketch-underline", "true");
          attached.set(el, sketch);
        } else {
          const sketch = mod.drawablyButton(el, {
            seed: DRAWABLY_BUTTON.seed + seedIndex * 131,
            roughness: DRAWABLY_BUTTON.roughness,
            boil: DRAWABLY_BUTTON.boil,
            width: DRAWABLY_BUTTON.width,
            variant: kind === "button-solid" ? "solid" : "outline",
          });
          el.setAttribute("data-sketch", "true");
          attached.set(el, sketch);
        }
      } catch {
        // Skip elements drawably cannot attach to
      }
    };

    const scan = (mod: typeof import("drawably")) => {
      if (cancelled || !containerRef.current) return;
      const scope = containerRef.current;

      // Cleanup detached nodes
      for (const [el, sketch] of attached.entries()) {
        if (!scope.contains(el)) {
          sketch.destroy();
          attached.delete(el);
        }
      }

      let idx = attached.size;

      // 1. Explicit [data-doodle] targets
      scope.querySelectorAll<HTMLElement>("[data-doodle]").forEach((el) => {
        const kind = el.getAttribute("data-doodle");
        if (kind === "card" || kind === "button" || kind === "button-solid") {
          attachElement(mod, el, kind, idx++);
        }
      });

      // 2. Auto-detect floating menus, button groups, cards, and standalone buttons in previews
      if (auto) {
        scope
          .querySelectorAll<HTMLElement>(
            "[role='menu'], [role='listbox'], [role='dialog']",
          )
          .forEach((el) => {
            if (el === scope || attached.has(el)) return;
            if (el.closest(".sero-preview-chrome, [data-no-sketch]")) return;
            if (isSketchableFloatingPanel(el)) {
              attachElement(mod, el, "menu", idx++);
            }
          });

        scope
          .querySelectorAll<HTMLElement>(
            "div, nav, section, article, form, table, aside",
          )
          .forEach((el) => {
            if (el === scope || attached.has(el)) return;
            if (el.closest(".sero-preview-chrome, [data-no-sketch]")) return;
            if (isSketchableControlGroup(el)) {
              attachElement(mod, el, "group", idx++);
            } else if (isSketchableAutoCard(el)) {
              attachElement(mod, el, "card", idx++);
            }
          });

        scope.querySelectorAll<HTMLElement>("button, a").forEach((el) => {
          if (attached.has(el)) return;
          if (el.closest(".sero-preview-chrome, [data-no-sketch]")) return;
          if (isSketchableAutoButton(el)) {
            const role = el.getAttribute("role");
            const rect = el.getBoundingClientRect();
            const isSquareTile =
              rect.width <= 48 && Math.abs(rect.width - rect.height) <= 12;
            const useSharpRect = role === "radio" || isSquareTile;
            attachElement(mod, el, useSharpRect ? "rect" : "button", idx++);
          } else if (el.tagName === "A" && isSketchableUnderlineLink(el)) {
            attachElement(mod, el, "underline", idx++);
          }
        });

        // Removable chips / tag spans with borders (pill-rounded sketch)
        scope.querySelectorAll<HTMLElement>("span").forEach((el) => {
          if (attached.has(el)) return;
          if (el.closest(".sero-preview-chrome, [data-no-sketch]")) return;
          if (isSketchableChip(el)) {
            attachElement(mod, el, "button", idx++);
          }
        });
      }
    };

    import("drawably")
      .then((mod) => {
        if (cancelled) return;
        scan(mod);

        if (auto && root) {
          observer = new MutationObserver(() => {
            cancelAnimationFrame(rafId);
            rafId = requestAnimationFrame(() => scan(mod));
          });
          observer.observe(root, { childList: true, subtree: true });
        }
      })
      .catch(() => {
        // Fallback cleanly to CSS tokens
      });

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      observer?.disconnect();
      for (const [el, sketch] of attached.entries()) {
        sketch.destroy();
        el.removeAttribute("data-sketch");
        el.removeAttribute("data-sketch-group");
        el.removeAttribute("data-sketch-rect");
        el.removeAttribute("data-sketch-menu");
        el.removeAttribute("data-sketch-underline");
      }
      attached.clear();
    };
  }, [containerRef, enabled, reattachKey, auto]);
}
