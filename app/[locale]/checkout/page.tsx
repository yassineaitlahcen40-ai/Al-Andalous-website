import { isDatabaseConfigured } from "@/lib/db";
import { CheckoutClient } from "@/components/shop/checkout-client";
import { dictionary, isLocale } from "@/lib/i18n";
import { createPageMetadata } from "@/lib/metadata";
import type { Locale } from "@/lib/types";

export async function generateMetadata({ params: paramsPromise }: { params: Promise<{ locale: string }> }) {
  const params = await paramsPromise;
  const locale = isLocale(params.locale) ? params.locale : "en";
  return createPageMetadata(locale, "Checkout");
}

export default async function CheckoutPage({ params: paramsPromise }: { params: Promise<{ locale: string }> }) {
  const params = await paramsPromise;
  const locale = (isLocale(params.locale) ? params.locale : "en") as Locale;

  return (
    <>
      <div className="section-shell pt-16">
        <h1 className="font-[var(--font-display)] text-6xl leading-none text-ink">
          {dictionary[locale].sections.checkoutTitle}
        </h1>
      </div>
      <CheckoutClient locale={locale} available={isDatabaseConfigured} />
    </>
  );
}
