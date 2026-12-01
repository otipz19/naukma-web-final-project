import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const seedPath = new URL('./db.seed.json', import.meta.url);
const dbPath = new URL('./db.json', import.meta.url);
const shouldReset = process.argv.includes('--reset');

if (shouldReset || !existsSync(dbPath)) {
  writeFileSync(dbPath, readFileSync(seedPath));
  console.log('Database created from seed: server/db.json');
}
