# Atwab Al Andalous — first launch guide

Prepared 4 November 2026. No database, host or domain is assumed to exist. No account, purchase, cloud database or public deployment was created during this work. Historical credentials were not opened, reused or tested; Git history was not rewritten.

## What works now

| Feature | Without PostgreSQL | What production needs |
| --- | --- | --- |
| Homepage, 86-product catalogue, photos, galleries, search, sorting, sizes and EN/FR/AR | Works from repository files | Node hosting and included asset folders |
| Cart | Works in browser local storage | Browser storage; not a customer account or shared cart |
| Contact | Opens the visitor's email application; email/phone/WhatsApp links work | Confirm business contact details; no contact-form inbox backend |
| Newsletter | No subscription backend; replaced by atelier advice link | No service needed for current design |
| COD checkout | Bag works; ordering is unavailable and API returns 503 | New PostgreSQL connection plus migrated schema |
| Admin sign-in | Can work with fresh AUTH_SECRET, ADMIN_EMAIL and ADMIN_PASSWORD_HASH | Three server environment variables; no database lookup for sign-in |
| Order dashboard, search, detail and status changes | Unavailable without database | New PostgreSQL connection and migration |
| Order email/phone notifications | Disabled when variables are blank | Optional Resend/Twilio setup; only runs after an order is stored |

There is no online card payment integration or courier integration. Delivery is currently charged at zero by the server. Confirm shipping coverage and the free-delivery policy before launch. Size selection is approximate; the team contacts customers for measurements. Inventory is not reserved or decremented automatically: availability and COD confirmation are manual business tasks.

The catalogue and prices remain in numbered files and lib/catalog-additions.json; database product/product_variant tables do not populate the shop. The admins table is also currently unused: admin authentication reads environment values. Order storage uses customers, orders and order_items in one transaction, immutable item/price snapshots, a unique idempotency key, same-key transaction locking and order_status_history triggers. No seed administrator or catalogue import is required to enable the current application.

## Handle the old exposure first

If the old provider account still exists, sign in directly through that provider's official dashboard. Revoke/reset the exposed database user's password (or disable/delete that user), terminate existing sessions where supported, review access/audit logs and unexpected billing, and rotate any other credential that was reused. A password reset alone may not end existing connections. Contact provider support if access is lost. Do not reconnect to the old database to check whether the published password still works. If the account was closed, confirm revocation/closure with the provider. All launch credentials must be newly created. Removing a value from today's files does not remove it from old commits; history cleanup is a separate future decision.

## One recommended setup and cost

Use Vercel Pro for the Node/Next.js application and Neon Launch for PostgreSQL 17. Put both in Frankfurt (Vercel fra1; Neon AWS Europe Frankfurt). This matches the app's server routes, PostgreSQL transactions, local catalogue and image files; static-only hosting would not support orders/admin. No object-storage service is required for the current committed photos. HTTPS is handled by the host.

Vercel Pro is $20/month with one deploying seat and $20 of usage credit; extra usage, seats and add-ons can cost more. Hobby is explicitly non-commercial, so it is unsuitable for this shop. [Pricing](https://vercel.com/docs/plans/pro-plan), [commercial-use policy](https://vercel.com/docs/limits/fair-use-guidelines).

Neon Launch is usage-based with no monthly minimum: compute $0.106/CU-hour, storage $0.35/GB-month, with separately billed restore history/backups and other extras. Its pricing page illustrates approximately $15/month for intermittent usage; that is an example, not a fixed fee. Vercel plus that example is about $35/month before tax, extra usage, domain registration and optional messaging. Set spend alerts; alerts are not necessarily hard caps. Free Neon can be used for initial non-live testing (100 CU-hours/month and 1 GB/project), then choose Launch before taking real orders and configure backups/restore retention. Paid Neon is a customer/company service without Vercel Hobby's non-commercial restriction. [Neon pricing](https://neon.com/pricing), [terms](https://neon.com/platform-terms).

A custom domain is not required for a protected preview. Its registration/renewal cost depends on the name/TLD and registrar; none was selected or purchased. Do not assume a domain promotion covers future renewal. Resend/Twilio are optional, separate services; leaving them disabled avoids their charges, but means checking the admin dashboard manually.

## Exact configuration — empty placeholders only

Copy config/environment.example to an ignored .env.local in a clean local checkout. Enter NEW values privately in your editor. Never paste them into chat, screenshots, Git, command arguments or README files.

Required server/build settings in Vercel Project Settings → Environment Variables, Production:

```dotenv
NEXT_PUBLIC_SITE_URL=
DATABASE_URL=
AUTH_SECRET=
ADMIN_EMAIL=
ADMIN_PASSWORD_HASH=
```

NEXT_PUBLIC_SITE_URL is the final HTTPS origin (it is public, and changes require a rebuild). DATABASE_URL is a NEW Neon pooled connection for the correct production database. AUTH_SECRET is a new random secret of at least 32 characters. ADMIN_EMAIL is the administrator's sign-in email. ADMIN_PASSWORD_HASH is a bcrypt hash, not the plaintext password. Only the site URL may use NEXT_PUBLIC_; database and auth values must remain server-only. Mark sensitive values as sensitive in the hosting dashboard.

Local migration setting only, in ignored .env.local; do not configure it in the public app:

```dotenv
DATABASE_MIGRATION_URL=
```

Use a NEW direct/unpooled connection for migrations, not the pooler. The app uses a small pool (2 connections), prepare:false, idle timeout and verified TLS for remote PostgreSQL. [Neon pooling](https://neon.com/docs/connect/connection-pooling).

Optional Resend group — set all three in Vercel Production to enable order email:

```dotenv
ADMIN_NOTIFICATION_EMAIL=
RESEND_API_KEY=
NOTIFICATION_FROM_EMAIL=
```

Optional Twilio group — set all four in Vercel Production to enable phone notifications:

```dotenv
ADMIN_NOTIFICATION_PHONE=
TWILIO_ACCOUNT_SID=
TWILIO_AUTH_TOKEN=
TWILIO_FROM_NUMBER=
```

The Resend sender must be verified; WhatsApp/SMS sending must be enabled by Twilio. Do not assume a WhatsApp sandbox or unverified sender is production-ready. Missing optional groups deliberately disable their channels. Notification failure does not roll back a saved order; monitor provider delivery logs and the admin dashboard.

For Preview, use a separate test database and distinct fresh auth values. Leave messaging disabled so test orders do not notify real recipients. Never point a preview at the production customer database. No Neon/Vercel account password or provider API-management token belongs in this application's configuration. Node 24.x is selected in package.json; NODE_ENV is managed by the host.

## Beginner steps — do these yourself in this order

1. Handle any still-existing compromised provider account as described above. Enable MFA on GitHub, Neon and Vercel accounts. Do not send account passwords or connection strings to this chat.
2. Create a Neon account on the Free plan first; no purchase is needed for this preparation step. Create a NEW project named atwab-al-andalous, choose PostgreSQL 17 and AWS Europe (Frankfurt). Start with an empty test database; never reuse the old connection. Before live orders, choose Launch and set spending notifications, restore retention and scheduled backups; verify a restore into a separate test database.
3. In Neon, open Connect for that new database. Copy its pooled connection into DATABASE_URL in your private local .env.local; copy its direct connection into DATABASE_MIGRATION_URL. Keep both out of chat. Use separate database/project credentials for protected testing and production. Do not copy a production database containing real customer data into development.
4. In a clean checkout, install Node 24 and run npm ci. Run npm run admin:setup yourself in an interactive terminal. It asks for your email and a hidden, confirmed password (12+ characters, no more than 72 UTF-8 bytes) and creates ignored .env.admin.local. It prints no password, hash or signing secret. Open that file privately when you later copy its three values to Vercel; local npm run dev/start loads it safely. Do not overwrite it with older values. Do not put the plaintext password in any environment variable.
5. Run npm run db:migrate locally. It needs DATABASE_MIGRATION_URL, takes a transaction lock, applies db/schema.sql atomically, and can be rerun. It prints no connection information. Alternatively, run the schema file in Neon's SQL Editor against the NEW database. No old data, seed credentials or paid API is needed. Do not add migration commands to the Vercel build: review and run each production migration separately. Future schema changes should have reviewed, versioned migrations and a backup.
6. Set the intended HTTPS site URL privately and run npm run env:check -- --production. It validates presence/format, not connectivity, migrations or provider delivery. With no accounts configured, missing-variable errors are expected. Locally, test with npm test, npm run build and npm run test:smoke; the smoke test uses fresh credentials in memory and no external database. After Neon is configured, make a real test COD order and verify it appears with correct prices in admin, changes status and records history. Repeat after a process restart to confirm persistence. Test failed submission/retry without losing the cart. Notifications need a separate provider delivery test if enabled.
7. When ready to prepare hosting, create your Vercel account/team and select Pro for commercial use. Link the GitHub repository and choose main, Next.js, Node 24.x, npm ci, npm run build and the normal Next.js output. Configure the required Production environment variables above and a separate protected Preview environment. Stop before any Deploy/Promote button: importing a project can create an initial deployment. The committed vercel.json disables Git-triggered auto-deployments; this is not access protection and does not block manual/initial deployments. Do not deploy publicly until explicitly ready. [Git deployment control](https://vercel.com/docs/project-configuration/git-configuration).
8. Before any preview, require Vercel Authentication (deployment protection), using the included authentication option rather than a paid password-protection add-on unless deliberately chosen. Configure WAF rate limits for POST /api/admin/login and /api/checkout, and verify abuse limits; the app does not implement a distributed rate limiter. Enable spend alerts/automatic pause deliberately, understanding that a pause takes ordering offline.
9. After protected end-to-end testing, choose a domain, approve its purchase/renewal price yourself, add the requested DNS records and verify HTTPS. Confirm privacy, delivery, returns, customer-data retention and business contact information; the current app has no dedicated policy pages. Confirm delivery countries, free-delivery policy, catalogue accuracy and manual stock handling. Then update NEXT_PUBLIC_SITE_URL, rebuild, and arrange a separate explicit public-launch action. Automatic deployments stay disabled until deliberately changed in a later commit.

## Security updates and validation boundaries

Next.js was upgraded from 14.2.35 to 16.4.5 and React/React DOM to 19.3.1, with async route params/cookies and proxy.ts migration. Compatible dependency updates resolved the fresh audit's 9 findings (1 critical, 5 high, 3 moderate) to zero across production and development dependencies. The lockfile includes sharp 0.35.5 and patched PostCSS/transitive packages. Current advisory basis: [Next.js security release](https://nextjs.org/blog/nextjs-security-update-october-14-2026), [SVG optimizer advisory](https://github.com/advisories/GHSA-2464-fhr4-w9xw), [16.4.5 release](https://github.com/vercel/next.js/releases/tag/v16.4.5).

Local schema tests use PGlite (an embedded PostgreSQL engine), not your future Neon instance. They apply the fresh schema twice and exercise status history, uniqueness, quantity constraints and transaction rollback. This does not prove a future provider's networking, credentials, permissions, backups or notifications. Those remain account-dependent acceptance checks. No live orders or customer data were used. Successful builds do not replace ongoing security updates or an application security review.
