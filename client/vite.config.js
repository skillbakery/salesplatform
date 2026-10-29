import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite serves the React app during development and bundles it for production.
// The test block configures Vitest: a simulated browser (jsdom) and a setup file.
export default defineConfig({
  plugins: [react()],
  build: { rollupOptions: { treeshake: false } },
  server: {
    port: 5173,
  },
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    css: false,
  },
});
