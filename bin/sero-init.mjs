#!/usr/bin/env node
import * as p from '@clack/prompts';
import figlet from 'figlet';
import gradient from 'gradient-string';
import { exec } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { access, mkdir, writeFile } from 'node:fs/promises';
import { promisify } from 'node:util';
import { installAgentKit } from '../lib/agent-kit/index.mjs';

const run = promisify(exec);
const packageJson = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));

const check = (value) => {
  if (p.isCancel(value)) {
    p.cancel('Sero UI setup cancelled.');
    process.exit(0);
  }
  return value;
};

const toOptions = (list) =>
  list.map(([label, value, meta]) => ({
    label,
    value,
    hint: meta?.hint,
  }));

// Font families grouped by full script name; each option shows its font-family / style hint.
const fontsByScript = {
  sinhala: [
    ['Noto Sans', 'noto-sans-sinhala', { pkg: 'noto-sans-sinhala', hint: "'Noto Sans Sinhala', sans-serif" }],
    ['Noto Serif', 'noto-serif-sinhala', { pkg: 'noto-serif-sinhala', hint: "'Noto Serif Sinhala', serif" }],
    ['Gemunu Libre', 'gemunu-libre-sin', { pkg: 'gemunu-libre', hint: "'Gemunu Libre', sans-serif · display" }],
    ['Abhaya Libre', 'abhaya-libre-sin', { pkg: 'abhaya-libre', hint: "'Abhaya Libre', serif · display" }],
    ['Yaldevi', 'yaldevi', { pkg: 'yaldevi', hint: "'Yaldevi', sans-serif · geometric" }],
    ['Stick No Bills', 'stick-no-bills-sin', { pkg: 'stick-no-bills', hint: "'Stick No Bills', sans-serif · poster" }],
    ['Maname', 'maname', { pkg: 'maname', hint: "'Maname', sans-serif · display" }],
    ['Google Sans', 'google-sans-sin', { pkg: null, hint: "'Google Sans', 'Noto Sans Sinhala', sans-serif" }],
    ['AF Sandarenu', 'af-sandarenu', { pkg: null, hint: "'AF Sandarenu', serif · local asset" }],
    ['TTFWARNA', 'ttfwarna', { pkg: null, hint: "'TTFWARNA', sans-serif · custom TTF" }],
  ],
  english: [
    ['UI Sans', 'ui-sans', { pkg: null, hint: "system-ui, -apple-system, sans-serif" }],
    ['Google Sans', 'google-sans-eng', { pkg: null, hint: "'Google Sans', sans-serif" }],
    ['Noto Sans', 'noto-sans', { pkg: 'noto-sans', hint: "'Noto Sans', sans-serif" }],
    ['Editorial Serif', 'editorial-serif', { pkg: null, hint: "'Editorial Serif', Georgia, serif" }],
    ['Abhaya Libre', 'abhaya-libre-eng', { pkg: 'abhaya-libre', hint: "'Abhaya Libre', serif" }],
    ['Gemunu Libre', 'gemunu-libre-eng', { pkg: 'gemunu-libre', hint: "'Gemunu Libre', sans-serif" }],
    ['Stick No Bills', 'stick-no-bills-eng', { pkg: 'stick-no-bills', hint: "'Stick No Bills', sans-serif" }],
    ['JetBrains Mono', 'jetbrains-mono', { pkg: 'jetbrains-mono', hint: "'JetBrains Mono', monospace" }],
  ],
  tamil: [
    ['Noto Sans', 'noto-sans-tamil', { pkg: 'noto-sans-tamil', hint: "'Noto Sans Tamil', sans-serif" }],
    ['Noto Serif', 'noto-serif-tamil', { pkg: 'noto-serif-tamil', hint: "'Noto Serif Tamil', serif" }],
    ['Baloo Thambi 2', 'baloo-thambi-2', { pkg: 'baloo-thambi-2', hint: "'Baloo Thambi 2', sans-serif" }],
    ['Anek Tamil', 'anek-tamil', { pkg: 'anek-tamil', hint: "'Anek Tamil', sans-serif · variable" }],
    ['Catamaran', 'catamaran', { pkg: 'catamaran', hint: "'Catamaran', sans-serif" }],
    ['Arima', 'arima', { pkg: 'arima', hint: "'Arima', serif · display" }],
    ['Kavivanar', 'kavivanar', { pkg: 'kavivanar', hint: "'Kavivanar', cursive · display" }],
    ['Google Sans', 'google-sans-tamil', { pkg: null, hint: "'Google Sans', 'Noto Sans Tamil', sans-serif" }],
  ],
};

const fontMetaMap = Object.fromEntries(
  Object.values(fontsByScript)
    .flat()
    .map(([label, value, meta]) => [value, { label, ...(meta || {}) }])
);

async function hasPackageJson() {
  try {
    await access('package.json');
    return true;
  } catch {
    return false;
  }
}

async function detectPackageManager() {
  for (const pm of ['pnpm', 'bun', 'yarn', 'npm']) {
    try {
      await run(`${pm} --version`);
      return pm;
    } catch {
      // try next
    }
  }
  return 'npm';
}

function getInstallCmd(pm, pkgs) {
  const list = pkgs.join(' ');
  if (pm === 'pnpm') return `pnpm add ${list}`;
  if (pm === 'bun') return `bun add ${list}`;
  if (pm === 'yarn') return `yarn add ${list}`;
  return `npm install ${list}`;
}

// 1. Banner
console.clear();

const colors = gradient(['#f46b7a', '#f6936c', '#f7c97e']);
const banner = (text) =>
  figlet.textSync(text, { font: 'Standard', width: 120 });

console.log(colors.multiline(banner('sero-ui')));
p.intro('Welcome to Sero UI — Lanka Brutal Installer');

// 2. Environment Check
const pkgExists = await hasPackageJson();
const pm = await detectPackageManager();

if (!pkgExists) {
  p.log.warn('No package.json found in the current directory.');
  const initPkg = check(
    await p.confirm({
      message: 'Initialize a new Node project here before installing Sero UI?',
      initialValue: true,
    })
  );

  if (initPkg) {
    const sInit = p.spinner();
    sInit.start('Initializing package.json...');
    await run('npm init -y');
    sInit.stop('Initialized package.json');
  }
}

// 3. Choose AI Coding Agents
const agents = check(
  await p.multiselect({
    message: 'Which coding agents do you use? (space = select, enter = next)',
    options: toOptions([
      ['OpenCode', 'opencode'],
      ['Claude Code', 'claude'],
      ['Freebuff', 'freebuff'],
      ['Gemini CLI', 'gemini'],
      ['Codex', 'codex'],
      ['Cursor', 'cursor'],
    ]),
    required: true,
  })
);

// 4. Choose Script Group (full names)
const script = check(
  await p.select({
    message: 'Choose a script group',
    initialValue: 'sinhala',
    options: toOptions([
      ['Sinhala', 'sinhala'],
      ['English', 'english'],
      ['Tamil', 'tamil'],
    ]),
  })
);

// 5. Choose Font Family from the Selected Script (with font-family hints)
const font = check(
  await p.select({
    message: `Choose a font family (${script})`,
    options: toOptions(fontsByScript[script]),
  })
);

// 6. Choose Style & Starter Pack
const stylePreset = check(
  await p.select({
    message: 'Choose default visual style',
    initialValue: 'brutal',
    options: toOptions([
      ['Lanka Brutal', 'brutal'],
      ['Clean Outline', 'outline'],
      ['Soft Tinted', 'tinted'],
    ]),
  })
);

const starterPack = check(
  await p.select({
    message: 'Choose starter modules to configure',
    initialValue: 'core-feedback-motion',
    options: toOptions([
      ['Core + Feedback + Motion', 'core-feedback-motion'],
      ['Cards & Layouts Only', 'cards-layouts'],
      ['Minimal Base Only', 'minimal'],
    ]),
  })
);

// 7. Confirmation Summary
const selectedFont = fontMetaMap[font];

p.note(
  [
    `Package Manager : ${pm}`,
    `Script         : ${script}`,
    `Font Family    : ${selectedFont.label} (${selectedFont.hint})`,
    `Style Preset   : ${stylePreset}`,
    `Starter Pack   : ${starterPack}`,
    `AI Agents      : ${agents.join(', ')}`,
  ].join('\n'),
  'Installation Plan'
);

// 8. Installation Progress
const s = p.spinner();

try {
  const packagesToInstall = ['motion'];
  if (selectedFont.pkg) {
    packagesToInstall.push(`@fontsource/${selectedFont.pkg}`);
  }

  s.start(`Installing ${packagesToInstall.join(', ')} via ${pm}...`);
  await new Promise((r) => setTimeout(r, 800));
  s.stop('Core & font packages installed');

  s.start('Writing sero.config.json...');
  const config = {
    name: 'sero-ui',
    script,
    font: {
      id: font,
      label: selectedFont.label,
      fontFamily: selectedFont.hint,
      fontsource: selectedFont.pkg ?? null,
    },
    stylePreset,
    starterPack,
    agents,
    accessibility: {
      respectReducedMotion: true,
      minTouchTargetPx: 44,
      sinhalaLineHeight: 1.65,
    },
  };

  await writeFile('sero.config.json', JSON.stringify(config, null, 2));
  await mkdir('.sero', { recursive: true });
  await writeFile(
    '.sero/agent-guide.json',
    JSON.stringify(
      {
        enabledAgents: agents,
        script,
        defaultStyle: stylePreset,
        fontLabel: selectedFont.label,
        fontFamily: selectedFont.hint,
        fontsourcePackage: selectedFont.pkg ?? null,
      },
      null,
      2
    )
  );
  s.stop('Configuration written');
} catch (err) {
  s.stop('Installation failed');
  p.log.error(err.message);
  process.exit(1);
}

// 9. Agent Kit Installation
let agentKit;
try {
  agentKit = await installAgentKit({
    projectRoot: process.cwd(),
    agents,
    version: packageJson.version,
    confirm: async ({ message }) =>
      check(
        await p.confirm({
          message,
          initialValue: false,
        })
      ),
  });
} catch (err) {
  p.log.error(`Agent kit installation failed: ${err.message}`);
  process.exit(1);
}

const symbolByKind = {
  written: '+',
  updated: '~',
  skipped: '!',
};

const changed = agentKit.changes.filter((change) => change.kind !== 'unchanged');
const unchangedCount = agentKit.changes.filter((change) => change.kind === 'unchanged').length;

if (changed.length > 0) {
  p.note(
    changed
      .map((change) => `${symbolByKind[change.kind]} ${change.path}${change.reason ? ` — ${change.reason}` : ''}`)
      .join('\n'),
    'Agent kit files (+ written, ~ updated, ! skipped)'
  );
}

const skippedCount = changed.filter((change) => change.kind === 'skipped').length;
if (unchangedCount > 0 || skippedCount > 0) {
  p.log.info(
    `${unchangedCount} agent kit file${unchangedCount === 1 ? '' : 's'} already up to date${skippedCount > 0 ? `; ${skippedCount} skipped to preserve local changes` : ''}.`
  );
}

// 10. Post-Install Guidance
if (selectedFont.pkg) {
  p.note(
    `import '@fontsource/${selectedFont.pkg}';\nimport { MotionConfig } from 'motion/react';\n\n/* CSS: font-family: ${selectedFont.hint}; */`,
    'Add this to your app'
  );
} else {
  p.note(
    `Font "${selectedFont.label}" has no automatic @fontsource package.\nPlace local/custom font files in your assets folder and declare @font-face.\n\n/* CSS: font-family: ${selectedFont.hint}; */`,
    'Custom font setup note'
  );
}

p.note(
  'Use the sero-ui skill to add a pricing card in the configured style and language, then run the relevant checks.',
  'Try it with your agent'
);

p.outro(colors('Sero UI is ready!'));