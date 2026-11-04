import { getProducts } from "@/lib/products";
import { storefront } from "@/lib/storefront";
import type { Locale } from "@/lib/types";

import { CartProvider } from "./cart-context";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

export function PageShell({
  children,
  locale
}: {
  children: React.ReactNode;
  locale: Locale;
}) {
  return (
    <CartProvider catalog={getProducts(locale).map(({id,name,imageUrl,sizes}) => ({id,name,imageUrl,sizes}))}>
      <div className="min-h-screen">
        <a href="#main-content" className="skip-link">{storefront(locale).skip}</a>
        <SiteHeader locale={locale} />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <SiteFooter locale={locale} />
      </div>
    </CartProvider>
  );
}
