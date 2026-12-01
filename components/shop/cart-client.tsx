"use client";

import Image from "next/image";
import Link from "next/link";

import { dictionary } from "@/lib/i18n";
import { getLocalePath } from "@/lib/site";
import type { Locale } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

import { useCart } from "@/components/ui/cart-context";

export function CartClient({ locale }: { locale: Locale }) {
  const t = dictionary[locale];
  const { items, removeItem, subtotal, updateQuantity } = useCart();

  if (!items.length) {
    return (
      <div className="section-shell py-16">
        <div className="luxury-card p-10 text-center">
          <h1 className="font-[var(--font-display)] text-5xl text-ink">{t.common.emptyCart}</h1>
          <Link href={getLocalePath(locale, "/shop")} className="btn-primary mt-6">
            {t.common.startShopping}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="section-shell py-16">
      <div className="grid gap-8 lg:grid-cols-[1.35fr,0.65fr]">
        <div className="space-y-5">
          {items.map((item) => (
            <div
              key={`${item.id}-${item.size}`}
              className="luxury-card grid gap-4 p-4 md:grid-cols-[160px,1fr]"
            >
              <div className="overflow-hidden rounded-[24px]">
                <Image
                  src={item.imageUrl}
                  alt={item.name}
                  width={960}
                  height={1280}
                  className="h-48 w-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-between gap-4">
                <div>
                  <h2 className="font-[var(--font-display)] text-4xl leading-none">{item.name}</h2>
                  <p className="mt-2 text-sm text-[#6d5c52]">
                    {t.common.selectSize}: {item.size}
                  </p>
                  <p className="mt-3 text-lg font-semibold text-merlot">
                    {formatCurrency(item.price, locale)}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <input
                    type="number"
                    aria-label={`${t.common.quantity}: ${item.name} (${item.size})`}
                    min={1}
                    value={item.quantity}
                    onChange={(event) =>
                      updateQuantity(item.id, item.size, Number(event.target.value) || 1)
                    }
                    className="input-base w-24"
                  />
                  <button
                    type="button"
                    onClick={() => removeItem(item.id, item.size)}
                    className="rounded-full border border-[#d7c1a0] px-4 py-2 text-sm font-semibold text-ink transition hover:border-merlot hover:text-merlot"
                  >
                    {t.common.remove}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <aside className="luxury-card h-fit p-6 lg:sticky lg:top-28">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#7b6654]">
            {t.common.orderSummary}
          </p>
          <div className="mt-5 space-y-4 text-sm text-[#5e514c]">
            <div className="flex justify-between">
              <span>{t.common.subtotal}</span>
              <span>{formatCurrency(subtotal, locale)}</span>
            </div>
            <div className="flex justify-between">
              <span>{t.checkout.deliveryFee}</span>
              <span>{formatCurrency(0, locale)}</span>
            </div>
            <div className="flex justify-between border-t border-[#eadcc5] pt-4 text-base font-semibold text-ink">
              <span>{t.common.total}</span>
              <span>{formatCurrency(subtotal, locale)}</span>
            </div>
          </div>
          <Link href={getLocalePath(locale, "/shop")} className="mt-6 block text-sm font-semibold text-emerald underline underline-offset-4">{t.common.continueShopping}</Link>
          <Link href={getLocalePath(locale, "/checkout")} className="btn-primary mt-6 w-full">
            {t.nav.checkout}
          </Link>
        </aside>
      </div>
    </div>
  );
}
