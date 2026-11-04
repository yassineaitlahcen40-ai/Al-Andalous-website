import type { Locale, Product } from "./types";
import { absoluteUrl } from "./seo";
export function serializeJsonLd(value:unknown) { return JSON.stringify(value).replace(/</g,"\\u003c"); }
export function productStructuredData(locale:Locale,product:Product) {
 const url=absoluteUrl(`/${locale}/product/${product.id}`);
 const prices=product.sizes.map(s=>s.price);
 const offers = Math.min(...prices)===Math.max(...prices)
  ? {"@type":"Offer",url,price:product.defaultPrice,priceCurrency:"MAD"}
  : {"@type":"AggregateOffer",url,lowPrice:Math.min(...prices),highPrice:Math.max(...prices),priceCurrency:"MAD",offerCount:product.sizes.length};
 return {"@context":"https://schema.org","@type":"Product","@id":`${url}#product`,url,name:product.name,description:product.description,image:(product.images||[product.imageUrl]).map(absoluteUrl),brand:{"@type":"Brand",name:"Al Andalous"},offers};
}
export function breadcrumbStructuredData(items:{name:string;path:string}[]) {
 return {"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:items.map((item,index)=>({"@type":"ListItem",position:index+1,name:item.name,item:absoluteUrl(item.path)}))};
}
