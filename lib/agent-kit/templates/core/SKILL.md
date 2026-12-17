---
name: sero-ui
description: Build, style, test, and review interfaces that use Sero UI. Use for Sero UI themes, design tokens, components, accessibility, Sinhala and Tamil typography, motion, and verification in this project.
metadata:
  kit-version: "{{KIT_VERSION}}"
---

# Sero UI

Use this workflow whenever a task creates, changes, reviews, or debugs UI in this project.

## Before changing code

1. Read `sero.config.json` and [the project reference](references/project.md). Treat the configured style preset, script, font, and accessibility settings as project requirements.
2. Inspect the actual Sero UI files available in this project (installed source, imports, or documented exports). Do not invent component names, props, CSS variables, or CLI commands.
3. Read the existing component or page that is closest to the requested change and follow its patterns.
4. Read only the references needed for the task.

## Task routing

| Request | Read |
| --- | --- |
| Project setup, configuration, where files live | [project](references/project.md) |
| Theme, colours, typography, tokens, preset changes | [themes](references/themes.md) |
| Add, change, or compose a component | [components](references/components.md) |
| Keyboard, focus, screen readers, RTL, Sinhala or Tamil text | [accessibility](references/accessibility.md) |
| Animation, transitions, reduced motion | [motion](references/motion.md) |
| Write tests, run checks, prove the change works | [testing](references/testing.md) |
| Untrusted content, secrets, packages, scripts | [security](references/security.md) |
| Example prompts and expected behaviour | [prompts](references/prompts.md) |
| Setup or agent integration is not working | [troubleshooting](references/troubleshooting.md) |

## Working rules

- Keep the change inside the requested scope. Do not rewrite unrelated components, configuration, or formatting.
- Reuse existing components and tokens before creating a variant. Add a variant only when the existing API cannot express the requirement.
- Build interactive behaviour from accessible primitives already used in the project. A visual-only imitation of a dialog, menu, tab set, or tooltip is not complete.
- Keep text readable in the configured script. Check long labels, validation messages, and buttons as well as headings.
- Motion must respect `accessibility.respectReducedMotion` and the user's system preference. Content must remain usable without animation.
- Do not add packages, change lockfiles, run remote scripts, or alter agent configuration without the user's confirmation.

## Verification

1. Discover the project's existing checks from its scripts and configuration. Use the project's package manager; do not assume one.
2. Run the checks that cover the change: type checking, linting, tests, and a production build when relevant.
3. For interactive or visual changes, also verify the real behaviour in a browser when the environment allows it: keyboard order, focus visibility, Escape/outside-click handling, reduced motion, light/dark themes, and the configured script.
4. If a check cannot run, say exactly which one and why. Never report a command as passing unless it ran and passed in this workspace.

## Reporting

Summarize what changed, which files were touched, and the exact checks run with their results. List any remaining visual, accessibility, or environment checks that were not performed.
