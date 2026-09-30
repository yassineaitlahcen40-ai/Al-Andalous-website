import { ProductGrid } from "@/components/shop/product-grid";
import { dictionary, isLocale } from "@/lib/i18n";
import { createPageMetadata } from "@/lib/metadata";
import { getProducts } from "@/lib/products";
import type { Locale } from "@/lib/types";

export async function generateMetadata({ params }: { params: { locale: string } }) {
  const locale = isLocale(params.locale) ? params.locale : "en";
  return createPageMetadata(locale, "Shop");
}

export default function ShopPage({ params }: { params: { locale: string } }) {
  const locale = (isLocale(params.locale) ? params.locale : "en") as Locale;
  const t = dictionary[locale];
  const products = getProducts(locale);

  return (
    <div className="section-shell py-16">
      <div className="mb-10 max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-terracotta">
          {t.common.boutique}
        </p>
        <h1 className="mt-4 font-[var(--font-display)] text-6xl leading-none text-ink">
          {t.sections.shopIntro}
        </h1>
        <p className="mt-5 text-base leading-8 text-[#5d4f49]">{t.shop.description}</p>
      </div>
      <ProductGrid locale={locale} products={products} />
    </div>
  );
}
