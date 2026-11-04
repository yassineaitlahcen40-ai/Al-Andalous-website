import Link from "next/link";
import { notFound } from "next/navigation";

import { OrderStatusActions } from "@/components/admin/order-status-actions";
import { requireAdminPage } from "@/lib/admin-auth";
import { DatabaseNotConfiguredError } from "@/lib/db";
import { getOrderById, publicOrderNumber } from "@/lib/orders";
import { formatCurrency } from "@/lib/utils";

export default async function AdminOrderDetailPage({ params: paramsPromise }: { params: Promise<{ id: string }> }) {
  const params = await paramsPromise;
  await requireAdminPage();
  let order;
  try {
    order = await getOrderById(params.id);
  } catch (error) {
    if (error instanceof DatabaseNotConfiguredError) {
      return <div className="rounded-3xl border border-[#dfcdb4] bg-[#fffaf3] p-8"><h1 className="font-[var(--font-display)] text-5xl">Database required</h1><p className="mt-4 leading-7 text-[#806d60]">Add DATABASE_URL to .env.local and run db/schema.sql before viewing orders.</p></div>;
    }
    throw error;
  }
  if (!order) notFound();

  return (
    <div><Link href="/admin/orders" className="text-sm font-semibold text-[#6a2435]">Back to orders</Link><div className="mt-5 flex flex-wrap items-end justify-between gap-5"><div><p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#a35642]">Order details</p><h1 className="mt-3 font-[var(--font-display)] text-6xl">{publicOrderNumber(order)}</h1></div><OrderStatusActions orderId={order.id} currentStatus={order.status} /></div>
      <div className="mt-10 grid gap-6 lg:grid-cols-[0.8fr,1.2fr]"><section className="rounded-3xl border border-[#dfcdb4] bg-[#fffaf3] p-6"><h2 className="font-[var(--font-display)] text-4xl">Customer</h2><dl className="mt-6 space-y-4 text-sm"><div><dt className="text-[#806d60]">Name</dt><dd className="font-semibold">{order.customerName}</dd></div><div><dt className="text-[#806d60]">Phone</dt><dd><a className="font-semibold text-[#6a2435]" href={`tel:${order.customerPhone}`}>{order.customerPhone}</a></dd></div>{order.customerEmail ? <div><dt className="text-[#806d60]">Email</dt><dd><a className="font-semibold text-[#6a2435]" href={`mailto:${order.customerEmail}`}>{order.customerEmail}</a></dd></div> : null}<div><dt className="text-[#806d60]">Address</dt><dd>{order.addressLine1}{order.addressLine2 ? `, ${order.addressLine2}` : ""}<br />{order.city}, {order.region} {order.postalCode}<br />{order.country}</dd></div></dl></section><section className="rounded-3xl border border-[#dfcdb4] bg-[#fffaf3] p-6"><h2 className="font-[var(--font-display)] text-4xl">Items</h2><div className="mt-6 space-y-4">{order.items.map((item) => <div key={`${item.id}-${item.size}`} className="flex gap-4 border-b border-[#f0e5d6] pb-4"><img src={item.imageUrl} alt="" className="h-24 w-20 rounded-xl object-cover" /><div className="flex-1 text-sm"><p className="font-semibold">{item.name}</p><p className="mt-1 text-[#806d60]">Size: {item.size} · Quantity: {item.quantity}</p><p className="mt-2 font-semibold text-[#6a2435]">{formatCurrency(item.unitPrice, "en-MA")} each · {formatCurrency(item.lineTotal, "en-MA")}</p></div></div>)}</div><dl className="mt-6 space-y-3 border-t border-[#eadcc5] pt-5 text-sm"><div className="flex justify-between"><dt>Subtotal</dt><dd>{formatCurrency(order.subtotal, "en-MA")}</dd></div><div className="flex justify-between"><dt>Delivery</dt><dd>{formatCurrency(order.deliveryCost, "en-MA")}</dd></div><div className="flex justify-between text-base font-semibold"><dt>Total</dt><dd className="text-[#6a2435]">{formatCurrency(order.total, "en-MA")}</dd></div><div className="flex justify-between"><dt>Payment</dt><dd>Cash on Delivery</dd></div><div className="flex justify-between"><dt>Date</dt><dd>{new Date(order.createdAt).toLocaleString("en-MA")}</dd></div></dl></section></div>
    </div>
  );
}