import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';

import {
  MANIFEST_PATH,
  buildAgentKit,
  installAgentKit,
} from '../lib/agent-kit/index.mjs';

async function makeProject(t) {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'sero-agent-kit-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  return dir;
}

async function readManifest(root) {
  return JSON.parse(await readFile(path.join(root, MANIFEST_PATH), 'utf8'));
}

function byPath(changes) {
  return Object.fromEntries(changes.map((change) => [change.path, change]));
}

test('builds the shared guide and only the selected native adapters', async () => {
  const kit = await buildAgentKit({ agents: ['opencode', 'claude'], version: '1.2.3' });

  assert.ok(kit.files.has('.sero/skills/sero-ui/SKILL.md'));
  assert.ok(kit.files.has('.sero/skills/sero-ui/references/testing.md'));
  assert.ok(kit.files.has('.opencode/skills/sero-ui/SKILL.md'));
  assert.ok(kit.files.has('.claude/skills/sero-ui/SKILL.md'));
  assert.equal(kit.files.has('.agents/skills/sero-ui/SKILL.md'), false);
  assert.equal(kit.files.has('.cursor/rules/sero-ui.mdc'), false);

  assert.match(kit.files.get('.sero/skills/sero-ui/SKILL.md'), /kit-version: "1\.2\.3"/);
  assert.match(
    kit.files.get('.opencode/skills/sero-ui/SKILL.md'),
    /Read `\.sero\/skills\/sero-ui\/SKILL\.md`/
  );

  assert.deepEqual([...kit.entries.keys()].sort(), ['AGENTS.md', 'CLAUDE.md']);
  assert.match(kit.entries.get('AGENTS.md'), /OpenCode: load the `sero-ui` skill/);
  assert.doesNotMatch(kit.entries.get('AGENTS.md'), /Claude Code:/);

  for (const [relativePath, content] of kit.files) {
    if (!relativePath.startsWith('.sero/')) continue;
    const referenced = [...content.matchAll(/\]\((references\/[^)]+)\)/g)].map((match) => match[1]);
    for (const reference of referenced) {
      assert.ok(
        kit.files.has(`.sero/skills/sero-ui/${reference}`),
        `${relativePath} points to missing ${reference}`
      );
    }
  }
});

test('Codex and Freebuff share one native skill and one AGENTS.md block', async () => {
  const kit = await buildAgentKit({ agents: ['codex', 'freebuff'], version: '1.0.0' });

  assert.ok(kit.files.has('.agents/skills/sero-ui/SKILL.md'));
  assert.deepEqual([...kit.entries.keys()], ['AGENTS.md']);
  const block = kit.entries.get('AGENTS.md');
  assert.match(block, /Freebuff: use `\/sero-ui`/);
  assert.match(block, /Codex: mention `\$sero-ui`/);
});

test('installs files and is idempotent on an unchanged rerun', async (t) => {
  const root = await makeProject(t);

  const first = await installAgentKit({
    projectRoot: root,
    agents: ['opencode'],
    version: '1.0.0',
  });

  assert.equal(byPath(first.changes)['.opencode/skills/sero-ui/SKILL.md'].kind, 'written');
  assert.equal(byPath(first.changes)['AGENTS.md'].kind, 'written');
  assert.equal(byPath(first.changes)[MANIFEST_PATH].kind, 'written');
  assert.match(await readFile(path.join(root, 'AGENTS.md'), 'utf8'), /sero-ui-agent-kit:start/);

  const manifest = await readManifest(root);
  assert.equal(manifest.kitVersion, '1.0.0');
  assert.deepEqual(manifest.agents, ['opencode']);
  assert.ok(manifest.files['.opencode/skills/sero-ui/SKILL.md']);
  assert.ok(manifest.entries['AGENTS.md'].hash);

  const second = await installAgentKit({
    projectRoot: root,
    agents: ['opencode'],
    version: '1.0.0',
  });

  assert.equal(second.changes.some((change) => change.kind !== 'unchanged'), false);
  assert.ok(second.changes.length > 10);
});

test('updates untouched files, preserves edited files, and records the new version', async (t) => {
  const root = await makeProject(t);
  await installAgentKit({ projectRoot: root, agents: ['opencode'], version: '1.0.0' });

  const adapterPath = path.join(root, '.opencode/skills/sero-ui/SKILL.md');
  const edited = (await readFile(adapterPath, 'utf8')) + '\nLocal OpenCode note.\n';
  await writeFile(adapterPath, edited, 'utf8');

  const result = await installAgentKit({
    projectRoot: root,
    agents: ['opencode'],
    version: '1.1.0',
  });
  const changes = byPath(result.changes);

  assert.equal(changes['.opencode/skills/sero-ui/SKILL.md'].kind, 'skipped');
  assert.equal(changes['.sero/skills/sero-ui/SKILL.md'].kind, 'updated');
  assert.equal(await readFile(adapterPath, 'utf8'), edited);

  const core = await readFile(path.join(root, '.sero/skills/sero-ui/SKILL.md'), 'utf8');
  assert.match(core, /kit-version: "1\.1\.0"/);
  assert.equal((await readManifest(root)).kitVersion, '1.1.0');
});

test('existing root instructions are untouched without confirmation', async (t) => {
  const root = await makeProject(t);
  const original = '# Team rules\n\nKeep this content.\n';
  await writeFile(path.join(root, 'AGENTS.md'), original, 'utf8');

  let prompted = 0;
  const result = await installAgentKit({
    projectRoot: root,
    agents: ['freebuff'],
    version: '1.0.0',
    confirm: async () => {
      prompted += 1;
      return false;
    },
  });

  assert.equal(prompted, 1);
  assert.equal(byPath(result.changes)['AGENTS.md'].kind, 'skipped');
  assert.equal(await readFile(path.join(root, 'AGENTS.md'), 'utf8'), original);
  assert.equal((await readManifest(root)).entries['AGENTS.md'], undefined);
});

test('confirmed root instructions keep their content and later updates need no prompt', async (t) => {
  const root = await makeProject(t);
  const original = '# Team rules\n\nKeep this content.\n';
  await writeFile(path.join(root, 'AGENTS.md'), original, 'utf8');

  const first = await installAgentKit({
    projectRoot: root,
    agents: ['codex'],
    version: '1.0.0',
    confirm: async () => true,
  });
  assert.equal(byPath(first.changes)['AGENTS.md'].kind, 'updated');

  const afterAppend = await readFile(path.join(root, 'AGENTS.md'), 'utf8');
  assert.ok(afterAppend.startsWith(original));
  assert.match(afterAppend, /Codex: mention `\$sero-ui`/);

  const second = await installAgentKit({
    projectRoot: root,
    agents: ['codex', 'cursor'],
    version: '1.0.0',
    confirm: async () => {
      throw new Error('Should not prompt while a managed block exists');
    },
  });
  assert.equal(byPath(second.changes)['AGENTS.md'].kind, 'updated');
  assert.ok(byPath(second.changes)['.cursor/rules/sero-ui.mdc'].kind === 'written');

  const afterUpdate = await readFile(path.join(root, 'AGENTS.md'), 'utf8');
  assert.ok(afterUpdate.startsWith(original));
  assert.match(afterUpdate, /Cursor: the `sero-ui` rule/);
  assert.equal(afterUpdate.match(/sero-ui-agent-kit:start/g).length, 1);
});

test('an edited managed block is skipped and the edit is kept', async (t) => {
  const root = await makeProject(t);
  await installAgentKit({ projectRoot: root, agents: ['claude'], version: '1.0.0' });

  const claudePath = path.join(root, 'CLAUDE.md');
  const edited = (await readFile(claudePath, 'utf8')).replace(
    '## Sero UI agent kit',
    '## My edited Sero section'
  );
  await writeFile(claudePath, edited, 'utf8');

  const result = await installAgentKit({
    projectRoot: root,
    agents: ['claude'],
    version: '1.0.0',
  });

  assert.equal(byPath(result.changes)['CLAUDE.md'].kind, 'skipped');
  assert.equal(await readFile(claudePath, 'utf8'), edited);
});

test('deselecting an agent keeps its files, manifest records, and root block', async (t) => {
  const root = await makeProject(t);
  await installAgentKit({
    projectRoot: root,
    agents: ['opencode', 'claude'],
    version: '1.0.0',
  });

  const claudePath = path.join(root, '.claude/skills/sero-ui/SKILL.md');
  const claudeContent = await readFile(claudePath, 'utf8');

  await installAgentKit({ projectRoot: root, agents: ['opencode'], version: '1.0.0' });

  assert.equal(await readFile(claudePath, 'utf8'), claudeContent);
  assert.match(await readFile(path.join(root, 'CLAUDE.md'), 'utf8'), /sero-ui-agent-kit:start/);

  const manifest = await readManifest(root);
  assert.deepEqual(manifest.agents, ['opencode']);
  assert.ok(manifest.files['.claude/skills/sero-ui/SKILL.md']);
  assert.ok(manifest.entries['CLAUDE.md'].hash);

  // Re-enabling the agent still recognises the old file as managed.
  const reenabled = await installAgentKit({
    projectRoot: root,
    agents: ['opencode', 'claude'],
    version: '1.0.0',
  });
  assert.equal(byPath(reenabled.changes)['.claude/skills/sero-ui/SKILL.md'].kind, 'unchanged');
});

test('rejects unknown agents', async () => {
  await assert.rejects(
    buildAgentKit({ agents: ['not-an-agent'], version: '1.0.0' }),
    /Unknown agent/
  );
});
