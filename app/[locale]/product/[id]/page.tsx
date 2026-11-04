import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { productStructuredData, serializeJsonLd } from "@/lib/structured-data";
import { notFound } from "next/navigation";

import { SectionHeading } from "@/components/sections/section-heading";
import { ProductDetailClient } from "@/components/shop/product-detail-client";
import { ProductGrid } from "@/components/shop/product-grid";
import { dictionary, isLocale } from "@/lib/i18n";
import { createProductMetadata } from "@/lib/metadata";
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
  if (!product) notFound();
  return createProductMetadata(locale, product);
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
      <div className="section-shell pt-6"><Breadcrumbs locale={locale} path={`/product/${product.id}`} name={product.name} product /></div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeJsonLd(productStructuredData(locale,product))}} />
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
