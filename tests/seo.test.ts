import { test } from "node:test";
import assert from "node:assert/strict";
import { NextRequest } from "next/server";
import { getProducts } from "../lib/products";
import { createPageMetadata, createProductMetadata } from "../lib/metadata";
import { SITE_URL, SEO_LOCALES, pagePaths, type PageKey } from "../lib/seo";
import { productStructuredData, breadcrumbStructuredData, serializeJsonLd } from "../lib/structured-data";
import sitemap from "../app/sitemap";
import robots from "../app/robots";
import { proxy } from "../proxy";

test("all public metadata is unique, canonical and reciprocally localized",()=>{
 for(const locale of SEO_LOCALES) {
  const products=getProducts(locale);const titles=new Set<string>();const descriptions=new Set<string>();
  const pages=(['Home','Shop','Collections','About','Contact'] as PageKey[]).map(key=>({path:pagePaths[key],metadata:createPageMetadata(locale,key)}));
  pages.push(...products.map(product=>({path:`/product/${product.id}`,metadata:createProductMetadata(locale,product)})));
  for(const {path,metadata:m} of pages){
   assert.equal(m.alternates?.canonical,`${SITE_URL}/${locale}${path}`);assert.equal(m.robots && typeof m.robots==='object' && m.robots.index,true);
   for(const language of SEO_LOCALES) assert.equal(m.alternates?.languages?.[language],`${SITE_URL}/${language}${path}`);
   assert.equal(m.alternates?.languages?.['x-default'],`${SITE_URL}/en${path}`);assert.ok(m.openGraph);
   const title=String(m.title);assert.ok(title.length>10);assert.ok(m.description);assert.ok(!titles.has(title),title);assert.ok(!descriptions.has(m.description!),m.description!);titles.add(title);descriptions.add(m.description!);
  }
 }
});
test("public sitemap has exactly 273 language URLs and no private routes",()=>{
 const entries=sitemap();assert.equal(entries.length,273);assert.equal(new Set(entries.map(e=>e.url)).size,273);
 for(const entry of entries){assert.ok(entry.url.startsWith(SITE_URL+'/'));assert.ok(!/\/(admin|api|cart|checkout)(\/|$)/.test(entry.url));assert.equal(Object.keys(entry.alternates?.languages||{}).length,4);assert.equal(entry.lastModified,undefined);}
 assert.equal(robots().sitemap,SITE_URL+'/sitemap.xml');
});
test("product JSON-LD uses real MAD prices without fabricated availability or reviews",()=>{
 for(const locale of SEO_LOCALES)for(const product of getProducts(locale)){
  const data=productStructuredData(locale,product);assert.equal(data['@type'],'Product');assert.equal(data.name,product.name);assert.equal(data.offers.priceCurrency,'MAD');assert.equal(data.offers.price,product.defaultPrice);assert.equal(data.url,`${SITE_URL}/${locale}/product/${product.id}`);
  for(const property of ['availability','aggregateRating','review','material','countryOfOrigin'])assert.ok(!serializeJsonLd(data).includes('"'+property+'"'));
  assert.ok(!/handmade|hand.finished|silk|velvet|savoir.faire|fait.*main|مصنوع.*يدو|حرير|مخمل/i.test(product.description));
 }
});
test("breadcrumb positions, absolute URLs and safe JSON-LD serialization",()=>{
 const items=[{name:'Home',path:'/en'},{name:'Shop',path:'/en/shop'},{name:'Example',path:'/en/product/9'}];
 const data=breadcrumbStructuredData(items);assert.deepEqual(data.itemListElement.map(i=>i.position),[1,2,3]);assert.equal(data.itemListElement[2].item,SITE_URL+'/en/product/9');
 const value={name:'</script><script>alert(1)</script>'};const serialized=serializeJsonLd(value);assert.ok(!serialized.includes('<'));assert.deepEqual(JSON.parse(serialized),value);
});
test("explicit language URLs ignore conflicting language detection; private pages are noindex",()=>{
 for(const locale of SEO_LOCALES){
  const request=new NextRequest(`https://atwabalandalous.com/${locale}/shop`,{headers:{cookie:'locale=en','accept-language':'fr','x-vercel-ip-country':'FR'}});
  const response=proxy(request);assert.equal(response.headers.get('location'),null);assert.equal(response.headers.get('x-middleware-request-x-site-locale'),locale);
  for(const page of ['Cart','Checkout'] as const){const m=createPageMetadata(locale,page);assert.equal(m.robots && typeof m.robots==='object' && m.robots.index,false);const privateResponse=proxy(new NextRequest(`${SITE_URL}/${locale}${pagePaths[page]}`));assert.ok(privateResponse.headers.get('x-robots-tag')?.includes('noindex'));}
 }
 assert.ok(proxy(new NextRequest(SITE_URL+'/admin/login')).headers.get('x-robots-tag')?.includes('noindex'));
 const redirect=proxy(new NextRequest(SITE_URL,{headers:{'accept-language':'ar'}}));assert.equal(redirect.status,307);assert.ok(redirect.headers.get('vary')?.includes('Accept-Language'));
});
