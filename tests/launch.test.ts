import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";
import { PGlite } from "@electric-sql/pglite";
import { getProducts } from "../lib/products";
import { GET as media } from "../app/media/[folder]/[file]/route";
import { POST as checkout } from "../app/api/checkout/route";
import { verifyAdminCredentials } from "../lib/admin-auth";

test("launch checks run without any configured database",()=>assert.equal(process.env.DATABASE_URL,undefined));
test("all translated catalogue products retain prices, images and clean labels", async()=>{
 for(const locale of ["en","fr","ar"] as const) {
  const products=getProducts(locale);assert.equal(products.length,86);
  for(const p of products) { assert.ok(p.name);assert.ok(!/·\s*\d+$/.test(p.name));assert.ok(p.description);for(const s of p.sizes) assert.ok(s.price>=1300&&s.price<=3000);for(const image of p.images||[p.imageUrl]) await access(image.replace("/media/","")); }
 }
});
test("media assets work and project paths remain private",async()=>{
 for(const [folder,file,status] of [["design","logo.png",200],["kaftans-pics","9.jpeg",200],["lib","db.ts",404],["..",".env.local",404],["design","../.env.local",404],["constructor","package.json",404]] as const) {
  const response=await media(new Request("http://localhost/media/check/check"),{params:Promise.resolve({folder,file})});assert.equal(response.status,status);
 }
});
test("checkout fails closed without a database",async()=>{
 const response=await checkout(new Request("http://localhost/api/checkout",{method:"POST",body:"{}"}));assert.equal(response.status,503);assert.ok(!(await response.text()).includes("postgres"));
});
test("admin login fails closed without configured credentials",async()=>{assert.equal(await verifyAdminCredentials("test@example.invalid","not-a-real-password"),false);});
test("fresh PostgreSQL schema is repeatable, transactional and records order history",async()=>{
 const db=new PGlite();
 try {
  const schema=await readFile("db/schema.sql","utf8");await db.exec(schema);await db.exec(schema);
  const order=await db.query<{id:string;order_number:number}>(`INSERT INTO orders (customer_name,customer_phone,country,address_line_1,city,region,postal_code,subtotal,total,idempotency_key) VALUES ('Test customer','000','Morocco','Test address','Test city','Test region','00000',1800,1800,'test-order-key') RETURNING id,order_number`);
  assert.equal(Number(order.rows[0].order_number),1001);const id=order.rows[0].id;
  await db.query("UPDATE orders SET status='Confirmed' WHERE id=$1",[id]);
  const history=await db.query<{status:string}>("SELECT status FROM order_status_history WHERE order_id=$1 ORDER BY created_at,status",[id]);assert.deepEqual(history.rows.map(r=>r.status).sort(),["Confirmed","New"]);
  await assert.rejects(db.query("UPDATE orders SET status='Paid' WHERE id=$1",[id]));
  await assert.rejects(db.query("INSERT INTO order_items (order_id,product_id,product_name,product_image_url,size,quantity,unit_price_mad,line_total_mad) VALUES ($1,'9','Test','/test','S',0,1800,1800)",[id]));
  await assert.rejects(db.query(`INSERT INTO orders (customer_name,customer_phone,country,address_line_1,city,region,postal_code,subtotal,total,idempotency_key) VALUES ('Test','000','Morocco','Test','Test','Test','00000',1800,1800,'test-order-key')`));
  await assert.rejects(db.transaction(async tx=>{await tx.query("UPDATE orders SET status='Shipped' WHERE id=$1",[id]);throw Error("rollback test");}));
  const saved=await db.query<{status:string}>("SELECT status FROM orders WHERE id=$1",[id]);assert.equal(saved.rows[0].status,"Confirmed");
 } finally {await db.close();}
});
