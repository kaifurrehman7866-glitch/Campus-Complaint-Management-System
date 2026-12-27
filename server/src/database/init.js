import fs from 'node:fs';
import path from 'node:path';
import { openDatabase } from './database.js';
import { seedAdmin } from './seed.js';

export function initializeDatabase(db) {
  const schemaPath = fs.existsSync(path.resolve(process.cwd(), 'database/schema.sql'))
    ? path.resolve(process.cwd(), 'database/schema.sql')
    : path.resolve(process.cwd(), '../database/schema.sql');
  const schema = fs.readFileSync(schemaPath, 'utf8');
  db.exec(schema);
  seedAdmin(db);
  return db;
}
