import { defineConfig } from 'tsup';

export default defineConfig({
  entry: {
    index: 'src/index.ts',
    l10n: 'src/l10n.ts',
    sketch: 'src/sketch.ts',
    motion: 'src/motion.ts',
  },
  format: ['esm'],
  dts: true,
  sourcemap: true,
  clean: true,
  treeshake: false,
  splitting: true,
  tsconfig: './tsconfig.json',
  banner: {
    js: '"use client";',
  },
  external: [
    'react',
    'react-dom',
    'react/jsx-runtime',
    /^motion(\/.*)?$/,
    /^@base-ui\/react(\/.*)?$/,
    'lucide-react',
    'drawably',
  ],
  onSuccess: 'node scripts/copy-styles.mjs',
});
