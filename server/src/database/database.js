import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import dotenv from 'dotenv';

const projectRoot = path.basename(process.cwd()) === 'server'
  ? path.resolve(process.cwd(), '..')
  : path.resolve(process.cwd());
dotenv.config({ path: path.join(projectRoot, '.env') });

export function openDatabase(dbPath) {
  const databaseName = dbPath || process.env.DATABASE_PATH || 'campus_complaint.sqlite';
  const resolved = path.isAbsolute(databaseName)
    ? databaseName
    : path.resolve(projectRoot, databaseName);
  fs.mkdirSync(path.dirname(resolved), { recursive: true });
  const db = new DatabaseSync(resolved);
  db.exec('PRAGMA foreign_keys = ON');
  db.exec('PRAGMA journal_mode = WAL');
  return db;
}
