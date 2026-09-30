import type { Locale } from "@/lib/types";

export const siteConfig = {
  name: "Al Andalous",
  email: "atwab.alandalous@gmail.com",
  phone: "+212633114082",
  whatsapp: "https://wa.me/212633114082",
  instagram: "https://instagram.com",
  facebook: "https://facebook.com"
};

export function getLocalePath(locale: Locale, path = "") {
  return `/${locale}${path}`;
}
