# Project reference

## Source of truth

Read `sero.config.json` before UI work. It describes this project's selected setup:

- `script`: the primary script, such as `sinhala`, `english`, or `tamil`.
- `font`: the chosen family, CSS `fontFamily`, and optional Fontsource package.
- `stylePreset`: the default visual language.
- `starterPack`: the modules selected during setup.
- `accessibility`: reduced-motion policy, minimum touch target, and line-height requirements.
- `agents`: coding agents selected during setup.

The configuration describes intent. Actual tokens, components, and scripts in the repository describe what is implemented. If they disagree, inspect the conflict and report it rather than silently picking one.

## Find the implementation before assuming

Look for the project's existing styling entry points, theme tokens, component directory, and import alias (`tsconfig.json`, framework config, and nearby files). Sero UI projects may use different folder names.

- Import components from where the project already imports them.
- Check whether a component is available before referring to it in code or documentation.
- Do not assume a component or installer command exists because a design document mentions it.
- Do not copy a whole documentation example into the app without checking its imports, props, client/server boundaries, and dependencies.

## Language and framework boundaries

Sero UI is used in React and Next.js projects. Respect the project's router and rendering model.

- Components using state, effects, refs, event handlers, or browser APIs need the boundary required by the framework (for example, `"use client"` in the Next.js App Router).
- Keep server-only code out of client components.
- Use the project's import alias instead of introducing a second alias style.
- Follow the project's TypeScript strictness and existing prop conventions.

## Package manager

Infer the package manager from the lockfile and `package.json` scripts. Use the matching executable (`npm`, `pnpm`, `yarn`, or `bun`). Do not generate a new lockfile with a different manager.

## Changes to configuration

Only change `sero.config.json` when the user asks for a setup change. When changing it, keep existing keys and update related CSS or imports when required. Do not switch fonts, presets, or scripts as an incidental part of a component task.
