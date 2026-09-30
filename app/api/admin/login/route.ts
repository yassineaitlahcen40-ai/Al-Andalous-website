import { NextResponse } from "next/server";

import { createAdminSession, verifyAdminCredentials } from "@/lib/admin-auth";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { email?: string; password?: string } | null;
  const email = String(body?.email || "").trim();
  const password = String(body?.password || "");

  if (!email || !password || !(await verifyAdminCredentials(email, password))) {
    return NextResponse.json({ error: "Invalid admin credentials." }, { status: 401 });
  }

  await createAdminSession(email);
  return NextResponse.json({ ok: true });
}