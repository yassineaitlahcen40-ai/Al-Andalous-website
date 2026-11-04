import { existsSync } from "node:fs";
export function loadLocalEnvironment() {
  for (const file of [".env.local", ".env.admin.local"]) {
    if (existsSync(file)) process.loadEnvFile(file);
  }
}
