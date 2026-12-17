# Components and composition

## Discover the real API first

Before using or editing a component, inspect its source or installed export. Confirm:

- The import path and exported name.
- Required and optional props, including whether it supports `ref` and native attributes.
- Whether it is a client component and which framework boundary it needs.
- Which variants and sizes actually exist.
- Which accessibility primitive or native element provides its behaviour.

Documentation can describe planned or idealised components. Code that is actually available wins. If the user requests a component that does not exist, say so and offer the closest available approach before building a new component.

## Prefer composition over forks

Use an existing component when it fits. Extend it with children, slots, props, or a small wrapper when that keeps the public API clear. Do not copy a large component to change one visual detail if a token, variant, or wrapper can express the difference.

When adding a variant, update the component's types and shared implementation rather than adding one-off class overrides at each call site. Do not break existing variants or default behaviour.

## Behaviour belongs in accessible primitives

For dialogs, drawers, menus, popovers, tooltips, tabs, accordions, comboboxes, and similar widgets, use the project's existing Base UI or other accessible primitive. Preserve its keyboard handling, focus management, labelling, and portal behaviour.

A styled `div` with a click handler is not an equivalent replacement for an interactive control. Use a `button` for an action and a link for navigation. Do not put interactive elements inside another interactive element.

If a wrapper changes focus behaviour, test it. Portals, animations, and custom triggers are common causes of broken focus return.

## Forms and feedback

- Every input needs a persistent visible label. A placeholder is not a label.
- Connect help text and errors to the field with the project's established pattern (`aria-describedby` and invalid state), and keep the message in text.
- Validation must not depend on colour alone.
- A loading button must prevent duplicate actions while keeping its name available to assistive technology.
- Status messages that appear without focus movement should be announced with an appropriate live region. Do not make every decorative update a live region.
- Destructive actions need clear wording and confirmation when the action is irreversible.

## Localisation

Keep user-visible strings out of shared primitives when the project already has a translation mechanism. Do not split Sinhala or Tamil text into individual characters; use grapheme-aware handling or the project's existing utilities. Let buttons, badges, tabs, and navigation wrap or grow when translated.

## Definition of done

A component change is complete when its states are styled, its keyboard and focus behaviour remains correct, it works with the configured script and font, it respects reduced motion, and its verification matches the project's existing checks. Read [testing](testing.md) before finalizing.
