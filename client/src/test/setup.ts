// Supplied with Lab 9. Runs before every test file.
// Adds DOM matchers such as toBeInTheDocument() and unmounts after each test.
import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

afterEach(() => {
  cleanup();
  localStorage.clear();
});
