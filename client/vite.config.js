import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite serves the React app during development and bundles it for production.
export default defineConfig({
  plugins: [react()],
  build: { rollupOptions: { treeshake: false } },
  server: {
    port: 5173,
  },
});
