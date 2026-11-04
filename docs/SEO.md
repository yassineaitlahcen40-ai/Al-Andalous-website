# Al Andalous SEO and Search Console handoff

Prepared 4 November 2026 for the planned canonical origin https://atwabalandalous.com. No deployment, domain verification, sitemap submission or indexing request was performed. The domain is planned; ownership and a live site are not assumed.

## Search positioning and copy

The catalogue supports kaftans for occasions, not a claim that the business sells fabric by the metre. The homepage introduces the shop and its catalogue directly. Al Andalous / Atwab Al Andalous and الأندلس / أثواب الأندلس appear naturally in the corresponding copy. Morocco describes the primary market, not the garments' country of manufacture. No keyword-only landing pages or hidden keyword blocks were added.

English H1: Al Andalous kaftans for your special occasions

English introduction: Explore the Atwab Al Andalous kaftan collection for weddings, celebrations and evenings in Morocco. Compare colours, decorative details, sizes and prices in MAD.

English search title: Al Andalous | Kaftans for occasions in Morocco

French H1: Les caftans Al Andalous pour vos occasions

French introduction: Découvrez la collection de caftans Atwab Al Andalous pour les mariages, fêtes et soirées au Maroc. Comparez les couleurs, les détails décoratifs, les tailles et les prix en dirhams.

French search title: Al Andalous | Caftans de cérémonie au Maroc

Arabic H1: قفاطين الأندلس لمناسباتك الخاصة

Arabic introduction: اكتشفي تشكيلة قفاطين أثواب الأندلس للأعراس والاحتفالات والسهرات في المغرب. قارني الألوان والتفاصيل الزخرفية والمقاسات والأسعار بالدرهم.

Arabic search title: قفاطين الأندلس للمناسبات في المغرب | أثواب الأندلس

## Implemented

- Unique titles/descriptions for the 5 indexable page types and all 86 products in all three languages, plus descriptive private-page titles with noindex.
- Production-domain self-canonicals, reciprocal ar/fr/en hreflang links and an English x-default on equivalent pages. HTML language/direction follows the explicit language URL. Language detection acts only when a language prefix is missing; conflicting cookies, browser language or country never replace an explicit language URL. Locale-detection redirects are temporary and not publicly cached.
- Open Graph and Twitter metadata use the actual logo or product photograph, localized copy and canonical URL.
- /sitemap.xml contains 273 URLs: (5 public pages + 86 products) × 3 languages. No invented modification dates, private pages or search/filter combinations are added.
- /robots.txt references the production sitemap and permits public language pages and assets. API crawling is disallowed. Private HTML routes are not disallowed there, allowing crawlers to see their noindex tags. Robots instructions are not access controls: admin authentication remains enforced.
- Admin, cart, checkout and API responses have X-Robots-Tag controls; admin/cart/checkout HTML has noindex metadata. Missing products return 404.
- Product and visible breadcrumb JSON-LD uses actual catalogue names, descriptions, images, canonical URLs and MAD prices. No ratings, reviews, material, manufacturing origin, shipping terms, stock count or availability value is asserted. Availability is omitted because it is not verified. Do not replace it with InStock just to remove a warning. Search eligibility and merchant enhancements depend on Google's rules and future verified business information.
- Product descriptions now describe visible colour/design details. Legacy claims about handmade production, fibres, family history, Marrakech origins and worldwide delivery were removed. The unused sample-testimonial component and its fabricated text were removed. All languages now use the same product translation manifest; inconsistent original translations were corrected. Editorial model/display names distinguish similar colourways without visible reference numbers; they are not manufacturer identifiers.
- Descriptive image alternatives, visible breadcrumbs, crawlable footer language links and proper shop heading levels improve navigation. Collections link to all products; the sitemap also exposes products beyond the shop's initial 24-card view. Existing image optimization, responsive sizes and lazy loading remain; request-scoped catalogue memoization avoids repeated file reads. No tracking scripts or new runtime dependencies were added.

Canonical configuration lives in lib/seo.ts. The planned domain is deliberately independent of localhost, preview hosts and request Host headers. Set NEXT_PUBLIC_SITE_URL to the same final HTTPS origin privately at launch for notification links and environment validation. Keep previews protected and out of search; canonical links alone do not make a preview private. Git-triggered deployments remain disabled in vercel.json.

## Business information to confirm

1. Stock/availability per design and size, and whether similar photographs represent separate designs or colourways. The database currently does not manage/reserve stock.
2. Official model/display names. New distinct labels are editorial shop names for clarity, not verified supplier/model identifiers.
3. Fibre/material composition, lining, manufacturing country, actual techniques (including any sfifa/randa or handwork claims), garment dimensions, size guide and care instructions. These cannot be established from a photo alone and were not asserted.
4. Final prices, availability, delivery countries/fees/times, returns/exchanges and privacy/customer-data retention policies. Current prices remain unchanged at 1,300–2,800 MAD. Existing checkout delivery calculation is zero; this SEO work does not validate that business policy or change checkout behavior.
5. Legal business details, customer contact information, any physical address and verified social profiles. No LocalBusiness address, unverified social sameAs, reviews, ratings or GTINs were invented. No by-the-metre fabric sales are claimed.

## After an authorized public deployment

1. Confirm domain ownership, HTTPS and the preferred non-www hostname. In hosting/DNS settings choose atwabalandalous.com as primary and redirect any www/old hostname to it. Confirm the final site has no access-protection challenge or accidental noindex on public pages; keep admin/private pages noindex and authenticated. Never remove preview protection just for SEO testing.
2. In [Google Search Console](https://search.google.com/search-console), add a Domain property for atwabalandalous.com (no https:// or path). Copy Google's provided verification TXT record into your domain's DNS dashboard, preserving existing DNS records. Wait for propagation and click Verify. Keep the TXT record afterward. The token is supplied by Google to the domain owner; this project contains no fabricated token. [Official ownership verification instructions](https://support.google.com/webmasters/answer/9008080).
3. Open https://atwabalandalous.com/robots.txt and https://atwabalandalous.com/sitemap.xml and confirm HTTP 200. In the verified property, open Sitemaps and submit the sitemap URL. Inspect representative /ar, /fr, /en and product URLs using URL Inspection → Test live URL. Check Google-selected versus declared canonical once data is available. Request indexing for a few representative pages after correcting any reported blockers; sitemap submission is not an indexing guarantee. [Sitemap submission guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap).
4. Run a live product URL through [Rich Results Test](https://search.google.com/test/rich-results). Check Product and Breadcrumb detections against the visible content. Investigate errors; record optional warnings for genuinely missing facts rather than fabricating values. Use the rendered HTML to confirm reciprocal language alternatives. [Google product guidance](https://developers.google.com/search/docs/appearance/structured-data/product-snippet), [language-alternate guidance](https://developers.google.com/search/docs/specialty/international/localized-versions).
5. Monitor indexing reports and search performance over time. Search Console can report discovery, crawl or indexing issues, and Google may choose a different title/snippet. There is no claim that the site is already indexed and no guarantee of first-place rankings, rich results, traffic or a particular indexing date.

## Maintaining the catalogue

Use lib/catalog-additions.json for consistent ar/fr/en product names, descriptions and optional gallery views; numbered descriptions remain synchronized as fallback. IDs/image URLs and price files are unchanged by this work. Confirm real product details before adding claims. When new stock facts are verified, show them visibly and add matching schema availability. Do not populate aggregateRating or review without genuine eligible reviews.

## Checks

Automated tests cover unique metadata for every public page/product, self/reciprocal alternates, all sitemap URLs, private noindex, explicit-locale detection, JSON-LD prices and safe escaping. Production smoke checks inspect rendered HTML for one H1, canonical/alternate/OG tags and Product/Breadcrumb data, along with sitemap, robots, private headers and a product 404. Existing catalogue, checkout-without-database, authentication and local schema checks remain. Hosted Google validators and Search Console require a later live deployment and were not run against the planned domain.
