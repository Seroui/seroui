# Motion

Motion should clarify change, not delay access to content.

## Required behaviour

`sero.config.json` sets `accessibility.respectReducedMotion`. When it is true, honour the user's system preference. Use the project's existing approach, such as `useReducedMotion`/`MotionConfig` from the installed Motion package or the matching CSS media query. Do not add a second animation library.

For reduced motion:

- Remove or sharply shorten transforms, parallax, large movement, auto-playing loops, and scroll-linked effects.
- Keep essential state changes understandable. An instantaneous swap or short opacity change is usually enough.
- Do not remove content, focus handling, or status feedback together with the animation.
- Pause or avoid continuous decorative animation. A loading indicator may need a non-moving or low-motion alternative while still announcing that work is in progress.

## Choosing motion

- Use short durations for small state changes and slightly longer, calm timing for entrances. Match nearby components instead of inventing a new timing scale for one widget.
- Prefer animating `transform` and `opacity`. Animating layout properties such as `width`, `height`, `top`, and `margin` on large surfaces can be expensive; use a measured or transform-based approach when it is genuinely needed.
- Exit animations must not trap focus or block pointer events. Remove or hide inert content after its exit finishes.
- Never make hover the only way to access information. Hover cards, tooltips, and menus need focus and touch equivalents.
- Do not auto-advance carousels or marquees without pause controls. Avoid flashing content.

## Libraries and framework boundaries

Import animation APIs from the package the project already installs (for example `motion/react` for Motion for React). Check whether the component is already a client component before adding hooks. Animate DOM owned by the component; do not reach into unrelated subtrees.

When using a primitive that manages mounting/unmounting (dialog, popover, accordion), keep its presence and focus lifecycle intact. Style the primitive's open/closed state or use its supported animation hooks instead of unmounting it early yourself.

## Verify

- Toggle the operating system's reduced-motion setting (or emulate it in browser devtools) and repeat the flow.
- Test rapid open/close, interrupted transitions, and keyboard activation. Focus must not land on disappearing content.
- Check that content is readable before animation completes and that no layout shift hides a control.

Report which motion modes and interactions you checked. If you could only review code, say that visual verification was not performed.
