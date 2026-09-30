import { NextResponse } from "next/server";

import { requireAdminApi } from "@/lib/admin-auth";
import { DatabaseNotConfiguredError } from "@/lib/db";
import { listOrders } from "@/lib/orders";

export async function GET(request: Request) {
  if (!(await requireAdminApi())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  try {
    const orders = await listOrders({
      search: searchParams.get("search") || undefined,
      status: searchParams.get("status") || undefined
    });
    return NextResponse.json({ orders });
  } catch (error) {
    if (error instanceof DatabaseNotConfiguredError) {
      return NextResponse.json({ error: "Admin orders require DATABASE_URL and the database migration." }, { status: 503 });
    }
    console.error("Admin orders list failed", error);
    return NextResponse.json({ error: "Unable to load orders." }, { status: 500 });
  }
}