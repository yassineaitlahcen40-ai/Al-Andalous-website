import { test } from "node:test";
import assert from "node:assert/strict";
import { isSavedOrderResponse } from "../lib/checkout-result";
import { dictionary } from "../lib/i18n";

test("only a successful saved request with a reference and total can clear the cart and show success", () => {
 assert.equal(isSavedOrderResponse({ok:true},{orderNumber:"ALA-1001",total:1800}),true);
 for(const result of [{},{error:"Save failed"},{orderNumber:"ALA-1001"},{orderNumber:"ALA-1001",total:NaN}]) assert.equal(isSavedOrderResponse({ok:true},result),false);
 assert.equal(isSavedOrderResponse({ok:false},{orderNumber:"ALA-1001",total:1800}),false);
});
test("all languages describe a request and included delivery",()=>{
 for(const locale of ["en","fr","ar"] as const) {
  assert.ok(dictionary[locale].checkout.orderReceivedNote);
  assert.ok(dictionary[locale].checkout.deliveryFee);
 }
 assert.equal(dictionary.en.common.placeOrder,"Submit order request");
 assert.equal(dictionary.en.checkout.deliveryFee,"Delivery included");
});
