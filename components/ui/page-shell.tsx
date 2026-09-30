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
    <CartProvider>
      <div className="min-h-screen">
        <SiteHeader locale={locale} />
        <main>{children}</main>
        <SiteFooter locale={locale} />
      </div>
    </CartProvider>
  );
}
