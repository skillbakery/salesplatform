import { config } from 'dotenv';
config({ path: '.env.test' });
// Supplied with Lab 19. Runs before each test file, BEFORE the app is imported:
// it points the app at the disposable test database and a test-only secret.
process.env.APP_ENV = 'test';
process.env.DATABASE_URL =
  process.env.TEST_DATABASE_URL ?? 'postgres://postgres:postgres@localhost:5432/salesdb_test';
process.env.JWT_SECRET = 'test-only-secret';
