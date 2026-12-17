---
name: sero-ui
description: Build, style, test, and review Sero UI interfaces in this project. Use for themes, tokens, components, accessibility, Sinhala and Tamil typography, motion, and verification.
metadata:
  kit-version: "{{KIT_VERSION}}"
---

# Sero UI for Claude Code

This is the Claude Code entry point for the project's Sero UI guide.

1. Read `.sero/skills/sero-ui/SKILL.md` from the project root before changing UI. Follow the references it selects; read only the ones the task needs.
2. Use `sero.config.json` as the project's Sero setup and inspect actual installed components before referring to them.
3. Match the project's `CLAUDE.md` and existing conventions. This skill adds Sero UI guidance; it does not override project rules or user instructions.

When following the core testing reference, use Claude Code's file and search tools to inspect the project and its normal shell tool to run checks. Do not assume a command has run unless its output is visible in this session. Prefer the project's package scripts, report the exact commands and results, and do not commit or push unless the user asks.
