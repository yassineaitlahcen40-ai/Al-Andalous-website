"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { dictionary } from "@/lib/i18n";
import { storefront } from "@/lib/storefront";
import { getLocalePath } from "@/lib/site";
import type { Locale } from "@/lib/types";
import { useCart } from "./cart-context";
import { LanguageSwitcher } from "./language-switcher";
import { Logo } from "./logo";
export function SiteHeader({ locale }: { locale: Locale }) {
 const [open, setOpen] = useState(false);
 const pathname = usePathname();
 const toggle = useRef<HTMLButtonElement>(null);
 const t = dictionary[locale]; const c = storefront(locale); const { count } = useCart();
 useEffect(() => { setOpen(false); }, [pathname]);
 useEffect(() => {
  function close(e: KeyboardEvent) { if(e.key === "Escape" && open) { setOpen(false); toggle.current?.focus(); } }
  document.addEventListener("keydown", close); return () => document.removeEventListener("keydown", close);
 }, [open]);
 const links = [{href:"",label:t.nav.home},{href:"/shop",label:t.nav.shop},{href:"/collections",label:t.nav.collections},{href:"/about",label:t.nav.about},{href:"/contact",label:t.nav.contact}];
 function navLink(link: typeof links[number]) {
  const href = getLocalePath(locale, link.href);
  const active = pathname === href || (link.href === "/shop" && pathname.includes("/product/"));
  return <Link key={href} href={href} aria-current={active ? "page" : undefined} onClick={() => setOpen(false)} className={`nav-link ${active ? "is-active" : ""}`}>{link.label}</Link>;
 }
 return <header className="site-header sticky top-0 z-40">
  <div className="section-shell flex items-center justify-between gap-3 py-4">
   <Logo locale={locale}/>
   <nav aria-label={t.common.boutique} className="hidden items-center gap-1 lg:flex">{links.map(navLink)}</nav>
   <div className="flex shrink-0 items-center gap-2 sm:gap-3">
    <div className="hidden sm:block"><LanguageSwitcher locale={locale}/></div>
    <Link href={getLocalePath(locale,"/cart")} className="bag-button" aria-label={`${t.nav.cart} (${count})`}><ShoppingBag className="h-5 w-5"/><span className="bag-count" aria-live="polite">{count}</span></Link>
    <button ref={toggle} type="button" aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? c.close : c.menu} onClick={() => setOpen(!open)} className="bag-button lg:hidden">{open ? <X className="h-5 w-5"/> : <Menu className="h-5 w-5"/>}</button>
   </div>
  </div>
  <nav id="mobile-navigation" aria-label={c.menu} hidden={!open} className="border-t border-emerald/10 bg-parchment lg:hidden"><div className="section-shell flex flex-col gap-1 py-5">{links.map(navLink)}<div className="mt-3"><LanguageSwitcher locale={locale}/></div></div></nav>
 </header>;
}
