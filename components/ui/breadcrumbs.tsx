import Link from "next/link";
import { dictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/types";
import { breadcrumbStructuredData, serializeJsonLd } from "@/lib/structured-data";
export function Breadcrumbs({locale,path,name,product=false}:{locale:Locale;path:string;name:string;product?:boolean}) {
 const t=dictionary[locale];
 const items=[{name:t.nav.home,path:`/${locale}`},...(product ? [{name:t.nav.shop,path:`/${locale}/shop`}] : []),{name,path:`/${locale}${path}`}];
 return <><nav aria-label={locale==="ar" ? "مسار التصفح" : locale==="fr" ? "Fil d’Ariane" : "Breadcrumb"} className="mb-6 text-sm text-[#5b6258]"><ol className="flex flex-wrap items-center gap-2">{items.map((item,i)=><li key={item.path} className="flex items-center gap-2">{i>0 && <span aria-hidden="true">/</span>}{i===items.length-1 ? <span aria-current="page">{item.name}</span> : <Link href={item.path} className="underline underline-offset-4">{item.name}</Link>}</li>)}</ol></nav><script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeJsonLd(breadcrumbStructuredData(items))}}/></>;
}
