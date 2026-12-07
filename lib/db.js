import { DatabaseSync } from 'node:sqlite';
import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
export function db() {
  const path = process.env.DB_PATH || 'data/korpokot.sqlite';
  mkdirSync(dirname(path), { recursive: true });
  const connection = new DatabaseSync(path);
  connection.exec('CREATE TABLE IF NOT EXISTS cats (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, position TEXT NOT NULL, department TEXT NOT NULL, status TEXT NOT NULL)');
  return connection;
}
export function query(fn) { const connection = db(); try { return fn(connection); } finally { connection.close(); } }
