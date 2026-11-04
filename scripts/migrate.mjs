import postgres from "postgres";
import { readFile } from "node:fs/promises";
import { loadLocalEnvironment } from "./env.mjs";
loadLocalEnvironment();
const connection = process.env.DATABASE_MIGRATION_URL;
if (!connection) { console.error("DATABASE_MIGRATION_URL is required. Use a NEW direct PostgreSQL connection in local configuration only."); process.exit(1); }
let sql;
try {
 const url = new URL(connection);
 if (!["postgres:","postgresql:"].includes(url.protocol) || url.hostname.includes("-pooler")) throw Error();
 const local = ["localhost","127.0.0.1","[::1]"].includes(url.hostname);
 sql = postgres(connection,{max:1,prepare:false,ssl:local ? false : {rejectUnauthorized:true},connect_timeout:10});
 const schema = await readFile(new URL("../db/schema.sql",import.meta.url),"utf8");
 await sql.begin(async tx=> { await tx`SELECT pg_advisory_xact_lock(hashtext('atwab_initial_schema'))`; await tx.unsafe(schema); });
 console.log("Schema applied transactionally. Connection details were not logged.");
} catch { console.error("Migration failed. Check the NEW direct connection, PostgreSQL permissions and schema; connection details are hidden."); process.exitCode=1; }
finally { if (sql) await sql.end({timeout:5}); }
