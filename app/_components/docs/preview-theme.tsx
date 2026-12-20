"use client";

import {
  createContext,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { SeroTheme } from "@/components/sero/l10n";
import { useDoodleContainer } from "@/components/sero/sketch/use-drawably";

export const PREVIEW_THEME_OPTIONS: { key: SeroTheme; label: string }[] = [
  { key: "bold", label: "Bold" },
  { key: "clean", label: "Clean" },
  { key: "doodle", label: "Doodle" },
  { key: "bold-dark", label: "Bold Dark" },
  { key: "clean-dark", label: "Clean Dark" },
  { key: "doodle-dark", label: "Doodle Dark" },
];

type PreviewThemeMeta = {
  label: string;
  name: string;
  appearance: "Light" | "Dark";
  canvas: string;
  surface: string;
  ink: string;
  accent: string;
  border: string;
  radius: string;
  shadow: string;
};

export const PREVIEW_THEME_META: Record<SeroTheme, PreviewThemeMeta> = {
  bold: {
    label: "Bold",
    name: "Lanka Brutal · Ceylon Print",
    appearance: "Light",
    canvas: "#fff8e7",
    surface: "#ffffff",
    ink: "#14110f",
    accent: "#ffb703",
    border: "2px solid #14110f",
    radius: "3px controls / 0px cards",
    shadow: "hard offset 4px 4px 0 0 #14110f",
  },
  clean: {
    label: "Clean",
    name: "Ceylon Editorial",
    appearance: "Light",
    canvas: "#f6f3ec",
    surface: "#ffffff",
    ink: "#1a1815",
    accent: "#1a1815",
    border: "1px solid rgba(26, 24, 21, 0.17)",
    radius: "10px controls / 18px cards",
    shadow: "soft layered warm shadow",
  },
  "bold-dark": {
    label: "Bold Dark",
    name: "Lanka Brutal · Ceylon Print",
    appearance: "Dark",
    canvas: "#141311",
    surface: "#1f1e1b",
    ink: "#fff8e7",
    accent: "#f0ad00",
    border: "2px solid #e8dec8",
    radius: "3px controls / 0px cards",
    shadow: "hard offset 4px 4px 0 0 #000000 / terracotta accent",
  },
  "clean-dark": {
    label: "Clean Dark",
    name: "Ceylon Editorial",
    appearance: "Dark",
    canvas: "#12110f",
    surface: "#1b1916",
    ink: "#f5f1e8",
    accent: "#f5f1e8",
    border: "1px solid rgba(245, 241, 232, 0.17)",
    radius: "10px controls / 18px cards",
    shadow: "soft layered dark shadow",
  },
  doodle: {
    label: "Doodle",
    name: "Field Notebook (Drawably)",
    appearance: "Light",
    canvas: "#f7f3e8",
    surface: "#fffdf8",
    ink: "#1d2330",
    accent: "#ffe066",
    border: "drawably fountain-ink SVG stroke + dashed graphite dividers",
    radius: "6px controls / 8px cards (SVG sketched)",
    shadow: "4px diagonal cross-hatched pen shadow",
  },
  "doodle-dark": {
    label: "Doodle Dark",
    name: "Blueprint Slate (Drawably)",
    appearance: "Dark",
    canvas: "#111726",
    surface: "#182135",
    ink: "#f1ece1",
    accent: "#ffd166",
    border: "drawably chalk-ink SVG stroke + dashed slate dividers",
    radius: "6px controls / 8px cards (SVG sketched)",
    shadow: "4px diagonal cross-hatched chalk shadow",
  },
};

/** Theme-specific header injected into generated TSX snippets. */
export function previewThemeTsxHeader(theme: SeroTheme) {
  const meta = PREVIEW_THEME_META[theme];
  return [
    `// Sero UI preview theme: ${meta.label} - ${meta.name} (${meta.appearance})`,
    `// <html data-theme="${theme}">`,
    `// Canvas ${meta.canvas} · Surface ${meta.surface} · Ink ${meta.ink} · Accent ${meta.accent}`,
    `// Border ${meta.border} · Radius ${meta.radius} · Shadow ${meta.shadow}`,
  ].join("\n");
}

/** Theme-specific markdown section injected into generated AI skill files. */
export function previewThemeMdSection(theme: SeroTheme) {
  const meta = PREVIEW_THEME_META[theme];
  return [
    "## Preview Theme",
    `- Active theme: **${meta.label}** (\`data-theme="${theme}"\`)`,
    `- Style: ${meta.name} · ${meta.appearance}`,
    `- Canvas \`${meta.canvas}\` · Surface \`${meta.surface}\` · Ink \`${meta.ink}\` · Accent \`${meta.accent}\``,
    `- Border: \`${meta.border}\` · Radius: \`${meta.radius}\` · Shadow: \`${meta.shadow}\``,
    `- Set \`<html data-theme="${theme}">\` so every Sero UI component and CSS variable inherits this theme.`,
  ].join("\n");
}

/**
 * Keep the visible Usage TSX/Markdown synchronized with the interactive
 * preview theme. The original snippet is preserved; a theme-specific header
 * in TSX and a "Preview Theme" section in Markdown reflect the active choice.
 */
export function applyPreviewThemeToCode(
  code: string,
  theme: SeroTheme,
  kind: "tsx" | "md",
) {
  if (kind === "tsx") {
    return `${previewThemeTsxHeader(theme)}\n${code}`;
  }

  const section = previewThemeMdSection(theme);
  const lines = code.split(/\r?\n/);
  const h1Index = lines.findIndex((line) => /^#\s+/.test(line));

  if (h1Index === -1) {
    return `${section}\n\n${code}`;
  }

  return [
    ...lines.slice(0, h1Index + 1),
    "",
    section,
    ...lines.slice(h1Index + 1),
  ].join("\n");
}

type PreviewThemeContextValue = {
  theme: SeroTheme;
  setTheme: (next: SeroTheme) => void;
};

const PreviewThemeContext = createContext<PreviewThemeContextValue | null>(
  null,
);

export function usePreviewTheme() {
  return useContext(PreviewThemeContext);
}

export function PreviewThemeSwitcher({
  theme: controlledTheme,
  onChange,
  ariaLabel = "Preview theme",
  className = "",
}: {
  theme?: SeroTheme;
  onChange?: (next: SeroTheme) => void;
  ariaLabel?: string;
  className?: string;
}) {
  const context = usePreviewTheme();
  const theme = controlledTheme ?? context?.theme ?? "bold";
  const setTheme = onChange ?? context?.setTheme;

  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={`sero-theme-switch ${className}`}
    >
      {PREVIEW_THEME_OPTIONS.map((option) => (
        <button
          key={option.key}
          type="button"
          aria-pressed={theme === option.key}
          onClick={() => setTheme?.(option.key)}
          className="sero-theme-switch-btn"
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

/**
 * Themed canvas for preview markup that already uses Sero's Tailwind utility
 * classes. `globals.css` maps those utilities onto the active theme tokens so
 * Bold, Clean, Bold Dark, and Clean Dark all read as the same component.
 */
export function PreviewThemeCanvas({
  theme,
  children,
  className = "",
}: {
  theme: SeroTheme;
  children: ReactNode;
  className?: string;
}) {
  const canvasRef = useRef<HTMLDivElement>(null);
  const isDoodle = theme === "doodle" || theme === "doodle-dark";
  useDoodleContainer(canvasRef, isDoodle, theme, { auto: true });

  return (
    <div
      ref={canvasRef}
      data-theme={theme}
      data-sero-preview
      className={`sero-preview-root bg-[var(--sero-bg-canvas)] text-[var(--sero-fg-primary)] transition-colors duration-200 ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * Shared theme state for custom interactive sections. Wrap both the preview
 * and its Usage section in this provider so changing a showcase theme also
 * updates the generated TSX and Markdown snippets.
 */
export function PreviewThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<SeroTheme>("bold");

  return (
    <PreviewThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </PreviewThemeContext.Provider>
  );
}

/**
 * Stateful theme boundary used by the component showcase pages.
 * Showcase toolbars read the active theme through `PreviewThemeSwitcher`.
 */
export function ComponentPreview({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const parent = usePreviewTheme();
  const [localTheme, setLocalTheme] = useState<SeroTheme>("bold");
  const theme = parent?.theme ?? localTheme;
  const setTheme = parent?.setTheme ?? setLocalTheme;

  return (
    <PreviewThemeContext.Provider value={{ theme, setTheme }}>
      <PreviewThemeCanvas theme={theme} className={className}>
        {children}
      </PreviewThemeCanvas>
    </PreviewThemeContext.Provider>
  );
}
