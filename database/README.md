# MindLyft AI admin setup

The admin uses a dedicated MySQL/MariaDB database for staff accounts, published blog posts, uploaded images, and website enquiries. Do not point it at Winsquare's database.

1. Create a database and a database user with access limited to that database.
2. Run [`mindlyft_admin.sql`](./mindlyft_admin.sql) against the new database.
3. Configure the app's server environment. Hostinger may provide `DATABASE_URL` automatically; when present, the app uses it. Otherwise set `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, and `DB_PASSWORD` (for local development, copy [`../.env.example`](../.env.example) to `.env.local`).
4. Set `ADMIN_SETUP_TOKEN` to a long, random value in the server environment. Generate one with `node -e "console.log(require('node:crypto').randomBytes(32).toString('base64url'))"`.
5. Start the app and open `/admin/setup/`. Use the one-time token to create the first administrator.
6. Remove `ADMIN_SETUP_TOKEN` from the environment after setup. Admins can add staff, change roles, and update passwords from the dashboard.

`NEXT_PUBLIC_SITE_URL` should be set to the canonical production origin for generated blog URLs and SEO metadata. Cloudflare Turnstile can optionally protect admin login by setting both `TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY`.
