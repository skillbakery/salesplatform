// Supplied with Lab 19. Rebuilds the test database from schema.sql + seed.sql so
// every test file starts from the same known rows.
import { readFile } from 'node:fs/promises';
import { pool } from '../../db/pool.js';

const dbDir = new URL('../../db/', import.meta.url);

export async function resetDatabase() {
  const schema = await readFile(new URL('schema.sql', dbDir), 'utf8');
  const seed = await readFile(new URL('seed.sql', dbDir), 'utf8');
  await pool.query(schema); // a parameter-free multi-statement script is allowed
  await pool.query(seed);
}
