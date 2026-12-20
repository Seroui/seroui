# Themes and tokens

## Start from what exists

Find the project's theme entry point and token definitions before editing. Tokens may be CSS custom properties, Tailwind theme values, or both. Use the names that already exist; do not introduce a parallel naming system.

Keep these layers separate:

1. **Primitive values** such as colour scales, spacing, radius, border width, shadow offsets, and font stacks.
2. **Semantic tokens** such as surface, text, muted text, border, accent, success, warning, and danger.
3. **Components** that consume semantic tokens rather than raw palette values.

A theme change should update tokens at the right layer. Do not patch every component separately to compensate for a missing token.

## Built-in themes (`data-theme`)

Sero UI ships 6 built-in themes applied via `data-theme` on `<html>` or any scoped container:

- **Light:** `bold` (Lanka Brutal), `clean` (Ceylon Editorial), `doodle` (Field Notebook — cotton drafting grid, fountain ink `#1d2330`, `Nunito` + `Architects Daughter`, `drawably` SVG strokes, cross-hatched pen shadows)
- **Dark:** `bold-dark`, `clean-dark`, `doodle-dark` (Blueprint Slate — drafting indigo `#111726`, chalk ink `#f1ece1`, `drawably` SVG strokes, cross-hatched chalk shadows)

Override tokens using `--sero-*` CSS custom properties (`--sero-bg-canvas`, `--sero-bg-surface`, `--sero-fg-primary`, `--sero-accent`, `--sero-border-color`, `--sero-radius-control`, `--sero-shadow-control`, etc.) rather than hard-coding hex values in components.

## Presets

The preset in `sero.config.json` (`brutal`, `outline`, or `tinted`) sets the default visual language. Preserve its defining traits while working inside it:

- **Brutal:** strong borders, hard offset shadows, confident type, limited radius.
- **Outline:** thin borders, restrained surfaces, clarity through spacing and line.
- **Tinted:** soft semantic fills with clear text contrast and accent borders.

These are starting points, not permission to hard-code the preset into reusable components. Components should still work when the project switches theme values.

## Contrast and states

Check contrast for normal text, large text, icons, borders that carry meaning, and focus indicators. Do not rely on colour alone for error, success, selection, or disabled state; pair it with text, icon, or shape.

Define all relevant states before considering a component complete: default, hover, focus-visible, active/pressed, disabled, selected/current, invalid, and loading where applicable. Disabled text must remain legible.

## Typography

Use `font.fontFamily` from `sero.config.json` as the configured family and keep a sensible fallback. Follow the project's existing font-loading method; do not add a second loader for the same font. If the installer reported a Fontsource package, use the existing import rather than a remote stylesheet.

Do not apply uppercase, tight tracking, or tiny sizes to Sinhala or Tamil text. Let line height and containers grow with the configured script. Check mixed English and local-language labels separately.

## Dark mode and high contrast

If the project provides dark mode, use semantic tokens so both themes receive the change. Verify surfaces, borders, shadows, focus rings, and charts in every supported theme. Hard-coded black shadows or white overlays often fail on dark surfaces.

When the project supports forced colours or high contrast, ensure borders and focus indicators remain visible and that information is not lost.

## Reviewing a theme change

Check a representative page, not only the edited token file: primary and secondary buttons, an input with an error, a card, navigation, a dialog or menu if present, and long Sinhala/Tamil text. Report anything you could not inspect.
