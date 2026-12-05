import Image from "next/image";
import Link from "next/link";
import { getLocalePath } from "@/lib/site";
import type { Locale } from "@/lib/types";

export function Logo({ locale, invert = false }: { locale: Locale; invert?: boolean }) {
  const subtitle = locale === "ar" ? "قفاطين مغربية" : locale === "fr" ? "Caftans marocains" : "Moroccan kaftans";
  return (
    <Link href={getLocalePath(locale)} className={`brand-lockup${invert ? " brand-lockup-inverse" : ""}`} aria-label="Al Andalous">
      <span className="brand-emblem">
        <Image src="/media/design/logo-hq.webp" alt="" width={128} height={128} sizes="(max-width: 639px) 56px, 68px" className="brand-image" priority={!invert} />
      </span>
      <span className="brand-wordmark" aria-hidden="true">
        <span className="brand-name">Al Andalous</span>
        <span className="brand-subtitle">{subtitle}</span>
      </span>
    </Link>
  );
}
