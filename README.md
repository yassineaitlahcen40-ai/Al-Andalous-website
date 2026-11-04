# Al Andalous

Premium multilingual e-commerce website for a Moroccan kaftan brand, built with Next.js 16, React 19, TypeScript, and Tailwind CSS.

## Features

- Premium Marrakech-inspired visual design with warm luxury tones, arches, subtle geometric textures, and polished product presentation
- Multilingual storefront in English, French, and Arabic
- Automatic locale detection using country headers when available, then browser language fallback
- Proper RTL support for Arabic and LTR layouts for English and French
- Dynamic product catalog generated from local numbered files
- Product detail pages with size selector and instant price switching
- Persistent cart with size-specific pricing saved in local storage
- Guest checkout with server-validated Morocco cash-on-delivery orders
- Responsive layout for mobile, tablet, and desktop

## Tech Stack

- Next.js App Router
- React
- TypeScript
- Tailwind CSS

## Project Structure

```text
app/
components/
lib/
design/
kaftans-pics/
descriptions/
sizes-prices/
```

## Install

1. Install Node.js 24.x.
2. Install dependencies:

```bash
npm install
```

## Run In Development

```bash
npm run dev
```

Open `http://localhost:3000`.

## Build For Production

```bash
npm run build
npm run start
```

## Product Folder Rules

The catalog is generated automatically from local files. Add new products by placing matching numbered files in these folders:

- `kaftans-pics`
- `descriptions`
- `sizes-prices`

Use the same number for each product across all three folders.

Example:

- `kaftans-pics/9.jpg`
- `descriptions/9.txt`
- `sizes-prices/9.txt`

Supported image formats:

- `.jpg`
- `.jpeg`
- `.png`
- `.webp`

The app also supports a legacy fallback folder named `description/` if it already exists, but `descriptions/` is the recommended folder name moving forward.

## Description File Format

Each description file should be plain text.

Recommended format:

```text
Kaftan Name

Full product description paragraph one.

Full product description paragraph two.
```

How it is used:

- First non-empty line becomes the product name
- Remaining text becomes the product description
- If the file is missing, the app falls back to a generic product name and placeholder description

## Sizes And Prices File Format

Each size-price file should be plain text using one size per line:

```text
S: 1800
L: 1800
```

How it is used:

- Each line becomes one selectable size option
- The displayed product price updates instantly when the selected size changes
- The selected size and matching price are stored in the cart
- If the file is missing, the app falls back to a default size entry

## Language Detection

Locale selection works in this order:

1. Saved `locale` cookie from the manual language switcher
2. Country headers from the hosting platform such as `x-vercel-ip-country` or `cf-ipcountry`
3. Browser `Accept-Language` header
4. English fallback

Default behavior:

- Arabic for Morocco and Arabic-speaking regions
- French for France and French-speaking regions
- English otherwise

Manual language switching is always available in the header and footer.

## Logo

Place the brand logo in:

```text
design/logo.png
```

The site header and footer automatically load that file without distorting its proportions.

## Cash On Delivery Admin

COD orders are stored in PostgreSQL and are managed from `/admin`. The customer remains a guest; only the admin area requires authentication.

### Required environment variables

Copy `config/environment.example` to `.env.local` and configure:

- `DATABASE_URL`: a PostgreSQL connection string. A hosted provider such as Neon, Supabase, or Railway is recommended for deployment.
- `AUTH_SECRET`: a random secret with at least 32 characters.
- `ADMIN_EMAIL`: the email used to sign in to `/admin/login`.
- `ADMIN_PASSWORD_HASH`: generate it without putting a plaintext password in source control:

```bash
npm run admin:setup
```

The helper creates an ignored `.env.admin.local` with fresh admin configuration; copy its values privately into hosting secrets. It does not print the password or hash.

### Database migration

Run `db/schema.sql` once against the configured PostgreSQL database. For example, with `psql`:

```bash
psql "$DATABASE_URL" -f db/schema.sql
```

### Notifications

Email notifications use Resend when `RESEND_API_KEY` and `ADMIN_NOTIFICATION_EMAIL` are configured. Phone notifications use Twilio when the four `TWILIO_*` variables and `ADMIN_NOTIFICATION_PHONE` are configured. Resend and Twilio require their own accounts and may charge according to their current plans. Notification failures are logged but never undo a saved order.

The order is always written first, with prices recalculated on the server from the catalog. Each order stores an immutable item and price snapshot.

### Deployment checklist

1. Configure all required environment variables in the hosting provider.
2. Run `db/schema.sql` against the production PostgreSQL database.
3. Configure a verified Resend sender domain if email notifications are enabled.
4. Configure a Twilio WhatsApp sender or SMS-capable number if phone notifications are enabled.
5. Set `NEXT_PUBLIC_SITE_URL` to the real HTTPS domain so notification links point to the deployed admin order page.
6. Open `/admin/login` and verify a test COD order, status changes, and notifications before launch.

## Notes

- Product images are served from local project folders through a Next.js route, so you can keep adding numbered files without changing component code.
- Arabic layout uses RTL automatically.
- Cart state is stored in browser local storage for now.
- Contact details in `lib/site.ts` are placeholder values and should be updated for the real business.

## Current storefront

The catalogue contains 86 listings. Additional localized names, descriptions, collection assignments and gallery images are stored in `lib/catalog-additions.json`. Its localized entries take precedence over the numbered description files. Product IDs and image filenames remain internal; displayed product names do not include reference numbers.

Catalogue prices are in MAD. The current range is 1,300–2,800 MAD, with equal S/L pricing. Saved carts refresh their prices from the server catalogue; checkout validates every price server-side. New photos are stored in `kaftans-pics/` and additional views in `kaftans-gallery/`.

The contact form opens a draft in the visitor's email application. Collection advice is available through the contact page; no newsletter subscription service is connected.

## Before public launch

- Set the real HTTPS site URL and replace the `example.com` metadata base in `app/layout.tsx`.
- Configure database, admin authentication and optional notifications through the hosting provider's secret settings. Never commit local environment files, passwords, hashes or API keys.
- Apply `db/schema.sql` and verify a complete test order, admin access and notifications in a non-public environment.
- Confirm production costs, final prices, available sizes, descriptions and delivery/return terms with the business.
- Confirm business contact information and publish privacy, delivery and returns policies.
- Review dependency security updates and validate the chosen hosting platform's image-file access.

Generated build output, TypeScript caches, dependency directories, local databases, logs and `.env` files are ignored. The committed environment template contains variable names with empty values only.

### First public launch

See [docs/LAUNCH.md](docs/LAUNCH.md) for the current capability audit, compromised-credential response, Vercel Pro + Neon setup, costs, exact empty environment placeholders and beginner dashboard steps. No cloud service is assumed to exist. Do not reuse any historical database credentials. Automatic Git deployments are disabled in vercel.json until a separate launch decision.

The reviewed dependency upgrade uses Next.js 16.4.5 and React 19.3.1; run npm audit again before launch. Local tools include npm run admin:setup (hidden password input, no secrets printed), npm run db:migrate, npm run env:check -- --production, npm test and npm run test:smoke. No database is required to build or browse the catalogue.

## Search and language metadata

See [docs/SEO.md](docs/SEO.md) for the planned atwabalandalous.com canonicals, Arabic/French/English alternates, product and breadcrumb structured data, business facts to verify and the Google Search Console handoff. Public pages are prepared for crawling after an authorized launch; no deployment or indexing submission has been performed.
