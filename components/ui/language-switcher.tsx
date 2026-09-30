"use client";

import { usePathname, useRouter } from "next/navigation";

import { dictionary, locales } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

export function LanguageSwitcher({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const router = useRouter();

  function onChange(nextLocale: string) {
    const segments = pathname.split("/");
    segments[1] = nextLocale;
    document.cookie = `locale=${nextLocale}; path=/; max-age=31536000`;
    router.push(segments.join("/") || "/");
  }

  return (
    <label className="relative flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#6b5a4f]">
      <select
        aria-label="Language switcher"
        value={locale}
        onChange={(event) => onChange(event.target.value)}
        className="rounded-full border border-[#d7c1a0] bg-white/80 px-3 py-2 text-[11px] uppercase tracking-[0.2em] text-ink outline-none"
      >
        {locales.map((item) => (
          <option key={item} value={item}>
            {dictionary[item].localeLabel}
          </option>
        ))}
      </select>
    </label>
  );
}
