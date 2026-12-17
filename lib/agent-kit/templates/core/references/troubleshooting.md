# Troubleshooting the agent kit

## The agent does not mention Sero UI

Check the files installed for the agents listed in `sero.config.json` and `.sero/install-manifest.json`.

- **OpenCode:** `.opencode/skills/sero-ui/SKILL.md` and the managed block in `AGENTS.md`. Ask it to use the `sero-ui` skill or mention `@sero-ui`.
- **Claude Code:** `.claude/skills/sero-ui/SKILL.md` and the managed block in `CLAUDE.md`. Use `/sero-ui`.
- **Codex and Freebuff:** `.agents/skills/sero-ui/SKILL.md` and the managed block in `AGENTS.md`. In Codex mention `$sero-ui`; in Freebuff use `/sero-ui`.
- **Gemini CLI:** `.gemini/skills/sero-ui/SKILL.md` and the managed block in `GEMINI.md`. Ask it to activate the `sero-ui` skill.
- **Cursor:** `.cursor/rules/sero-ui.mdc` and the managed block in `AGENTS.md`.

Restart the agent session if it does not notice newly added files. Confirm the project was opened at the directory containing these files, not a parent directory.

## A guide is missing or an agent was skipped

The installer never overwrites a file it cannot prove it owns. Check the installer output and `.sero/install-manifest.json`.

- If an existing `AGENTS.md`, `CLAUDE.md`, or `GEMINI.md` has no Sero UI block, the installer asks before appending one. Declining leaves the file unchanged.
- If a generated file or managed block was edited, its checksum no longer matches the manifest. The installer skips it to preserve local changes.
- Deselecting an agent does not delete files. Re-run setup and select it again to refresh the managed files.

To repair a modified native skill file, compare it with the shared guide in `.sero/skills/sero-ui/`. Remove only the changed derived file and re-run setup, or merge the changes by hand. Do not delete a root instruction file that contains your own content.

## A reference points to missing functionality

The shared guide in `.sero/skills/sero-ui/` is the installed version. It describes workflows and rules; it does not install component source. If a component or command is absent from the project, the agent must report that instead of inventing an import.

Update the agent kit by re-running the Sero UI setup in the project. The manifest records the kit version that produced the files.

## The agent suggests unsupported commands or packages

Treat its suggestion as unverified. Ask it to inspect `package.json`, the lockfile, and the installed Sero UI files first. The project's configured scripts are authoritative over generic commands in any guide.
