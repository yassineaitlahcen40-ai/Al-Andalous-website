import Link from "next/link";
import { storefront } from "@/lib/storefront";
import { getLocalePath } from "@/lib/site";
import type { Locale } from "@/lib/types";
export function NewsletterSection({locale}:{locale:Locale}) {
 const c=storefront(locale);
 return <section className="section-shell py-16"><div className="pattern-panel rounded-2xl px-7 py-12 text-center md:px-16"><p className="text-xs font-semibold uppercase tracking-[.22em] text-emerald">Al Andalous · Atelier</p><h2 className="mt-4 font-[var(--font-display)] text-4xl md:text-5xl">{c.help}</h2><p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#5b6258]">{c.helpText}</p><Link href={getLocalePath(locale,"/contact")} className="btn-primary mt-7">{c.contact}</Link></div></section>;
}
