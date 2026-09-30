import Link from "next/link";

import { dictionary } from "@/lib/i18n";
import { getLocalePath, siteConfig } from "@/lib/site";
import type { Locale } from "@/lib/types";

import { LanguageSwitcher } from "./language-switcher";
import { Logo } from "./logo";

export function SiteFooter({ locale }: { locale: Locale }) {
  const t = dictionary[locale];

  return (
    <footer className="mt-20 bg-ink text-white">
      <div className="section-shell grid gap-12 py-14 lg:grid-cols-[1.2fr,0.8fr,0.8fr]">
        <div className="space-y-5">
          <Logo locale={locale} invert />
          <p className="max-w-md text-sm leading-7 text-white/75">{t.brandTag}</p>
          <div className="text-sm text-white/70">
            <p>{siteConfig.email}</p>
            <p>{siteConfig.phone}</p>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="font-semibold uppercase tracking-[0.24em] text-[#d7be8d]">
            {t.footer.usefulLinks}
          </h3>
          <div className="flex flex-col gap-3 text-sm text-white/75">
            <Link href={getLocalePath(locale, "/shop")}>{t.nav.shop}</Link>
            <Link href={getLocalePath(locale, "/collections")}>{t.nav.collections}</Link>
            <Link href={getLocalePath(locale, "/about")}>{t.nav.about}</Link>
            <Link href={getLocalePath(locale, "/contact")}>{t.nav.contact}</Link>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="font-semibold uppercase tracking-[0.24em] text-[#d7be8d]">
            {t.footer.followUs}
          </h3>
          <div className="flex flex-col gap-3 text-sm text-white/75">
            <a href={siteConfig.instagram} target="_blank" rel="noreferrer">
              Instagram
            </a>
            <a href={siteConfig.facebook} target="_blank" rel="noreferrer">
              Facebook
            </a>
            <a href={siteConfig.whatsapp} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
          </div>
          <LanguageSwitcher locale={locale} />
        </div>
      </div>

      <div className="border-t border-white/10 py-5 text-center text-xs text-white/55">
        {new Date().getFullYear()} Al Andalous. {t.footer.rights}
      </div>
    </footer>
  );
}
