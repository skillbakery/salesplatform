import dotenv from 'dotenv';

dotenv.config();

export const env = {
  port: Number(process.env.PORT ?? 3000),
  appEnv: process.env.APP_ENV ?? 'development',
  databaseUrl: process.env.DATABASE_URL ?? 'postgres://postgres:postgres@localhost:5432/salesdb',
  clientOrigin: process.env.CLIENT_ORIGIN ?? 'http://localhost:5173',
};
