import "server-only";

import fs from "node:fs";
import path from "node:path";
import Database from "better-sqlite3";
import { seedDatabase } from "./seed";

const globalForDb = globalThis as unknown as { develevateDb?: Database.Database };

function createDatabase() {
  const dataDir = path.join(process.cwd(), "data");
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

  const dbPath = process.env.DATABASE_PATH || path.join(dataDir, "develevate.db");
  const instance = new Database(dbPath);

  instance.pragma("journal_mode = WAL");
  instance.pragma("foreign_keys = ON");
  instance.pragma("busy_timeout = 5000");

  seedDatabase(instance);
  return instance;
}

export const db = globalForDb.develevateDb ?? createDatabase();

if (process.env.NODE_ENV !== "production") globalForDb.develevateDb = db;
