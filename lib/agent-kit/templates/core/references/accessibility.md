# Accessibility and locales

These are acceptance criteria, not optional polish.

## Keyboard and focus

- Every interactive control must be reachable and operable by keyboard in a logical order.
- Use the native element that matches the action: `button` for actions, `a` with a real destination for navigation.
- Never remove a visible focus indicator without providing a stronger replacement. Check it on every surface colour.
- Composite widgets (dialogs, menus, tabs, comboboxes, date pickers, carousels) must keep focus inside while open where required, close with Escape where expected, and return focus to the trigger.
- Do not add a positive `tabindex`. Avoid click handlers on non-interactive containers.
- Pointer drag or gesture interactions need a keyboard or button alternative.

## Targets, zoom, and layout

Use at least `accessibility.minTouchTargetPx` from `sero.config.json` (44px by default) for pointer targets. The clickable area may include padding; the visual icon does not have to be that large.

Content must reflow at narrow widths and at 200% zoom without clipping controls or losing information. Test with long labels, validation text, and the configured local language, not just short English placeholders.

## Names, roles, and announcements

- Give every icon-only button an accessible name.
- Use visible text as the name where possible. If `aria-label` overrides visible text, make sure voice-control users can still refer to the control.
- Use landmarks and headings with a sensible hierarchy. A page needs one main heading; decorative labels should not create fake headings.
- Use `aria-expanded`, `aria-controls`, `aria-pressed`, `aria-current`, and `aria-selected` through the primitive or according to the actual widget semantics. Do not add contradictory roles by hand.
- Decorative icons and illustrations should be hidden from assistive technology. Informative images need useful alternative text.
- Loading indicators need an accessible status; spinners should not steal focus.

## Forms and errors

Associate labels and error/help text programmatically. Focus the first invalid field or an error summary after a failed submission when that helps the user. Keep entered values after validation failures. Do not disable the submit button as the only way to prevent an invalid action when an explanation would be clearer.

## Colour, contrast, and motion

Text should meet at least 4.5:1 contrast against its background (3:1 for large text) and meaningful UI boundaries and focus indicators need sufficient contrast. Never use colour as the only carrier of meaning. Read [motion](motion.md) for animation requirements.

## Sinhala and Tamil

- Respect the configured font stack. Do not uppercase, letter-space, or force italics on Sinhala or Tamil text.
- Do not truncate essential labels with a single-line ellipsis when the language needs room; allow wrapping or increase space.
- Treat a grapheme cluster as one unit for counters, slicing, reversing, and animation. JavaScript `split("")` and naive `slice` break combining marks. Use `Intl.Segmenter` where available or the project's existing grapheme utilities.
- Use `lang` attributes on sections that change language so screen readers pronounce text correctly.
- For Sinhala and Mixed text, honour the configured line height (at least 1.65 in the default setup) and check glyph clipping at display sizes.
- Format numbers, dates, currency, and phone numbers with `Intl` using the project's locale. Do not assume Latin digits are always preferred; follow the existing product convention.

## Right-to-left scripts

If the page includes Arabic, Hebrew, Persian, or Urdu, prefer logical CSS properties (`margin-inline-start`, `padding-inline`, `inset-inline-start`) over left/right pairs. Icons that communicate direction need mirroring; logos, media controls, and clock icons usually do not. Set the correct `dir` and `lang` on the affected region.

## Manual checks worth reporting

Tab through the changed flow, operate it with Enter/Space/Escape/Arrow keys as relevant, zoom to 200%, enable reduced motion, and inspect the configured language. State which of these you actually performed.
