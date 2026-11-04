import { loadLocalEnvironment } from "./env.mjs";
loadLocalEnvironment();
const required = ["DATABASE_URL", "AUTH_SECRET", "ADMIN_EMAIL", "ADMIN_PASSWORD_HASH", "NEXT_PUBLIC_SITE_URL"];
const errors = required.filter(name => !process.env[name]?.trim()).map(name => `${name}: missing`);
if (process.env.AUTH_SECRET && process.env.AUTH_SECRET.length < 32) errors.push("AUTH_SECRET: too short");
if (process.env.ADMIN_PASSWORD_HASH && !/^\$2[aby]\$\d{2}\$[./A-Za-z0-9]{53}$/.test(process.env.ADMIN_PASSWORD_HASH)) errors.push("ADMIN_PASSWORD_HASH: invalid bcrypt format");
if (process.env.ADMIN_EMAIL && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(process.env.ADMIN_EMAIL)) errors.push("ADMIN_EMAIL: invalid format");
for (const name of ["DATABASE_URL", "DATABASE_MIGRATION_URL"]) {
 if (!process.env[name]) continue;
 try { const url=new URL(process.env[name]); if(!["postgres:","postgresql:"].includes(url.protocol)) throw Error(); }
 catch { errors.push(`${name}: invalid PostgreSQL URL`); }
}
if (process.env.NEXT_PUBLIC_SITE_URL) {
 try { const url = new URL(process.env.NEXT_PUBLIC_SITE_URL); if (process.argv.includes("--production") && (url.protocol !== "https:" || ["localhost", "127.0.0.1", "example.com"].includes(url.hostname))) throw Error(); }
 catch { errors.push("NEXT_PUBLIC_SITE_URL: invalid public HTTPS URL"); }
}
for (const group of [["RESEND_API_KEY","ADMIN_NOTIFICATION_EMAIL","NOTIFICATION_FROM_EMAIL"],["TWILIO_ACCOUNT_SID","TWILIO_AUTH_TOKEN","TWILIO_FROM_NUMBER","ADMIN_NOTIFICATION_PHONE"]]) {
 if (group.some(name=>process.env[name]) && !group.every(name=>process.env[name])) errors.push(`Notification group incomplete: ${group.join(", ")}`);
}
if(errors.length) { console.error(errors.join("\n")); process.exitCode=1; }
else console.log("Required configuration formats are valid. No database connection was attempted; no values were displayed.");
