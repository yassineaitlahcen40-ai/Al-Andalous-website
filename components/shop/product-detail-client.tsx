"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

import { dictionary } from "@/lib/i18n";
import { getLocalePath } from "@/lib/site";
import type { Locale, Product } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

import { useCart } from "@/components/ui/cart-context";

export function ProductDetailClient({
  locale,
  product
}: {
  locale: Locale;
  product: Product;
}) {
  const t = dictionary[locale];
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]?.size || "S");
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();

  const selected = useMemo(
    () =>
      product.sizes.find((sizePrice) => sizePrice.size === selectedSize) || product.sizes[0],
    [product.sizes, selectedSize]
  );

  return (
    <div className="section-shell py-12">
      <div className="grid gap-10 lg:grid-cols-[1.05fr,0.95fr]">
        <div className="luxury-card overflow-hidden p-3">
          <div className="arch-frame overflow-hidden">
            <Image
              src={product.imageUrl}
              alt={product.name}
              width={960}
              height={1280}
              className="h-full min-h-[520px] w-full object-cover"
            />
          </div>
        </div>

        <div className="luxury-card flex flex-col justify-center p-8 md:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-terracotta">
            Al Andalous
          </p>
          <h1 className="mt-4 font-[var(--font-display)] text-5xl leading-none text-ink md:text-6xl">
            {product.name}
          </h1>
          <p className="mt-6 whitespace-pre-line text-base leading-8 text-[#5d4f49]">
            {product.description}
          </p>
          <div className="mt-8 rounded-[24px] border border-[#e6d5ba] bg-[#fff9f0] p-5">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#7b6654]">
              {t.common.selectSize}
            </p>
            <p className="mt-3 text-sm leading-6 text-[#6d5c52]">{t.common.sizingNote}</p>
            <div className="mt-4 flex flex-wrap gap-3">
              {product.sizes.map((sizePrice) => (
                <button
                  key={sizePrice.size}
                  type="button"
                  onClick={() => setSelectedSize(sizePrice.size)}
                  className={`rounded-full border px-5 py-2 text-sm font-semibold transition ${
                    selectedSize === sizePrice.size
                      ? "border-merlot bg-merlot text-white"
                      : "border-[#d7c1a0] bg-white text-ink hover:border-merlot"
                  }`}
                >
                  {sizePrice.size}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-8 flex flex-wrap items-end gap-5">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#7b6654]">
                {t.common.price}
              </p>
              <p className="mt-2 font-[var(--font-display)] text-5xl text-merlot">
                {formatCurrency(selected?.price ?? 0, locale)}
              </p>
            </div>
            <div>
              <label
                htmlFor="quantity"
                className="text-sm font-semibold uppercase tracking-[0.24em] text-[#7b6654]"
              >
                {t.common.quantity}
              </label>
              <input
                id="quantity"
                type="number"
                min={1}
                value={quantity}
                onChange={(event) => setQuantity(Math.max(1, Number(event.target.value) || 1))}
                className="input-base mt-2 w-28"
              />
            </div>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() =>
                addItem({
                  id: product.id,
                  name: product.name,
                  imageUrl: product.imageUrl,
                  size: selected?.size || "S",
                  price: selected?.price || 0,
                  quantity
                })
              }
              className="btn-primary"
            >
              {t.common.addToCart}
            </button>
            <Link href={getLocalePath(locale, "/cart")} className="btn-secondary">
              {t.nav.cart}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
