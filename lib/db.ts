import postgres from "postgres";

const databaseUrl = process.env.DATABASE_URL;

export const isDatabaseConfigured = Boolean(databaseUrl);

export class DatabaseNotConfiguredError extends Error {
  constructor() {
    super("DATABASE_URL is not configured.");
    this.name = "DatabaseNotConfiguredError";
  }
}

export const sql = postgres(databaseUrl || "postgres://invalid.invalid/invalid", {
  ssl: databaseUrl && ["localhost", "127.0.0.1", "[::1]"].includes(new URL(databaseUrl).hostname) ? false : { rejectUnauthorized: true },
  max: 2,
  idle_timeout: 20,
  connect_timeout: 10,
  prepare: false
});

export function requireDatabase() {
  if (!isDatabaseConfigured) {
    throw new DatabaseNotConfiguredError();
  }
}

export function formatOrderNumber(orderNumber: number | string) {
  return `ALA-${orderNumber}`;
}