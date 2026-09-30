"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    const response = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password }) });
    if (!response.ok) {
      setError("Invalid email or password.");
      setLoading(false);
      return;
    }
    router.replace("/admin");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f5eee3] px-6">
      <form onSubmit={submit} className="w-full max-w-md rounded-3xl border border-[#dfcdb4] bg-[#fffaf3] p-8 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#a35642]">Private access</p>
        <h1 className="mt-4 font-[var(--font-display)] text-5xl text-[#2c2020]">Admin login</h1>
        <div className="mt-8 space-y-4">
          <input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Admin email" className="input-base w-full" />
          <input required type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Password" className="input-base w-full" />
        </div>
        {error ? <p className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-800">{error}</p> : null}
        <button disabled={loading} className="btn-primary mt-6 w-full" type="submit">{loading ? "Signing in..." : "Sign in"}</button>
      </form>
    </main>
  );
}