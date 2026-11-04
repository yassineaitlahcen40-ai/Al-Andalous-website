import type { MetadataRoute } from "next";
import { getProducts } from "@/lib/products";
import { absoluteUrl, localeAlternates, SEO_LOCALES } from "@/lib/seo";
export default function sitemap():MetadataRoute.Sitemap {
 const paths=["","/shop","/collections","/about","/contact",...getProducts("en").map(p=>`/product/${p.id}`)];
 return paths.flatMap(path=>SEO_LOCALES.map(locale=>({url:absoluteUrl(`/${locale}${path}`),alternates:{languages:localeAlternates(path)}})));
}
