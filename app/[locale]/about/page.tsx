import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { dictionary, isLocale } from "@/lib/i18n";
import { createPageMetadata } from "@/lib/metadata";
import type { Locale } from "@/lib/types";

export async function generateMetadata({ params: paramsPromise }: { params: Promise<{ locale: string }> }) {
  const params = await paramsPromise;
  const locale = isLocale(params.locale) ? params.locale : "en";
  return createPageMetadata(locale, "About");
}

export default async function AboutPage({ params: paramsPromise }: { params: Promise<{ locale: string }> }) {
  const params = await paramsPromise;
  const locale = (isLocale(params.locale) ? params.locale : "en") as Locale;
  const t = dictionary[locale];

  return (
    <div className="section-shell py-16">
      <Breadcrumbs locale={locale} path="/about" name={t.nav.about} />
      <div className="grid gap-8 lg:grid-cols-[0.9fr,1.1fr]">
        <div className="luxury-card p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-terracotta">
            {t.common.heritage}
          </p>
          <h1 className="mt-4 font-[var(--font-display)] text-6xl leading-none text-ink">
            {t.sections.aboutTitle}
          </h1>
        </div>
        <div className="luxury-card pattern-panel p-8 md:p-10">
          <p className="text-lg leading-9 text-[#5d4f49]">{t.about.intro}</p>
          <p className="mt-6 text-lg leading-9 text-[#5d4f49]">{t.about.body}</p>
        </div>
      </div>
    </div>
  );
}
