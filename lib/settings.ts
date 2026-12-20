import "server-only";

import { db } from "./db";

export function getSetting(key: string, fallback = "") {
  const row = db.prepare("SELECT value FROM settings WHERE key = ?").get(key) as
    | { value: string }
    | undefined;
  return row?.value ?? fallback;
}

export function getSettings() {
  return Object.fromEntries(
    (db.prepare("SELECT key, value FROM settings").all() as Array<{
      key: string;
      value: string;
    }>).map((row) => [row.key, row.value]),
  );
}
