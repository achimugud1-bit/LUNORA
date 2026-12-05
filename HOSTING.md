# LUNORA deployment — demo storefront

1. Extract this archive and upload the contents (not the original ZIP) to a new private GitHub repository. Keep the original ZIP privately as a backup; it includes existing database and uploads, which are intentionally excluded from this clean deployment.
2. With the account owner's help, create a Railway project from that repository. The Dockerfile and railway.toml build and run both frontend and API together.
3. Attach a persistent volume at `/data` before deployment. Use one service replica. Check hosting fees before proceeding.
4. Under Variables, set `JWT_SECRET` to a unique random secret of at least 32 characters and `ADMIN_SETUP_KEY` to a separate long random secret. Generate each locally with `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"`. Never commit these values. Docker defaults set the database, uploads, production mode, static serving, demo catalogue and demo payment provider. Do not switch to Stripe: live checkout is not implemented.
5. Deploy and generate a public domain in Networking. Check `/api/health`, `/`, `/shop.html`, `/admin.html`. At `/admin.html` create the administrator using the setup key, then remove ADMIN_SETUP_KEY and redeploy to close browser admin creation. Admins can promote users from the dashboard.
6. This deployment starts a fresh demo catalogue. Do not use it for real sales or collect real card details. Replace demo catalogue data and integrate a hosted payment checkout with an authorized merchant account before accepting orders. Back up the persistent volume regularly.

## Local testing
Node 22.13+ (latest Node 22 patch recommended). Install both dependency sets with `npm ci --prefix backend` and `npm ci --prefix frontend`. Run `npm run build`, then from the root run `npm start` after copying backend/.env.example to backend/.env. For local development, `npm run dev` starts both servers. For production testing set the variables above, use a separate DB_PATH and UPLOAD_DIR, and run `npm start`.

## Verification
Recovered missing tracked source files from the included Git HEAD; preserved present source files. TypeScript and production frontend build passed; original 94 frontend unit tests passed; 96 API integration tests passed on a fresh development database after hosting changes. Homepage returned HTTP 200. No cloud deployment or real payment testing was performed. Original custom data, uploads and uncommitted missing files cannot be guaranteed recovered. Rotate any secrets from the original archive if they were shared or committed.

## Vercel build repair (December 2026)

Each service now declares its own install and build commands. The backend build
only checks server syntax; it never runs Vite. The frontend alone owns `dist`.
This prevents an inherited root build command from causing two Vite builds to
empty and regenerate the same output while Vercel collects hashed assets.
The reported race is a hypothesis; the original deployment logs and project
settings were not available to reproduce it. Keep Vite's normal output cleanup.

Set the Vercel project Root Directory to the repository root. Remove dashboard
build/output overrides and use the committed service configuration. Use Node 24
for installation and runtime; `better-sqlite3` is a native Node dependency and
must be installed on the target Linux architecture, never copied from a laptop.
The backend's production build does not migrate or seed a database.

**Runtime storage is still a deployment blocker.** This backend uses synchronous
SQLite transactions and local image uploads. Vercel Functions have no durable
local filesystem; `/tmp` is not persistent storage. Do not point DB_PATH or
UPLOAD_DIR there as a production workaround. The services build configuration
alone does not make the backend safe to run on Vercel.

To preserve the existing API and upload behavior, deploy the backend as one
replica on a host with a persistent volume (the Railway configuration above is
provided), then proxy `/api/:path*` and `/uploads/:path*` from Vercel to its HTTPS
origin and remove the Vercel backend service. An alternative is an explicit
migration of the database layer to a hosted database and uploads to object
storage; that requires credentials, migration and transaction testing before
production. No external backend or storage was provisioned by this repair.

Verify JWT_SECRET on the actual backend host: it must be present, stable across
restarts and at least 32 characters. Never put it in a VITE_* variable or commit
it. Local tests generate a temporary random secret in memory; no deployed secret
was read or verified. Maintain the same secret during routine redeploys so
existing sessions remain valid.

`npm run test:production` builds all eight pages, verifies every HTML JavaScript
and CSS reference, starts an isolated production server with temporary storage,
checks page HTTP responses, runs the API integration suite, and removes test
data. It exercises demo checkout only: real payment processing is not implemented
by the existing application. These are HTTP/API and unit tests, not an automated
browser interaction test of the admin dashboard.
