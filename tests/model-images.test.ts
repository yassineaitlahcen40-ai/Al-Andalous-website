import { test } from "node:test";
import assert from "node:assert/strict";
import { access } from "node:fs/promises";
import { getProducts } from "../lib/products";
import modelImages from "../lib/model-images.json";

test("matched model covers lead each gallery, with the existing product photo second",async()=>{
 const mapping=modelImages as Record<string,string[]>;
 assert.equal(Object.keys(mapping).length,82);
 assert.equal(Object.values(mapping).flat().length,92);
 for(const locale of ["en","fr","ar"] as const) for(const product of getProducts(locale)) {
  const images=product.images!; const models=mapping[product.id];
  assert.equal(product.imageUrl,images[0]);
  assert.equal(new Set(images).size,images.length);
  if(models){assert.equal(images[0],models[0]);assert.ok(images[1].startsWith(`/media/kaftans-pics/${product.id}.`));for(const image of models)assert.ok(images.includes(image));}
  else assert.ok(product.imageUrl.startsWith(`/media/kaftans-pics/${product.id}.`));
  for(const image of images)await access(image.replace('/media/',''));
 }
});
