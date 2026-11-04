"use client";
import { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import { dictionary } from "@/lib/i18n";
import { storefront } from "@/lib/storefront";
import type { Locale, Product } from "@/lib/types";
import { ProductGrid } from "./product-grid";
export function ShopBrowser({locale,products}:{locale:Locale;products:Product[]}) {
 const [query,setQuery] = useState(""); const [sort,setSort] = useState("featured"); const [size,setSize] = useState("");
 const [limit,setLimit] = useState(24);
 useEffect(()=>setLimit(24),[query,size,sort]);
 const c = storefront(locale); const t = dictionary[locale];
 const sizes = Array.from(new Set(products.flatMap(p=>p.sizes.map(s=>s.size))));
 const shown = useMemo(()=> {
  const result=products.filter(p=>(`${p.name} ${p.description}`.toLocaleLowerCase(locale).includes(query.trim().toLocaleLowerCase(locale))) && (!size || p.sizes.some(s=>s.size===size)));
  return result.sort((a,b)=>sort === "low" ? a.defaultPrice-b.defaultPrice : sort === "high" ? b.defaultPrice-a.defaultPrice : sort === "name" ? a.name.localeCompare(b.name,locale) : 0);
 },[products,query,size,sort,locale]);
 function reset(){setQuery("");setSize("");setSort("featured");}
 return <><div className="mb-8 grid items-end gap-4 rounded-2xl border border-[#e5e1d8] bg-white p-5 md:grid-cols-[1fr,180px,220px]">
  <label className="text-sm font-semibold"><span className="mb-2 block">{c.search}</span><span className="relative block"><Search aria-hidden="true" className="absolute start-3 top-3.5 h-5 w-5 text-emerald"/><input type="search" value={query} onChange={e=>setQuery(e.target.value)} className="input-base ps-10" placeholder={c.search}/></span></label>
  <label className="text-sm font-semibold"><span className="mb-2 block">{t.common.selectSize}</span><select value={size} onChange={e=>setSize(e.target.value)} className="input-base"><option value="">{locale === "ar" ? "كل المقاسات" : locale === "fr" ? "Toutes les tailles" : "All sizes"}</option>{sizes.map(s=><option key={s}>{s}</option>)}</select></label>
  <label className="text-sm font-semibold"><span className="mb-2 block">{t.common.sortBy}</span><select value={sort} onChange={e=>setSort(e.target.value)} className="input-base"><option value="featured">{c.recommended}</option><option value="low">{c.low}</option><option value="high">{c.high}</option><option value="name">{c.name}</option></select></label>
 </div><div className="mb-6 flex items-center justify-between gap-3 text-sm"><p role="status">{shown.length} {c.results}</p>{(query || size || sort!=="featured") && <button className="underline underline-offset-4" onClick={reset}>{c.reset}</button>}</div>{shown.length ? <><ProductGrid headingLevel={2} locale={locale} products={shown.slice(0,limit)}/>{shown.length>limit && <div className="mt-10 text-center"><button type="button" className="btn-secondary" onClick={()=>setLimit(n=>n+24)}>{locale === "ar" ? "عرض المزيد" : locale === "fr" ? "Voir plus" : "Show more"} ({Math.min(24,shown.length-limit)})</button></div>}</> : <div className="luxury-card p-12 text-center"><p>{c.empty}</p><button onClick={reset} className="btn-secondary mt-5">{c.reset}</button></div>}</>;
}
