import { notFound } from "next/navigation";

import { SectionHeading } from "@/components/sections/section-heading";
import { ProductDetailClient } from "@/components/shop/product-detail-client";
import { ProductGrid } from "@/components/shop/product-grid";
import { dictionary, isLocale } from "@/lib/i18n";
import { createPageMetadata } from "@/lib/metadata";
import { getProductById, getRelatedProducts } from "@/lib/products";
import type { Locale } from "@/lib/types";

export async function generateMetadata({
  params: paramsPromise
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const params = await paramsPromise;
  const locale = isLocale(params.locale) ? params.locale : "en";
  const product = getProductById(params.id, locale as Locale);
  return createPageMetadata(locale, product?.name || "Product", product?.excerpt);
}

export default async function ProductPage({
  params: paramsPromise
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const params = await paramsPromise;
  const locale = (isLocale(params.locale) ? params.locale : "en") as Locale;
  const product = getProductById(params.id, locale);

  if (!product) {
    notFound();
  }

  return (
    <>
      <ProductDetailClient locale={locale} product={product} />
      <section className="section-shell py-8">
        <SectionHeading
          eyebrow={dictionary[locale].common.related}
          title={dictionary[locale].sections.related}
        />
        <ProductGrid locale={locale} products={getRelatedProducts(params.id, locale)} />
      </section>
    </>
  );
}
