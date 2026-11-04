"use client";

import Link from "next/link";
import { FormEvent, useRef, useState } from "react";

import { dictionary } from "@/lib/i18n";
import { getLocalePath } from "@/lib/site";
import type { Locale } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

import { useCart } from "@/components/ui/cart-context";

type Customer = {
  name: string;
  email: string;
  phone: string;
  country: string;
  address1: string;
  address2: string;
  city: string;
  region: string;
  postalCode: string;
};

const emptyCustomer: Customer = {
  name: "",
  email: "",
  phone: "",
  country: "",
  address1: "",
  address2: "",
  city: "",
  region: "",
  postalCode: ""
};

export function CheckoutClient({ locale, available = false }: { locale: Locale; available?: boolean }) {
  const t = dictionary[locale];
  const { items, subtotal, clearCart } = useCart();
  const [customer, setCustomer] = useState(emptyCustomer);
  const [paymentMethod, setPaymentMethod] = useState<"cod">("cod");
  const [error, setError] = useState("");
  const [orderNumber, setOrderNumber] = useState("");
  const [confirmedTotal, setConfirmedTotal] = useState<number | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const idempotencyKey = useRef(`order_${crypto.randomUUID()}`);
  const total = subtotal;


  function updateCustomer(field: keyof Customer, value: string) {
    setCustomer((current) => ({ ...current, [field]: value }));
  }

  async function submitOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!available) return;
    if (!items.length) {
      setError(t.common.emptyCart);
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          locale,
          paymentMethod,
          customer,
          items: items.map((item) => ({ id: item.id, size: item.size, quantity: item.quantity })),
          idempotencyKey: idempotencyKey.current
        })
      });
      const result = (await response.json()) as { error?: string; orderNumber?: string; total?: number };

      if (!response.ok) {
        setError(result.error || t.checkout.paymentUnavailable);
        return;
      }

      setOrderNumber(result.orderNumber || "");
      setConfirmedTotal(result.total ?? null);
      clearCart();
      window.history.replaceState({}, "", `${window.location.pathname}?status=success&order=${encodeURIComponent(result.orderNumber || "")}&total=${result.total ?? 0}`);
    } catch {
      setError(t.checkout.paymentUnavailable);
    } finally {
      setIsSubmitting(false);
    }
  }

  if (orderNumber) {
    return (
      <div className="section-shell py-16">
        <div className="luxury-card mx-auto max-w-2xl p-8 text-center md:p-12">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-terracotta">
            {t.checkout.orderReceived}
          </p>
          <h2 className="mt-4 font-[var(--font-display)] text-5xl text-ink">{t.checkout.orderReceived}</h2>
          <p className="mx-auto mt-5 max-w-lg leading-7 text-[#5d4f49]">{t.checkout.orderReceivedNote}</p>
          <p className="mt-6 text-sm text-[#6d5c52]">
            {t.checkout.orderNumber}: <strong className="text-ink">{orderNumber}</strong>
          </p>
          <p className="mt-2 text-sm text-[#6d5c52]">{t.common.total}: <strong className="text-ink">{formatCurrency(confirmedTotal ?? total, locale)}</strong></p>
          <p className="mt-2 text-sm font-semibold text-merlot">{t.checkout.cashOnDelivery}</p>
          <Link href={getLocalePath(locale, "/shop")} className="btn-primary mt-8">
            {t.checkout.backToShop}
          </Link>
        </div>
      </div>
    );
  }

  if (!items.length) return <div className="section-shell py-16"><div className="luxury-card p-12 text-center"><h1 className="font-[var(--font-display)] text-4xl">{t.common.emptyCart}</h1><Link href={getLocalePath(locale, "/shop")} className="btn-primary mt-6">{t.common.startShopping}</Link></div></div>;

  if (!available) return <div className="section-shell py-16"><div className="luxury-card mx-auto max-w-2xl p-8 text-center"><h1 className="font-[var(--font-display)] text-4xl">{locale === "ar" ? "الطلبات غير متاحة بعد" : locale === "fr" ? "Les commandes ne sont pas encore disponibles" : "Ordering is not available yet"}</h1><p className="mt-4">{locale === "ar" ? "تواصلي مع المشغل للمساعدة. سلتك محفوظة." : locale === "fr" ? "Contactez notre atelier. Votre panier reste enregistré." : "Contact the atelier for help. Your bag is saved."}</p><Link href={getLocalePath(locale, "/contact")} className="btn-primary mt-6">{t.nav.contact}</Link></div></div>;

  return (
    <div className="section-shell py-16">
      <div className="grid gap-8 lg:grid-cols-[1.15fr,0.85fr]">
        <form onSubmit={submitOrder} className="luxury-card space-y-8 p-6 md:p-8">
          <section>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#7b6654]">{t.common.customerInfo}</p>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <input required aria-label={t.contact.form.name} autoComplete="name" name="name" value={customer.name} onChange={(event) => updateCustomer("name", event.target.value)} className="input-base" placeholder={t.contact.form.name} />
              <input type="email" aria-label={t.contact.form.email} autoComplete="email" name="email" value={customer.email} onChange={(event) => updateCustomer("email", event.target.value)} className="input-base" placeholder={t.contact.form.email} />
              <input required type="tel" aria-label={t.common.phone} autoComplete="tel" name="phone" value={customer.phone} onChange={(event) => updateCustomer("phone", event.target.value)} className="input-base" placeholder={t.common.phone} />
              <input required aria-label={t.contact.form.country} autoComplete="country-name" name="country" value={customer.country} onChange={(event) => updateCustomer("country", event.target.value)} className="input-base" placeholder={t.contact.form.country} />
            </div>
          </section>

          <section>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#7b6654]">{t.common.shipping}</p>
            <div className="mt-5 grid gap-4">
              <input required aria-label={t.common.address1} autoComplete="address-line1" name="address1" value={customer.address1} onChange={(event) => updateCustomer("address1", event.target.value)} className="input-base" placeholder={t.common.address1} />
              <input aria-label={t.common.address2} autoComplete="address-line2" name="address2" value={customer.address2} onChange={(event) => updateCustomer("address2", event.target.value)} className="input-base" placeholder={t.common.address2} />
              <div className="grid gap-4 md:grid-cols-3">
                <input required aria-label={t.common.city} autoComplete="address-level2" name="city" value={customer.city} onChange={(event) => updateCustomer("city", event.target.value)} className="input-base" placeholder={t.common.city} />
                <input required aria-label={t.common.region} autoComplete="address-level1" name="region" value={customer.region} onChange={(event) => updateCustomer("region", event.target.value)} className="input-base" placeholder={t.common.region} />
                <input required aria-label={t.common.postalCode} autoComplete="postal-code" name="postalCode" value={customer.postalCode} onChange={(event) => updateCustomer("postalCode", event.target.value)} className="input-base" placeholder={t.common.postalCode} />
              </div>
            </div>
          </section>

          <section>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#7b6654]">{t.common.payment}</p>
            <div className="mt-5 rounded-[20px] border border-[#e6d5ba] bg-[#fff9f0] p-4">
              <div className="flex items-start gap-3">
                <input type="radio" name="paymentMethod" value="cod" checked={true} readOnly className="mt-1 accent-[#6a2435]" />
                <div>
                  <span className="font-semibold text-ink">{t.checkout.cashOnDelivery}</span>
                  <span className="mt-1 block text-sm text-[#6d5c52]">{t.checkout.cashOnDeliveryNote}</span>
                </div>
              </div>
            </div>
            <p className="mt-4 text-sm leading-6 text-[#5e514c]">{t.checkout.paymentNote}</p>
          </section>

          {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">{error}</p>}
          <button disabled={isSubmitting || !items.length} type="submit" className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60">
            {isSubmitting ? t.checkout.processing : t.common.placeOrder}
          </button>
        </form>

        <aside className="luxury-card h-fit p-6 lg:sticky lg:top-24">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#7b6654]">{t.common.orderSummary}</p>
          <div className="mt-5 space-y-4">
            {items.map((item) => (
              <div key={`${item.id}-${item.size}`} className="flex justify-between gap-4 text-sm">
                <div>
                  <p className="font-semibold text-ink">{item.name}</p>
                  <p className="text-[#6d5c52]">{t.common.selectSize}: {item.size}</p>
                  <p className="text-[#6d5c52]">{t.common.quantity}: {item.quantity}</p>
                </div>
                <span className="font-semibold text-merlot">{formatCurrency(item.price * item.quantity, locale)}</span>
              </div>
            ))}
          </div>
          <div className="mt-5 space-y-3 border-t border-[#eadcc5] pt-4 text-sm">
            <div className="flex justify-between text-[#5e514c]"><span>{t.common.subtotal}</span><span>{formatCurrency(subtotal, locale)}</span></div>
            <div className="flex justify-between text-[#5e514c]"><span>{t.checkout.deliveryFee}</span><span>{t.checkout.free}</span></div>
            <div className="flex justify-between border-t border-[#eadcc5] pt-4 text-base font-semibold text-ink"><span>{t.common.total}</span><span>{formatCurrency(total, locale)}</span></div>
          </div>
          <p className="mt-5 text-xs leading-5 text-[#6d5c52]">{t.checkout.secureCheckout}</p>
        </aside>
      </div>
    </div>
  );
}
