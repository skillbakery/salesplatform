import { defineConfig } from 'vitest/config';

// Server tests run in Node against a real test database, one file at a time
// (they share that database, so they must not run in parallel).
export default defineConfig({
  test: {
    environment: 'node',
    setupFiles: ['./tests/setup.js'],
    fileParallelism: false,
    hookTimeout: 30_000,
    testTimeout: 15_000,
  },
});
