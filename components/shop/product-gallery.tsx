"use client";
import Image from "next/image";
import { useState } from "react";
import type { Locale } from "@/lib/types";
export function ProductGallery({images,name,locale,alt}:{images:string[];name:string;locale:Locale;alt?:string}) {
 const [active,setActive]=useState(0);
 const label=locale==="ar" ? "صورة" : locale==="fr" ? "Vue" : "View";
 return <div className="self-start space-y-4"><div className="luxury-card overflow-hidden p-3"><Image src={images[active]} alt={`${alt || name} — ${label} ${active+1}`} width={960} height={1280} sizes="(max-width: 1023px) 100vw, 50vw" priority className="aspect-[3/4] w-full rounded-xl object-contain bg-[#f4f1eb]"/></div>{images.length>1 && <div className="flex flex-wrap gap-3" role="group" aria-label={name}>{images.map((src,i)=><button key={src} type="button" onClick={()=>setActive(i)} aria-label={`${label} ${i+1}`} aria-pressed={active===i} className={`overflow-hidden rounded-lg border-2 p-1 ${active===i ? "border-emerald" : "border-transparent hover:border-brass"}`}><Image src={src} alt="" width={72} height={96} className="h-24 w-[72px] rounded object-cover"/></button>)}</div>}</div>;
}
