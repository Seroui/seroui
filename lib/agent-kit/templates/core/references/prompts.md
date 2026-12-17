# Prompt routing

These examples show the expected shape of a task. They are not scripts to follow blindly; inspect the actual project each time.

## "Add a pricing card to the plans page"

1. Read `sero.config.json`, [components](components.md), and [themes](themes.md).
2. Check whether a suitable card/component and tokens exist. Reuse them.
3. If the page needs data or a component that does not exist, say so before inventing a public API.
4. Build the smallest composable structure. Include heading hierarchy, list/price semantics, an accessible action, and wrapping for long Sinhala/Tamil labels.
5. Check narrow width and both themes if supported.
6. Run the project's typecheck, lint, and relevant tests; report exact results.

## "Switch the theme to outline / change the primary colour"

1. Read [themes](themes.md) and find the token definitions.
2. Change the semantic token or the preset configuration at its source. Do not patch components one by one.
3. Check contrast and all affected states in a representative flow.
4. Do not change the font, script, or unrelated presets unless asked.

## "Make this dialog keyboard accessible"

1. Read [accessibility](accessibility.md) and [components](components.md).
2. Identify the primitive in use. Prefer restoring or using its built-in focus, labelling, and dismissal behaviour over hand-rolled key listeners.
3. Check opening focus, focus containment, Escape, outside interaction (if supported), focus return, and scroll locking.
4. Add or update a test that exercises the behaviour, then perform a keyboard check.
5. Report any remaining manual checks.

## "Add motion to these cards"

1. Read [motion](motion.md) and match the project's existing timing and library.
2. Animate a property that does not cause layout jank. Keep content available while entering.
3. Implement the reduced-motion path. Do not make hover the only interaction.
4. Verify rapid state changes and reduced motion.

## "Fix the Sinhala registration form"

1. Read [accessibility](accessibility.md), [components](components.md), and the configured font in [project](project.md).
2. Check labels, error association, line height, wrapping, grapheme handling, and locale-aware validation.
3. Do not romanise or transliterate user data unless the product explicitly supports it.
4. Test with real Sinhala text, not only placeholders, and run the form's tests.

## "Write tests for this component"

1. Read [testing](testing.md) and inspect existing tests and setup.
2. Follow the existing runner; do not add one without approval.
3. Test user-visible behaviour and accessibility, not implementation classes.
4. Run the narrow test first, then the project's required checks. Report failures honestly.

## "Review this UI change"

Prioritise real defects over style preferences: broken interaction, missing states, inaccessible names or focus, contrast failures, localisation breakage, motion violations, and missing verification. Cite files and lines. State clearly if you could not run or view something.

## Unclear request

If the component, page, or target language is ambiguous, inspect the project for the closest match. Ask one focused question only when the ambiguity would change the implementation or risk touching the wrong area. Do not ask for information already available in the repository.
