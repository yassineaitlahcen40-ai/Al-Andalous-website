"use client";

import Link from "next/link";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useState } from "react";

import { dictionary } from "@/lib/i18n";
import { getLocalePath } from "@/lib/site";
import type { Locale } from "@/lib/types";
import { cn } from "@/lib/utils";

import { useCart } from "./cart-context";
import { LanguageSwitcher } from "./language-switcher";
import { Logo } from "./logo";

export function SiteHeader({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const t = dictionary[locale];
  const { count } = useCart();

  const links = [
    { href: "", label: t.nav.home },
    { href: "/shop", label: t.nav.shop },
    { href: "/collections", label: t.nav.collections },
    { href: "/about", label: t.nav.about },
    { href: "/contact", label: t.nav.contact }
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-white/30 bg-[#fbf5ea]/85 backdrop-blur-xl">
      <div className="section-shell flex items-center justify-between gap-4 py-4">
        <Logo locale={locale} />

        <nav className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href || "home"}
              href={getLocalePath(locale, link.href)}
              className="text-sm font-semibold text-[#584943] transition hover:text-merlot"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <LanguageSwitcher locale={locale} />
          <Link
            href={getLocalePath(locale, "/cart")}
            className="relative inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#d9c5a3] bg-white/80 text-ink transition hover:border-merlot hover:text-merlot"
            aria-label={t.nav.cart}
          >
            <ShoppingBag className="h-5 w-5" />
            {count > 0 ? (
              <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-merlot px-1 text-[11px] font-bold text-white">
                {count}
              </span>
            ) : null}
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((current) => !current)}
          className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#d9c5a3] bg-white/80 lg:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <div
        className={cn(
          "overflow-hidden border-t border-white/40 bg-[#fbf5ea]/95 transition-[max-height] duration-300 lg:hidden",
          open ? "max-h-96" : "max-h-0"
        )}
      >
        <div className="section-shell flex flex-col gap-4 py-4">
          {links.map((link) => (
            <Link
              key={link.href || "mobile-home"}
              href={getLocalePath(locale, link.href)}
              onClick={() => setOpen(false)}
              className="text-sm font-semibold text-[#584943]"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href={getLocalePath(locale, "/cart")}
            onClick={() => setOpen(false)}
            className="text-sm font-semibold text-[#584943]"
          >
            {t.nav.cart} ({count})
          </Link>
          <LanguageSwitcher locale={locale} />
        </div>
      </div>
    </header>
  );
}
