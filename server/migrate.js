import 'dotenv/config';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import pool from './src/config/database.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function migrate() {
  const migrationsDir = path.join(__dirname, 'migrations');
  const files = (await fs.readdir(migrationsDir))
    .filter((file) => file.endsWith('.sql'))
    .sort();

  for (const file of files) {
    const migrationPath = path.join(migrationsDir, file);
    const sql = await fs.readFile(migrationPath, 'utf8');
    await pool.query(sql);
    console.log(`Migration berhasil dijalankan: ${file}`);
  }
}

migrate()
  .catch((error) => {
    console.error('Migration gagal:', error.message);
    process.exitCode = 1;
  })
  .finally(() => pool.end());
