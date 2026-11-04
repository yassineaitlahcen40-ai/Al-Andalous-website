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
 // Inspect the actual production HTML, not just metadata helper return values.
 for (const locale of ["ar","fr","en"]) {
  for(const suffix of ["","/shop","/collections","/about","/contact","/product/9"]) {
   const response=await fetch(base+`/${locale}${suffix}`,{headers:{"accept-language":"fr",Cookie:"locale=en","x-vercel-ip-country":"FR","User-Agent":"Googlebot"}});assert.equal(response.status,200);
   const html=await response.text();assert.ok(html.includes(`lang="${locale}"`));assert.equal((html.match(/<h1(?:\s|>)/g)||[]).length,1);
   const canonical=(html.match(/<link\b[^>]*>/g)||[]).filter(tag=>tag.includes('rel="canonical"'));assert.equal(canonical.length,1);assert.ok(canonical[0].includes(`https://atwabalandalous.com/${locale}${suffix}`));
   for(const language of ["ar","fr","en","x-default"])assert.ok(html.includes(`hrefLang="${language}"`)||html.includes(`hreflang="${language}"`));
   assert.ok(html.includes('property="og:url"'));assert.ok(!html.includes('name="robots" content="noindex'));
   if(suffix.startsWith('/product/')) {
    const scripts=[...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(m=>JSON.parse(m[1]));
    const product=scripts.find(data=>data['@type']==='Product');assert.ok(product);assert.equal(product.offers.priceCurrency,'MAD');assert.equal(product.offers.price,1800);assert.ok(!('availability' in product.offers));assert.ok(scripts.some(data=>data['@type']==='BreadcrumbList'));
   }
  }
  for(const suffix of ['/cart','/checkout']){const response=await fetch(base+`/${locale}${suffix}`);assert.ok(response.headers.get('x-robots-tag')?.includes('noindex'));assert.ok((await response.text()).includes('noindex'));}
 }
 const xml=await (await fetch(base+'/sitemap.xml')).text();assert.equal((xml.match(/<loc>/g)||[]).length,273);assert.ok(xml.includes('https://atwabalandalous.com/ar/product/86'));assert.ok(!xml.includes('/checkout'));
 const rules=await (await fetch(base+'/robots.txt')).text();assert.ok(rules.includes('Sitemap: https://atwabalandalous.com/sitemap.xml'));assert.ok(!rules.includes('Disallow: /ar'));
 const missing=await fetch(base+'/en/product/does-not-exist');assert.equal(missing.status,404);
 assert.ok((await fetch(base+'/admin/login')).headers.get('x-robots-tag')?.includes('noindex'));
 console.log("SEO production checks passed: localized HTML, one H1, canonical/alternates/OG, Product and breadcrumb JSON-LD, private noindex, 273-URL sitemap, robots and missing-product 404.");
 console.log("Production standalone smoke passed: 3 locales, catalogue/media/image optimizer, no-database checkout, rejected login, fresh in-memory admin login/session and protected orders API. No external database, notifications or real credentials used.");
} finally { server.kill(); }
