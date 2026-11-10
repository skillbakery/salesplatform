import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: { rollupOptions: { treeshake: false } },
  server: {
    port: 5173,
    // Development proxy: a request the page makes to /api/... is forwarded by
    // Vite to the Express server, so the browser sees a same-origin call.
    // Use it by setting VITE_API_BASE_URL=/api in client/.env.
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      },
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    css: false,
  },
});
