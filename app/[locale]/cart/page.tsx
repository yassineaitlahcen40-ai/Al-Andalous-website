import { CartClient } from "@/components/shop/cart-client";
import { dictionary, isLocale } from "@/lib/i18n";
import { createPageMetadata } from "@/lib/metadata";
import type { Locale } from "@/lib/types";

export async function generateMetadata({ params }: { params: { locale: string } }) {
  const locale = isLocale(params.locale) ? params.locale : "en";
  return createPageMetadata(locale, "Cart");
}

export default function CartPage({ params }: { params: { locale: string } }) {
  const locale = (isLocale(params.locale) ? params.locale : "en") as Locale;

  return (
    <>
      <div className="section-shell pt-16">
        <h1 className="font-[var(--font-display)] text-6xl leading-none text-ink">
          {dictionary[locale].sections.cartTitle}
        </h1>
      </div>
      <CartClient locale={locale} />
    </>
  );
}
