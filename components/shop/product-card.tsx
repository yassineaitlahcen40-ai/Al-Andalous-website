import Image from "next/image";
import Link from "next/link";

import { dictionary } from "@/lib/i18n";
import { getLocalePath } from "@/lib/site";
import type { Locale, Product } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

export function ProductCard({
  locale,
  product
}: {
  locale: Locale;
  product: Product;
}) {
  const t = dictionary[locale];

  return (
    <article className="group luxury-card overflow-hidden">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-ink/15 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
        <Image
          src={product.imageUrl}
          alt={product.name}
          width={960}
          height={1280}
          className="h-[420px] w-full object-cover transition duration-700 group-hover:scale-105"
        />
      </div>
      <div className="space-y-4 p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="font-[var(--font-display)] text-3xl leading-none text-ink">
              {product.name}
            </h3>
            <p className="mt-2 line-clamp-2 text-sm leading-6 text-[#645753]">
              {product.excerpt}
            </p>
          </div>
          <span className="rounded-full bg-[#f7efe1] px-3 py-2 text-sm font-semibold text-merlot">
            {formatCurrency(product.defaultPrice, locale)}
          </span>
        </div>
        <Link href={getLocalePath(locale, `/product/${product.id}`)} className="btn-secondary w-full">
          {t.common.viewDetails}
        </Link>
      </div>
    </article>
  );
}
