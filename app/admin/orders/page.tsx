import Link from "next/link";

import { requireAdminPage } from "@/lib/admin-auth";
import { DatabaseNotConfiguredError } from "@/lib/db";
import { listOrders, publicOrderNumber } from "@/lib/orders";
import { ORDER_STATUSES } from "@/lib/order-types";
import { formatCurrency } from "@/lib/utils";

export default async function AdminOrdersPage({ searchParams: searchParamsPromise }: { searchParams: Promise<{ search?: string; status?: string }> }) {
  const searchParams = await searchParamsPromise;
  await requireAdminPage();
  let orders;
  try {
    orders = await listOrders({ search: searchParams.search, status: searchParams.status });
  } catch (error) {
    if (error instanceof DatabaseNotConfiguredError) {
      return <div className="rounded-3xl border border-[#dfcdb4] bg-[#fffaf3] p-8"><h1 className="font-[var(--font-display)] text-5xl">Database required</h1><p className="mt-4 leading-7 text-[#806d60]">Add DATABASE_URL to .env.local and run db/schema.sql before managing orders.</p></div>;
    }
    throw error;
  }

  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#a35642]">Operations</p><h1 className="mt-3 font-[var(--font-display)] text-6xl">Orders</h1>
      <form className="mt-8 flex flex-wrap gap-3 rounded-2xl border border-[#dfcdb4] bg-[#fffaf3] p-4"><input name="search" defaultValue={searchParams.search} placeholder="Order, customer, or phone" className="input-base min-w-[260px] flex-1" /><select name="status" defaultValue={searchParams.status || ""} className="input-base"><option value="">All statuses</option>{ORDER_STATUSES.map((status) => <option key={status} value={status}>{status}</option>)}</select><button className="btn-primary" type="submit">Search</button></form>
      <div className="mt-8 overflow-x-auto rounded-3xl border border-[#dfcdb4] bg-[#fffaf3] p-6"><table className="w-full min-w-[900px] text-left text-sm"><thead className="border-b border-[#eadcc5] text-[#806d60]"><tr><th className="pb-3">Order</th><th className="pb-3">Customer</th><th className="pb-3">Phone</th><th className="pb-3">City</th><th className="pb-3">Items</th><th className="pb-3">Total</th><th className="pb-3">Date</th><th className="pb-3">Status</th><th className="pb-3" /></tr></thead><tbody>{orders.map((order) => <tr key={order.id} className="border-b border-[#f0e5d6]"><td className="py-4 font-semibold text-[#6a2435]">{publicOrderNumber(order)}</td><td className="py-4">{order.customerName}</td><td className="py-4">{order.customerPhone}</td><td className="py-4">{order.city}</td><td className="py-4">{order.items.reduce((sum, item) => sum + item.quantity, 0)}</td><td className="py-4">{formatCurrency(order.total, "en-MA")}</td><td className="py-4">{new Date(order.createdAt).toLocaleString("en-MA")}</td><td className="py-4">{order.status}</td><td className="py-4"><Link href={`/admin/orders/${order.id}`} className="font-semibold text-[#6a2435]">View details</Link></td></tr>)}</tbody></table>{!orders.length ? <p className="py-10 text-center text-[#806d60]">No orders found.</p> : null}</div>
    </div>
  );
}