import { defineConfig } from 'vite';
export default defineConfig({
  publicDir: false,
  build: {
    lib: {
      entry: 'src/index.js',
      name: 'NanoPlayer',
      formats: ['es', 'umd'],
      fileName: (format) => `nanoplayer.${format}.js`,
      cssFileName: 'nanoplayer',
    },
    rollupOptions: { output: { exports: 'default' } },
  },
});
