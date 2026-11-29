import { build } from 'vite';
import { copyFile } from 'node:fs/promises';
await build();
await copyFile('dist/nanoplayer.umd.js', 'dist/nanoplayer.umd.cjs');
await build({
  configFile: false,
  publicDir: false,
  plugins: [
    {
      name: 'external-core',
      enforce: 'pre',
      resolveId(source) {
        if (source === './NanoPlayer.js') return { id: 'nanoplayer', external: true };
      },
    },
  ],
  build: {
    emptyOutDir: false,
    lib: {
      entry: 'src/react.js',
      formats: ['es', 'cjs'],
      fileName: (format) => (format === 'es' ? 'react.js' : 'react.cjs'),
    },
    rollupOptions: { external: ['react', 'nanoplayer'], output: { exports: 'named' } },
  },
});
for (const name of ['index', 'react']) await copyFile(`types/${name}.d.ts`, `dist/${name}.d.ts`);
