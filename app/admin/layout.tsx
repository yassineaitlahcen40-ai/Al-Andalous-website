import type { Metadata } from "next";
import { PRIVATE_ROBOTS } from "@/lib/metadata";
export const metadata: Metadata = {title:"Administration | Al Andalous",robots:PRIVATE_ROBOTS};
import Link from "next/link";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#f5eee3] text-[#2c2020]">
      <header className="border-b border-[#dfcdb4] bg-[#fffaf3]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-5">
          <Link href="/admin" className="font-[var(--font-display)] text-3xl text-[#6a2435]">Al Andalous Admin</Link>
          <nav className="flex items-center gap-5 text-sm font-semibold text-[#6d5c52]">
            <Link href="/admin">Dashboard</Link>
            <Link href="/admin/orders">Orders</Link>
            <form action="/api/admin/logout" method="post"><button type="submit">Sign out</button></form>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-6 py-10">{children}</main>
    </div>
  );
}