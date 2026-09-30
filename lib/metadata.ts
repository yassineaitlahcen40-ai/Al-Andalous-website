import type { Metadata } from "next";

import { dictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

export function createPageMetadata(locale: Locale, title: string, description?: string): Metadata {
  const localizedTitles: Record<Locale, Record<string, string>> = {
    en: {},
    fr: {
      Home: "Accueil",
      Shop: "Boutique",
      About: "A propos",
      Contact: "Contact",
      Cart: "Panier",
      Checkout: "Paiement",
      Collections: "Collections",
      Product: "Produit"
    },
    ar: {
      Home: "الرئيسية",
      Shop: "المتجر",
      About: "من نحن",
      Contact: "اتصل بنا",
      Cart: "السلة",
      Checkout: "الدفع",
      Collections: "المجموعات",
      Product: "المنتج"
    }
  };

  return {
    title: `${localizedTitles[locale][title] || title} | Al Andalous`,
    description: description || dictionary[locale].brandTag
  };
}
