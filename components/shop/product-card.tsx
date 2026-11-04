import Image from "next/image";
import Link from "next/link";

import { dictionary } from "@/lib/i18n";
import { getLocalePath } from "@/lib/site";
import type { Locale, Product } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

export function ProductCard({
  locale,
  product,
  headingLevel = 3
}: {
  locale: Locale;
  product: Product;
  headingLevel?: 2 | 3;
}) {
  const t = dictionary[locale];
  const Heading = headingLevel === 2 ? "h2" : "h3";

  return (
    <article className="group product-card luxury-card overflow-hidden">
      <Link href={getLocalePath(locale, `/product/${product.id}`)} aria-label={product.name} className="relative block overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-ink/15 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
        <Image
          src={product.imageUrl}
          alt={product.imageAlt || product.name}
          width={960}
          height={1280}
          sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw"
          className="aspect-[3/4] w-full object-cover transition duration-700 group-hover:scale-[1.03]"
        />
      </Link>
      <div className="space-y-4 p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <Heading className="font-[var(--font-display)] text-3xl leading-none text-ink">
              <Link href={getLocalePath(locale, `/product/${product.id}`)}>{product.name}</Link>
            </Heading>
            <p className="mt-2 line-clamp-2 text-sm leading-6 text-[#645753]">
              {product.excerpt}
            </p>
          </div>
          <span className="shrink-0 whitespace-nowrap rounded-lg bg-[#edf2ec] px-3 py-2 text-sm font-semibold text-merlot">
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
