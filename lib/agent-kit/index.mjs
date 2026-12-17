import { createHash } from 'node:crypto';
import { access, mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const MODULE_DIR = path.dirname(fileURLToPath(import.meta.url));
const TEMPLATE_DIR = path.join(MODULE_DIR, 'templates');
const CORE_DIR = path.join(TEMPLATE_DIR, 'core');

export const KIT_SCHEMA_VERSION = 1;
export const CORE_GUIDE_PATH = '.sero/skills/sero-ui/SKILL.md';
export const MANIFEST_PATH = '.sero/install-manifest.json';

const BLOCK_START = '<!-- sero-ui-agent-kit:start -->';
const BLOCK_END = '<!-- sero-ui-agent-kit:end -->';
const BLOCK_PATTERN = /<!-- sero-ui-agent-kit:start -->[\s\S]*?<!-- sero-ui-agent-kit:end -->/;

const CORE_FILES = [
  'SKILL.md',
  'references/project.md',
  'references/themes.md',
  'references/components.md',
  'references/accessibility.md',
  'references/motion.md',
  'references/testing.md',
  'references/security.md',
  'references/prompts.md',
  'references/troubleshooting.md',
];

/**
 * Native discovery locations verified against each product's documentation.
 * Shared native locations (`.agents/skills`, `AGENTS.md`) are deduplicated at install time.
 */
export const AGENT_TARGETS = {
  opencode: {
    label: 'OpenCode',
    adapter: 'opencode',
    skill: '.opencode/skills/sero-ui/SKILL.md',
    entry: 'AGENTS.md',
    invocation: 'OpenCode: load the `sero-ui` skill (or mention `@sero-ui`)',
  },
  claude: {
    label: 'Claude Code',
    adapter: 'claude',
    skill: '.claude/skills/sero-ui/SKILL.md',
    entry: 'CLAUDE.md',
    invocation: 'Claude Code: use `/sero-ui`',
  },
  freebuff: {
    label: 'Freebuff',
    adapter: 'agents',
    skill: '.agents/skills/sero-ui/SKILL.md',
    entry: 'AGENTS.md',
    invocation: 'Freebuff: use `/sero-ui`',
  },
  gemini: {
    label: 'Gemini CLI',
    adapter: 'gemini',
    skill: '.gemini/skills/sero-ui/SKILL.md',
    entry: 'GEMINI.md',
    invocation: 'Gemini CLI: ask it to activate the `sero-ui` skill',
  },
  codex: {
    label: 'Codex',
    adapter: 'agents',
    skill: '.agents/skills/sero-ui/SKILL.md',
    entry: 'AGENTS.md',
    invocation: 'Codex: mention `$sero-ui`',
  },
  cursor: {
    label: 'Cursor',
    adapter: 'cursor',
    rule: '.cursor/rules/sero-ui.mdc',
    entry: 'AGENTS.md',
    invocation: 'Cursor: the `sero-ui` rule applies when relevant',
  },
};

export function getAgentTarget(agent) {
  const target = AGENT_TARGETS[agent];
  if (!target) {
    throw new Error(`Unknown agent "${agent}". Expected one of: ${Object.keys(AGENT_TARGETS).join(', ')}`);
  }
  return target;
}

function sha256(value) {
  return createHash('sha256').update(value.replace(/\r\n/g, '\n'), 'utf8').digest('hex');
}

function applyVersion(template, version) {
  return template.replaceAll('{{KIT_VERSION}}', version);
}

async function readTemplate(...segments) {
  return readFile(path.join(TEMPLATE_DIR, ...segments), 'utf8');
}

/** Builds the complete set of files without touching the filesystem. */
export async function buildAgentKit({ agents, version }) {
  if (!Array.isArray(agents)) {
    throw new TypeError('agents must be an array of agent names');
  }
  if (typeof version !== 'string' || !version.trim()) {
    throw new TypeError('version must be a non-empty string');
  }

  for (const agent of agents) getAgentTarget(agent);

  const files = new Map();
  const adapterByPath = new Map();
  const entries = new Map();

  if (agents.length === 0) return { files, entries, entryAgents: new Map() };

  for (const relativePath of CORE_FILES) {
    const content = await readFile(path.join(CORE_DIR, relativePath), 'utf8');
    files.set(`.sero/skills/sero-ui/${relativePath}`, applyVersion(content, version));
  }

  for (const agent of [...new Set(agents)]) {
    const target = getAgentTarget(agent);
    const nativePath = target.skill ?? target.rule;
    const previousAdapter = adapterByPath.get(nativePath);

    if (previousAdapter && previousAdapter !== target.adapter) {
      throw new Error(`Native path collision at ${nativePath} between unrelated adapters`);
    }
    if (!previousAdapter) {
      adapterByPath.set(nativePath, target.adapter);
      const adapter = await readTemplate('agents', `${target.adapter}.md`);
      files.set(nativePath, applyVersion(adapter, version));
    }

    const existingAgents = entries.get(target.entry) ?? [];
    existingAgents.push(agent);
    entries.set(target.entry, existingAgents);
  }

  const blocks = new Map();
  for (const [entryPath, selectedAgents] of entries) {
    const lines = [
      BLOCK_START,
      '## Sero UI agent kit',
      '',
      'This project uses Sero UI. Before creating, changing, or reviewing UI, read `.sero/skills/sero-ui/SKILL.md` and follow only the references needed for the task.',
      '',
      ...selectedAgents.map((agent) => `- ${getAgentTarget(agent).invocation}.`),
      '',
      'Use the configured preset, font, script, and accessibility settings. Inspect real installed components before using them, run the project\'s actual checks, and do not add packages or modify files outside the task without permission.',
      '',
      'This block is maintained by the Sero UI installer. Edit outside the markers instead of editing inside them.',
      BLOCK_END,
    ];
    blocks.set(entryPath, lines.join('\n'));
  }

  return { files, entries: blocks, entryAgents: entries };
}

async function pathExists(target) {
  try {
    await access(target);
    return true;
  } catch {
    return false;
  }
}

async function readJsonIfExists(target) {
  let raw;
  try {
    raw = await readFile(target, 'utf8');
  } catch (error) {
    if (error.code === 'ENOENT') return null;
    throw error;
  }

  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      throw new Error('manifest is not an object');
    }
    return parsed;
  } catch {
    throw new Error(`Cannot read ${target}. Fix or remove the file before running Sero UI setup again.`);
  }
}

function detectEol(value) {
  return value.includes('\r\n') ? '\r\n' : '\n';
}

function toEol(value, eol) {
  return value.replace(/\r\n/g, '\n').replace(/\n/g, eol);
}

function appendManagedBlock(existing, block) {
  const eol = detectEol(existing);
  const nextBlock = toEol(block, eol);
  if (existing.length === 0) return nextBlock + eol;
  if (existing.endsWith('\n')) return existing + eol + nextBlock + eol;
  return existing + eol + eol + nextBlock + eol;
}

function safeProjectPath(projectRoot, relativePath) {
  const root = path.resolve(projectRoot);
  const target = path.resolve(root, relativePath);
  if (target !== root && !target.startsWith(root + path.sep)) {
    throw new Error(`Refusing to write outside the project: ${relativePath}`);
  }
  return target;
}

/**
 * Installs the agent kit into a project. Generated files are only replaced when their
 * current checksum matches the previously installed checksum. Root instruction files
 * without a Sero UI block are never modified unless `confirm` returns true.
 */
export async function installAgentKit({
  projectRoot,
  agents,
  version,
  confirm = async () => false,
}) {
  const root = path.resolve(projectRoot);
  const kit = await buildAgentKit({ agents, version });
  const manifestTarget = path.join(root, MANIFEST_PATH);
  const previousManifest = await readJsonIfExists(manifestTarget);

  const previousFiles = previousManifest?.files && typeof previousManifest.files === 'object'
    ? previousManifest.files
    : {};
  const previousEntries = previousManifest?.entries && typeof previousManifest.entries === 'object'
    ? previousManifest.entries
    : {};
  const nextFiles = { ...previousFiles };
  const nextEntries = { ...previousEntries };
  const changes = [];

  if (agents.length === 0) {
    return { changes, manifestPath: MANIFEST_PATH, manifestWritten: false };
  }

  for (const [relativePath, content] of kit.files) {
    const target = safeProjectPath(root, relativePath);
    const desiredHash = sha256(content);
    const previousHash = previousFiles[relativePath];
    await mkdir(path.dirname(target), { recursive: true });

    if (!(await pathExists(target))) {
      await writeFile(target, content, 'utf8');
      nextFiles[relativePath] = desiredHash;
      changes.push({ path: relativePath, kind: 'written' });
      continue;
    }

    const existing = await readFile(target, 'utf8');
    const existingHash = sha256(existing);

    if (existingHash === desiredHash) {
      nextFiles[relativePath] = desiredHash;
      changes.push({ path: relativePath, kind: 'unchanged' });
    } else if (previousHash && existingHash === previousHash) {
      await writeFile(target, content, 'utf8');
      nextFiles[relativePath] = desiredHash;
      changes.push({ path: relativePath, kind: 'updated' });
    } else {
      changes.push({
        path: relativePath,
        kind: 'skipped',
        reason: 'File was modified or already exists and is not managed by this installer.',
      });
    }
  }

  for (const [relativePath, block] of kit.entries) {
    const target = safeProjectPath(root, relativePath);
    const desiredHash = sha256(block);
    const previousHash = previousEntries[relativePath]?.hash;
    const selectedAgents = kit.entryAgents.get(relativePath) ?? [];
    await mkdir(path.dirname(target), { recursive: true });

    if (!(await pathExists(target))) {
      await writeFile(target, block + '\n', 'utf8');
      nextEntries[relativePath] = { hash: desiredHash };
      changes.push({ path: relativePath, kind: 'written' });
      continue;
    }

    const existing = await readFile(target, 'utf8');
    const existingBlock = existing.match(BLOCK_PATTERN)?.[0] ?? null;

    if (existingBlock) {
      const existingHash = sha256(existingBlock);
      const eol = detectEol(existing);
      const desiredBlock = toEol(block, eol);

      if (existingHash === desiredHash) {
        nextEntries[relativePath] = { hash: desiredHash };
        changes.push({ path: relativePath, kind: 'unchanged' });
      } else if (previousHash && existingHash === previousHash) {
        const updated = existing.replace(BLOCK_PATTERN, () => desiredBlock);
        await writeFile(target, updated, 'utf8');
        nextEntries[relativePath] = { hash: desiredHash };
        changes.push({ path: relativePath, kind: 'updated' });
      } else {
        changes.push({
          path: relativePath,
          kind: 'skipped',
          reason: 'The Sero UI block was edited or is not recorded in the install manifest.',
        });
      }
      continue;
    }

    const labels = selectedAgents.map((agent) => getAgentTarget(agent).label).join(', ');
    const allowed = await confirm({
      path: relativePath,
      agents: selectedAgents,
      message: `${relativePath} already exists. Append the managed Sero UI section for ${labels}? Existing content will be kept.`,
    });

    if (!allowed) {
      changes.push({
        path: relativePath,
        kind: 'skipped',
        reason: 'Existing file was left unchanged because appending was not confirmed.',
      });
      continue;
    }

    await writeFile(target, appendManagedBlock(existing, block), 'utf8');
    nextEntries[relativePath] = { hash: desiredHash };
    changes.push({ path: relativePath, kind: 'updated' });
  }

  const nextManifest = {
    schemaVersion: KIT_SCHEMA_VERSION,
    kitVersion: version,
    seroVersion: version,
    agents: [...new Set(agents)],
    files: nextFiles,
    entries: nextEntries,
  };

  const manifestExists = await pathExists(manifestTarget);
  await writeFile(manifestTarget, JSON.stringify(nextManifest, null, 2) + '\n', 'utf8');
  if (!manifestExists) changes.push({ path: MANIFEST_PATH, kind: 'written' });

  return { changes, manifestPath: MANIFEST_PATH, manifestWritten: true };
}
