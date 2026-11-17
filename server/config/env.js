import dotenv from 'dotenv';

dotenv.config();

const appEnv = process.env.APP_ENV ?? 'development';

if (appEnv === 'production' && !process.env.JWT_SECRET) {
  throw new Error('JWT_SECRET must be set in production.');
}

export const env = {
  port: Number(process.env.PORT ?? 3000),
  appEnv,
  databaseUrl: process.env.DATABASE_URL ?? 'postgres://postgres:postgres@localhost:5432/salesdb',
  clientOrigin: process.env.CLIENT_ORIGIN ?? 'http://localhost:5173',
  // The fallback exists only so a fresh clone runs locally; production refuses it above.
  jwtSecret: process.env.JWT_SECRET ?? '3c10c35169ae6340fec18ec6c09aa295823cbd82377af8d71e464ac7718d9c31ba9976674f09bed7d5a2b3caf661436a',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? '8h',
};
