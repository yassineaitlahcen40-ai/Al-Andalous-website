import { SectionHeading } from "@/components/sections/section-heading";
import { ProductGrid } from "@/components/shop/product-grid";
import { dictionary, isLocale } from "@/lib/i18n";
import { createPageMetadata } from "@/lib/metadata";
import { getCollectionGroups } from "@/lib/products";
import type { Locale } from "@/lib/types";

export async function generateMetadata({ params }: { params: { locale: string } }) {
  const locale = isLocale(params.locale) ? params.locale : "en";
  return createPageMetadata(locale, "Collections");
}

export default function CollectionsPage({ params }: { params: { locale: string } }) {
  const locale = (isLocale(params.locale) ? params.locale : "en") as Locale;
  const t = dictionary[locale];
  const groups = getCollectionGroups(locale);

  return (
    <div className="section-shell space-y-16 py-16">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-terracotta">
          {t.sections.collections}
        </p>
        <h1 className="mt-4 font-[var(--font-display)] text-6xl leading-none text-ink">
          {t.sections.collectionTitle}
        </h1>
      </div>

      <section>
        <SectionHeading
          eyebrow={t.common.featuredCollection}
          title={t.sections.featured}
          text={t.collections.featured}
        />
        <ProductGrid locale={locale} products={groups.featured} />
      </section>

      <section>
        <SectionHeading
          eyebrow={t.common.elegantStyles}
          title={t.common.elegantStyles}
          text={t.collections.elegant}
        />
        <ProductGrid locale={locale} products={groups.elegant} />
      </section>

      <section>
        <SectionHeading
          eyebrow={t.common.specialPieces}
          title={t.common.specialPieces}
          text={t.collections.special}
        />
        <ProductGrid locale={locale} products={groups.special} />
      </section>
    </div>
  );
}
