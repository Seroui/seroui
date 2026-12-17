# Testing and verification

## Follow the project's setup

Inspect `package.json` scripts and existing test/config files first. Use:

- The project's package manager, inferred from its lockfile.
- Its existing unit, component, and end-to-end runner and setup files.
- Its existing naming, placement, and fixture patterns.
- The configured type checker and linter.

Do not add a test framework, testing library, DOM environment, or browser package unless the user approves it. If no test setup exists, propose the smallest appropriate setup and the commands before installing anything.

## What to test for Sero UI work

Choose the smallest set that proves the requested behaviour:

- **Component behaviour:** renders the requested content, exposes the right role/name, responds to clicks and keyboard input, and calls the expected handler.
- **Accessibility:** accessible name, invalid/error association, focus movement and return, Escape/outside click where relevant, and hidden/disabled state. Prefer querying by role, label, or text rather than implementation classes or test IDs.
- **States and variants:** default plus the states affected by the change; loading and disabled; long labels in the configured script.
- **Theme and locale:** test a changed token through rendered behaviour where practical, and test locale formatting or grapheme handling when touched.
- **Reduced motion:** when motion affects presence or focus, test the reduced-motion path as well as the normal path.

Do not snapshot entire component trees as the only assertion. Avoid tests that depend on exact class strings when a role, text, or computed behaviour expresses the requirement.

## Regression tests

When fixing a bug, add a test that fails for the old behaviour and passes after the fix, unless the failure is only visual or environment-specific. For visual defects, document the browser steps and add a test for any logic that can be isolated.

When changing a shared component, run tests for its nearest consumers as well as the new test.

## Execution and reporting

Run the narrowest relevant command while iterating, then the project's required checks before finishing. Typical categories are type checking, linting, tests, and a production build; use the actual scripts, not guessed commands.

- Read failures before changing code. Do not update expectations just to make a test pass unless the old expectation is wrong for a stated reason.
- Re-run affected tests after every fix.
- Do not commit, push, or open a PR unless the user explicitly asks.
- Do not claim a check passed based on an earlier run after changing related files.
- If a command needs network, credentials, a browser, or a long-running server that is unavailable, report the limitation and what remains unverified.

For interface changes, automated tests do not replace a quick browser check of keyboard flow, layout at narrow width, focus visibility, and reduced motion. Report which checks were automated and which were manual.
