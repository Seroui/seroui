import { cp, mkdir, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const PKG_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ROOT_DIR = path.resolve(PKG_DIR, '..', '..');

async function main() {
  // Sync CLI binary
  await mkdir(path.join(PKG_DIR, 'bin'), { recursive: true });
  await cp(
    path.join(ROOT_DIR, 'bin', 'sero-init.mjs'),
    path.join(PKG_DIR, 'bin', 'sero-init.mjs'),
    { force: true }
  );

  // Sync Agent Kit (index.mjs + all agent/core/reference .md templates)
  const targetAgentKit = path.join(PKG_DIR, 'lib', 'agent-kit');
  await rm(targetAgentKit, { recursive: true, force: true });
  await mkdir(path.dirname(targetAgentKit), { recursive: true });
  await cp(path.join(ROOT_DIR, 'lib', 'agent-kit'), targetAgentKit, {
    recursive: true,
    force: true,
  });

  // Sync README & LICENSE for npmjs.com display
  await cp(path.join(ROOT_DIR, 'README.md'), path.join(PKG_DIR, 'README.md'), {
    force: true,
  });
  await cp(path.join(ROOT_DIR, 'LICENSE'), path.join(PKG_DIR, 'LICENSE'), {
    force: true,
  });

  console.log('Synced CLI, Agent Kit templates, README.md, and LICENSE into packages/sero-ui.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
