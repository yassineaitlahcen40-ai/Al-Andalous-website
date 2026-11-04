import { spawn } from "node:child_process";
import { randomBytes } from "node:crypto";
import { cp, access } from "node:fs/promises";
import assert from "node:assert/strict";
import bcrypt from "bcryptjs";
const port=3417;const base=`http://127.0.0.1:${port}`;
await cp(".next/static",".next/standalone/.next/static",{recursive:true});
try { await access("public"); await cp("public",".next/standalone/public",{recursive:true}); } catch {}
const password=randomBytes(24).toString("base64url");
const env={...process.env,PORT:String(port),HOSTNAME:"127.0.0.1",AUTH_SECRET:randomBytes(48).toString("base64url"),ADMIN_EMAIL:"smoke@example.invalid",ADMIN_PASSWORD_HASH:await bcrypt.hash(password,12)};
for(const name of ["DATABASE_URL","DATABASE_MIGRATION_URL","RESEND_API_KEY","TWILIO_AUTH_TOKEN"]) delete env[name];
const server=spawn(process.execPath,[".next/standalone/server.js"],{env,stdio:["ignore","ignore","ignore"]});
try {
 let ready=false;
 for(let i=0;i<100;i++) { try { if((await fetch(base+"/admin/login")).status===200){ready=true;break;} } catch {} await new Promise(r=>setTimeout(r,100)); }
 assert.ok(ready,"Production server did not start");
 for(const path of ["/en/shop","/fr/shop","/ar/shop","/en/product/9","/en/checkout","/media/design/logo.png","/media/kaftans-pics/86.jpeg","/media/kaftans-gallery/5-12.jpeg"]) assert.equal((await fetch(base+path)).status,200,path);
 for(const path of ["/media/lib/db.ts","/media/config/environment.example"]) assert.equal((await fetch(base+path)).status,404,path);
 assert.equal((await fetch(base+"/api/checkout",{method:"POST",headers:{"Content-Type":"application/json"},body:"{}"})).status,503);
 assert.equal((await fetch(base+"/api/admin/orders")).status,401);
 assert.equal((await fetch(base+"/api/admin/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:env.ADMIN_EMAIL,password:"wrong"})})).status,401);
 const login=await fetch(base+"/api/admin/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:env.ADMIN_EMAIL,password})});assert.equal(login.status,200);
 const cookie=login.headers.get("set-cookie");assert.ok(cookie?.includes("HttpOnly")&&cookie.includes("Secure")&&cookie.includes("SameSite=lax"));
 assert.equal((await fetch(base+"/api/admin/orders",{headers:{Cookie:cookie.split(";")[0]}})).status,503);
 const image=await fetch(base+"/_next/image?url=%2Fmedia%2Fkaftans-pics%2F9.jpeg&w=640&q=75");assert.equal(image.status,200);
 console.log("Production standalone smoke passed: 3 locales, catalogue/media/image optimizer, no-database checkout, rejected login, fresh in-memory admin login/session and protected orders API. No external database, notifications or real credentials used.");
} finally { server.kill(); }
