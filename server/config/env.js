import dotenv from 'dotenv';

dotenv.config();

const appEnv = process.env.APP_ENV ?? 'development';

// In production every secret must come from the environment - no fallbacks.
if (appEnv === 'production') {
  const missing = ['DATABASE_URL', 'JWT_SECRET', 'CLIENT_ORIGIN'].filter((name) => !process.env[name]);
  if (missing.length > 0) {
    throw new Error(`Missing required production settings: ${missing.join(', ')}`);
  }
}

export const env = {
  port: Number(process.env.PORT ?? 3000),
  appEnv,
  isProduction: appEnv === 'production',
  isTest: appEnv === 'test',
  databaseUrl: process.env.DATABASE_URL ?? 'postgres://postgres:postgres@localhost:5432/salesdb',
  clientOrigin: process.env.CLIENT_ORIGIN ?? 'http://localhost:5173',
  jwtSecret: process.env.JWT_SECRET ?? 'dev-only-secret-do-not-use-in-production',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? '8h',
  trustProxy: Number(process.env.TRUST_PROXY ?? 0),
};
