import type { Locale, Product } from "@/lib/types";

import { ProductCard } from "./product-card";

export function ProductGrid({
  locale,
  products,
  headingLevel = 3
}: {
  locale: Locale;
  products: Product[];
  headingLevel?: 2 | 3;
}) {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {products.map((product) => (
        <ProductCard key={product.id} locale={locale} product={product} headingLevel={headingLevel} />
      ))}
    </div>
  );
}
