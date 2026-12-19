import { navGroups, type NavItem } from "./nav";

type CuratedLink = {
  label: string;
  href: string;
  description: string;
};

const START_HERE: CuratedLink[] = [
  {
    label: "Introduction",
    href: "/docs/introduction",
    description: "What Sero UI is, themes, localisation, and the agent workflow.",
  },
  {
    label: "Installation",
    href: "/docs/installation",
    description: "Install the package and run the interactive setup.",
  },
  {
    label: "CLI (init)",
    href: "/docs/cli",
    description: "Setup commands and generated configuration.",
  },
  {
    label: "Changelog",
    href: "/docs/changelog",
    description: "Released changes and additions.",
  },
];

const AI_AGENTS: CuratedLink[] = [
  {
    label: "Agent Setup",
    href: "/docs/agents/setup",
    description: "Supported agents, installed files, safe updates, and how prompts are routed.",
  },
  {
    label: "Skill File",
    href: "/docs/agents/skill-file",
    description: "How the native SKILL.md, shared guide, and reference files work together.",
  },
  {
    label: "llms.txt",
    href: "/docs/agents/llms-txt",
    description: "What this index is and how it differs from the installed agent skill.",
  },
];

function cleanOrigin(origin: string) {
  return origin.replace(/\/+$/, "");
}

function containsLinks(items: NavItem[]): boolean {
  return items.some((item) => Boolean(item.href) || (item.items ? containsLinks(item.items) : false));
}

function renderNavItems(items: NavItem[], base: string, lines: string[]) {
  for (const item of items) {
    if (item.href) {
      lines.push(`- [${item.label}](${base}${item.href})`);
      continue;
    }

    if (item.items && containsLinks(item.items)) {
      if (lines[lines.length - 1] !== "") lines.push("");
      lines.push(`### ${item.label}`, "");
      renderNavItems(item.items, base, lines);
    }
  }
}

/**
 * Builds the public /llms.txt index from the same navigation tree as the docs.
 * Component links are included only when the docs navigation marks them as available.
 */
export function buildLlmsTxt(origin: string) {
  const base = cleanOrigin(origin);
  const lines: string[] = [
    "# Sero UI",
    "",
    "> Sri Lanka-first React and Next.js component library by Vertexcore AI, with Bold, Clean, and Doodle themes (light & dark), Sinhala, English, and Tamil support, and an installable agent kit.",
    "",
    "Sero UI helps coding agents read project-specific instructions, use the configured theme and language, reuse real components, and verify changes with the project's own checks. This file is a documentation index for language models; it does not replace the agent skill installed in a project.",
    "",
    "## Start here",
    "",
    ...START_HERE.map((item) => `- [${item.label}](${base}${item.href}): ${item.description}`),
    "",
    "## AI Agents",
    "",
    ...AI_AGENTS.map((item) => `- [${item.label}](${base}${item.href}): ${item.description}`),
  ];

  for (const group of navGroups) {
    if (group.title === "Components" && containsLinks(group.items)) {
      lines.push("", "## Components", "");
      renderNavItems(group.items, base, lines);
    }

    if (group.title === "Customization" && containsLinks(group.items)) {
      lines.push("", "## Customization", "");
      renderNavItems(group.items, base, lines);
    }

    if (group.title === "Sri Lankan Localization" && containsLinks(group.items)) {
      lines.push("", "## Sri Lankan Localization", "");
      renderNavItems(group.items, base, lines);
    }
  }

  lines.push(
    "",
    "## Working with Sero UI in a project",
    "",
    "- Run the Sero UI setup once to write `sero.config.json` and the selected agent's native instruction entry.",
    "- The shared guide lives at `.sero/skills/sero-ui/SKILL.md`, with task references under `.sero/skills/sero-ui/references/`.",
    "- Read `sero.config.json` before UI work. Inspect components that are actually installed instead of assuming a documented component is available.",
    "- Use the project's existing package manager, test runner, and scripts. Do not add dependencies or test frameworks without approval.",
    "- For interactive documentation, start with the pages above instead of copying code from this index."
  );

  return lines.join("\n") + "\n";
}
