import Link from "next/link";

import { requireAdminPage } from "@/lib/admin-auth";
import { DatabaseNotConfiguredError } from "@/lib/db";
import { listOrders, getOrderSummary, publicOrderNumber } from "@/lib/orders";
import { formatCurrency } from "@/lib/utils";

export default async function AdminDashboardPage() {
  await requireAdminPage();
  let summary;
  let recentOrders;
  try {
    [summary, recentOrders] = await Promise.all([getOrderSummary(), listOrders({ limit: 6 })]);
  } catch (error) {
    if (error instanceof DatabaseNotConfiguredError) {
      return <DatabaseSetupMessage />;
    }
    throw error;
  }
  const cards = [
    ["New Orders", summary.newOrders], ["Confirmed", summary.confirmed], ["Preparing", summary.preparing],
    ["Shipped", summary.shipped], ["Delivered", summary.delivered], ["Cancelled", summary.cancelled], ["Total Orders", summary.total],
    ["Delivered Revenue", formatCurrency(summary.deliveredRevenue, "en-MA")]
  ];

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div><p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#a35642]">Operations</p><h1 className="mt-3 font-[var(--font-display)] text-6xl">Dashboard</h1></div>
        <Link href="/admin/orders" className="btn-primary">View all orders</Link>
      </div>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(([label, value]) => <div key={String(label)} className="rounded-2xl border border-[#dfcdb4] bg-[#fffaf3] p-5"><p className="text-sm text-[#806d60]">{label}</p><p className="mt-3 text-3xl font-semibold text-[#6a2435]">{value}</p></div>)}
      </div>
      <section className="mt-12 rounded-3xl border border-[#dfcdb4] bg-[#fffaf3] p-6">
        <div className="flex items-center justify-between"><h2 className="font-[var(--font-display)] text-4xl">Recent orders</h2><Link href="/admin/orders" className="text-sm font-semibold text-[#6a2435]">Manage orders</Link></div>
        <div className="mt-6 overflow-x-auto"><table className="w-full min-w-[720px] text-left text-sm"><thead className="border-b border-[#eadcc5] text-[#806d60]"><tr><th className="pb-3">Order</th><th className="pb-3">Customer</th><th className="pb-3">City</th><th className="pb-3">Total</th><th className="pb-3">Status</th></tr></thead><tbody>{recentOrders.map((order) => <tr key={order.id} className="border-b border-[#f0e5d6]"><td className="py-4"><Link className="font-semibold text-[#6a2435]" href={`/admin/orders/${order.id}`}>{publicOrderNumber(order)}</Link></td><td className="py-4">{order.customerName}</td><td className="py-4">{order.city}</td><td className="py-4">{formatCurrency(order.total, "en-MA")}</td><td className="py-4">{order.status}</td></tr>)}</tbody></table></div>
      </section>
    </div>
  );
}

function DatabaseSetupMessage() {
  return (
    <div className="mx-auto max-w-2xl rounded-3xl border border-[#dfcdb4] bg-[#fffaf3] p-8">
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#a35642]">Admin setup</p>
      <h1 className="mt-3 font-[var(--font-display)] text-5xl">Connect your orders database</h1>
      <p className="mt-5 leading-7 text-[#806d60]">Login is working. Add DATABASE_URL to .env.local, then run db/schema.sql against that PostgreSQL database. After restarting the site, COD orders and the dashboard will be available.</p>
      <p className="mt-6 text-sm text-[#806d60]">Use the DATABASE_URL value from your database provider. Keep it in local environment configuration or hosting secrets only.</p>
    </div>
  );
}