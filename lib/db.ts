import postgres from "postgres";

const databaseUrl = process.env.DATABASE_URL;

export const isDatabaseConfigured = Boolean(databaseUrl);

export class DatabaseNotConfiguredError extends Error {
  constructor() {
    super("DATABASE_URL is not configured.");
    this.name = "DatabaseNotConfiguredError";
  }
}

export const sql = postgres(databaseUrl || "postgres://invalid:invalid@invalid.invalid/invalid", {
  ssl: databaseUrl?.includes("localhost") ? false : "require",
  max: 5,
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