import { headers } from "next/headers";
import { isLocale, getDirection } from "@/lib/i18n";
import { SITE_URL } from "@/lib/seo";
import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope, Noto_Naskh_Arabic } from "next/font/google";

import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"]
});

const sans = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700", "800"]
});

const arabic = Noto_Naskh_Arabic({
  subsets: ["arabic"],
  variable: "--font-arabic",
  weight: ["400", "500", "600", "700"]
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: { icon: { url: "/media/design/logo.png", type: "image/png" }, apple: "/media/design/logo.png" },
  title: "Al Andalous",
  description: "Al Andalous kaftans for weddings, celebrations and evenings."
};

export default async function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const requestedLocale=(await headers()).get("x-site-locale") || "en";
  const locale=isLocale(requestedLocale) ? requestedLocale : "en";
  return (
    <html
      lang={locale}
      dir={getDirection(locale)}
      className={`${display.variable} ${sans.variable} ${arabic.variable}`}
      suppressHydrationWarning
    >
      <body>{children}</body>
    </html>
  );
}
