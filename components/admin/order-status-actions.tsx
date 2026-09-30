"use client";

import { useState } from "react";

import { ORDER_STATUSES, type OrderStatus } from "@/lib/order-types";

export function OrderStatusActions({ orderId, currentStatus }: { orderId: string; currentStatus: OrderStatus }) {
  const [status, setStatus] = useState(currentStatus);
  const [saving, setSaving] = useState(false);

  async function changeStatus(nextStatus: OrderStatus) {
    if (nextStatus === "Cancelled" && !window.confirm("Cancel this order? This action should only be used when the customer confirms cancellation.")) return;
    setSaving(true);
    const response = await fetch(`/api/admin/orders/${orderId}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status: nextStatus }) });
    if (response.ok) setStatus(nextStatus);
    setSaving(false);
  }

  return (
    <div className="flex flex-wrap gap-2">
      {ORDER_STATUSES.map((item) => (
        <button key={item} type="button" disabled={saving || item === status} onClick={() => changeStatus(item)} className={`rounded-full border px-4 py-2 text-sm font-semibold ${item === status ? "border-[#6a2435] bg-[#6a2435] text-white" : "border-[#d7c1a0] bg-white text-[#6a2435]"}`}>
          {item}
        </button>
      ))}
    </div>
  );
}