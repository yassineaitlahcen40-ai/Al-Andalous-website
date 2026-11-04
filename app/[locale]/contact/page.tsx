import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { ContactForm } from "@/components/sections/contact-form";
import { dictionary, isLocale } from "@/lib/i18n";
import { createPageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";
import type { Locale } from "@/lib/types";

export async function generateMetadata({ params: paramsPromise }: { params: Promise<{ locale: string }> }) {
  const params = await paramsPromise;
  const locale = isLocale(params.locale) ? params.locale : "en";
  return createPageMetadata(locale, "Contact");
}

export default async function ContactPage({ params: paramsPromise }: { params: Promise<{ locale: string }> }) {
  const params = await paramsPromise;
  const locale = (isLocale(params.locale) ? params.locale : "en") as Locale;
  const t = dictionary[locale];

  return (
    <div className="section-shell py-16">
      <Breadcrumbs locale={locale} path="/contact" name={t.nav.contact} />
      <div className="grid gap-8 lg:grid-cols-[0.9fr,1.1fr]">
        <div className="luxury-card p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-terracotta">
            {t.common.contactLabel}
          </p>
          <h1 className="mt-4 font-[var(--font-display)] text-6xl leading-none text-ink">
            {t.sections.contactTitle}
          </h1>
          <p className="mt-6 text-base leading-8 text-[#5d4f49]">{t.contact.intro}</p>
          <div className="mt-8 space-y-3 text-sm text-[#5d4f49]">
            <a className="block underline underline-offset-4" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            <a className="block" href={`tel:${siteConfig.phone}`}>{siteConfig.phone}</a>
            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary mt-3"
            >
              WhatsApp
            </a>
          </div>
        </div>

        <ContactForm locale={locale} />
      </div>
    </div>
  );
}
