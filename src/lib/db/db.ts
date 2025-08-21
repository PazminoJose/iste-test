import Database, { Database as DatabaseType } from "better-sqlite3";
import { envsServer } from "../config/envs.server";

let db: DatabaseType;

export function getDb() {
  if (!db) {
    db = new Database(envsServer.DATABASE_URL);
    db.pragma("journal_mode = WAL");
  }
  return db;
}
