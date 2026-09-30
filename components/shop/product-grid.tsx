import type { Locale, Product } from "@/lib/types";

import { ProductCard } from "./product-card";

export function ProductGrid({
  locale,
  products
}: {
  locale: Locale;
  products: Product[];
}) {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {products.map((product) => (
        <ProductCard key={product.id} locale={locale} product={product} />
      ))}
    </div>
  );
}
