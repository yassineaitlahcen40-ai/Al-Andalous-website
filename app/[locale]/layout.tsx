import { notFound } from "next/navigation";

import { PageShell } from "@/components/ui/page-shell";
import { getDirection, isLocale } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

export default async function LocaleLayout({
  children,
  params: paramsPromise
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const params = await paramsPromise;
  if (!isLocale(params.locale)) {
    notFound();
  }

  const locale = params.locale as Locale;
  const direction = getDirection(locale);

  return (
    <div
      dir={direction}
      lang={locale}
      className={`${locale === "ar" ? "font-[var(--font-arabic)]" : "font-[var(--font-sans)]"}`}
    >
      <PageShell locale={locale}>{children}</PageShell>
    </div>
  );
}
