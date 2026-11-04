import { HeroSection } from "@/components/sections/hero-section";
import { NewsletterSection } from "@/components/sections/newsletter-section";
import { SectionHeading } from "@/components/sections/section-heading";
import { StorySection } from "@/components/sections/story-section";
import Link from "next/link";
import { getLocalePath } from "@/lib/site";
import { storefront } from "@/lib/storefront";
import { ProductGrid } from "@/components/shop/product-grid";
import { dictionary, isLocale } from "@/lib/i18n";
import { createPageMetadata } from "@/lib/metadata";
import { getCollectionGroups, getProducts } from "@/lib/products";
import type { Locale } from "@/lib/types";

export async function generateMetadata({ params: paramsPromise }: { params: Promise<{ locale: string }> }) {
  const params = await paramsPromise;
  const locale = isLocale(params.locale) ? params.locale : "en";
  return createPageMetadata(locale, "Home");
}

export default async function HomePage({ params: paramsPromise }: { params: Promise<{ locale: string }> }) {
  const params = await paramsPromise;
  const locale = (isLocale(params.locale) ? params.locale : "en") as Locale;
  const t = dictionary[locale];
  const products = getProducts(locale);
  const groups = getCollectionGroups(locale);
  const featured = products[0];

  if (!featured) {
    return (
      <div className="section-shell py-16">
        <div className="luxury-card p-10 text-center">
          <h1 className="font-[var(--font-display)] text-5xl text-ink">Al Andalous</h1>
          <p className="mt-5 text-base leading-8 text-[#5d4f49]">
            {t.common.noProducts}
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      <HeroSection locale={locale} featured={featured} />

      <section className="section-shell py-20">
        <SectionHeading
          eyebrow={t.common.signatureEdit}
          title={t.sections.featured}
          text={t.shop.description}
        />
        <ProductGrid locale={locale} products={products.slice(0, 3)} />
        <div className="mt-8 text-center"><Link href={getLocalePath(locale, "/shop")} className="btn-secondary">{storefront(locale).all}</Link></div>
      </section>

      <StorySection locale={locale} />

      <section className="section-shell py-20">
        <SectionHeading
          eyebrow={t.sections.collections}
          title={t.sections.collections}
          text={t.collections.featured}
        />
        <ProductGrid locale={locale} products={groups.elegant.slice(0, 3)} />
      </section>


      <NewsletterSection locale={locale} />
    </>
  );
}
