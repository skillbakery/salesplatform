import dotenv from 'dotenv';

// Load key=value pairs from server/.env into process.env (if the file exists).
dotenv.config();

// Every setting the server reads comes through this one module, with a default.
export const env = {
  port: Number(process.env.PORT ?? 3000),
  appEnv: process.env.APP_ENV ?? 'development',
};
