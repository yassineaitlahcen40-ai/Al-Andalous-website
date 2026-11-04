import type { MetadataRoute } from "next";
import { absoluteUrl, SITE_URL } from "@/lib/seo";
export default function robots():MetadataRoute.Robots {
 // Private HTML pages remain crawlable so crawlers can see noindex; authentication protects admin data.
 return {rules:{userAgent:"*",allow:"/",disallow:["/api/"]},sitemap:absoluteUrl("/sitemap.xml"),host:SITE_URL};
}
