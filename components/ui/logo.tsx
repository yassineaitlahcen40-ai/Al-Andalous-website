import Image from "next/image";
import Link from "next/link";

import { getLocalePath } from "@/lib/site";
import type { Locale } from "@/lib/types";

export function Logo({ locale, invert = false }: { locale: Locale; invert?: boolean }) {
  return (
    <Link
      href={getLocalePath(locale)}
      className="flex items-center gap-3"
      aria-label="Al Andalous"
    >
      <div
        className={`relative overflow-hidden rounded-2xl border ${
          invert ? "border-white/20 bg-white/10" : "border-[#e4d5bd] bg-white/80"
        } p-2 shadow-soft`}
      >
        <Image
          src="/media/design/logo.png"
          alt="Al Andalous"
          width={132}
          height={52}
          className="h-10 w-auto object-contain"
          priority
        />
      </div>
    </Link>
  );
}
