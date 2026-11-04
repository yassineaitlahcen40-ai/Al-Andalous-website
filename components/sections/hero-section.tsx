import Image from "next/image";
import Link from "next/link";

import { dictionary } from "@/lib/i18n";
import { getLocalePath } from "@/lib/site";
import type { Locale, Product } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

export function HeroSection({
  locale,
  featured
}: {
  locale: Locale;
  featured: Product;
}) {
  const t = dictionary[locale];

  return (
    <section className="relative overflow-hidden">
      <div className="section-shell grid gap-10 py-10 lg:grid-cols-[0.95fr,1.05fr] lg:py-12">
        <div className="flex flex-col justify-center">
          <span className="inline-flex w-fit rounded-full border border-[#d7c1a0] bg-white/75 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-terracotta">
            {t.hero.eyebrow}
          </span>
          <h1 className="mt-6 max-w-2xl font-[var(--font-display)] text-5xl leading-[1.04] text-ink md:text-6xl">
            {t.hero.title}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-[#5d4f49] md:text-lg">
            {t.hero.text}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href={getLocalePath(locale, "/shop")} className="btn-primary">
              {t.hero.ctaPrimary}
            </Link>
            <Link href={getLocalePath(locale, "/about")} className="btn-secondary">
              {t.hero.ctaSecondary}
            </Link>
          </div>
        </div>

        <div className="relative">
          <div className="arch-frame luxury-card overflow-hidden p-3">
            <Image
              src={featured.imageUrl}
              alt={featured.imageAlt || featured.name}
              width={960}
              height={1280}
              sizes="(max-width: 1023px) 100vw, 50vw"
              className="arch-frame h-[420px] w-full object-cover sm:h-[540px]"
              priority
            />
          </div>
          <div className="luxury-card pattern-panel absolute bottom-4 start-4 end-4 max-w-xs p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-terracotta">
              {t.common.featuredCollection}
            </p>
            <h2 className="mt-3 font-[var(--font-display)] text-4xl leading-none text-ink">
              {featured.name}
            </h2>
            <p className="mt-3 line-clamp-2 text-sm leading-6 text-[#5d4f49]">{featured.excerpt}</p>
            <p className="mt-4 text-lg font-semibold text-merlot">
              {formatCurrency(featured.defaultPrice, locale)}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
