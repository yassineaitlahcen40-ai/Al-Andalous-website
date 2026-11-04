import { NextResponse } from "next/server";

import { requireAdminApi } from "@/lib/admin-auth";
import { DatabaseNotConfiguredError } from "@/lib/db";
import { getOrderById, updateOrderStatus } from "@/lib/orders";
import { ORDER_STATUSES, type OrderStatus } from "@/lib/order-types";

export async function GET(_request: Request, { params: paramsPromise }: { params: Promise<{ id: string }> }) {
  const params = await paramsPromise;
  if (!(await requireAdminApi())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const order = await getOrderById(params.id);
    return order ? NextResponse.json({ order }) : NextResponse.json({ error: "Order not found" }, { status: 404 });
  } catch (error) {
    if (error instanceof DatabaseNotConfiguredError) return NextResponse.json({ error: "Database is not configured." }, { status: 503 });
    console.error("Admin order lookup failed");
    return NextResponse.json({ error: "Unable to load order." }, { status: 500 });
  }
}

export async function PATCH(request: Request, { params: paramsPromise }: { params: Promise<{ id: string }> }) {
  const params = await paramsPromise;
  if (!(await requireAdminApi())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = (await request.json().catch(() => null)) as { status?: string } | null;
  if (!body?.status || !ORDER_STATUSES.includes(body.status as OrderStatus)) {
    return NextResponse.json({ error: "Invalid order status" }, { status: 400 });
  }
  try {
    const order = await updateOrderStatus(params.id, body.status as OrderStatus);
    return order ? NextResponse.json({ order }) : NextResponse.json({ error: "Order not found" }, { status: 404 });
  } catch (error) {
    if (error instanceof DatabaseNotConfiguredError) return NextResponse.json({ error: "Database is not configured." }, { status: 503 });
    console.error("Admin order update failed");
    return NextResponse.json({ error: "Unable to update order." }, { status: 500 });
  }
}