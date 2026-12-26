import { copyFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const PKG_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

await mkdir(path.join(PKG_DIR, 'dist'), { recursive: true });
await copyFile(
  path.join(PKG_DIR, 'src', 'styles.css'),
  path.join(PKG_DIR, 'dist', 'styles.css')
);
console.log('Copied src/styles.css -> dist/styles.css');
