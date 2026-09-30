import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import bcrypt from "bcryptjs";

const terminal = readline.createInterface({ input, output });
const password = await terminal.question("Admin password (input is visible in this terminal): ");
terminal.close();

if (password.length < 12) {
  throw new Error("Use an admin password with at least 12 characters.");
}

console.log(await bcrypt.hash(password, 12));