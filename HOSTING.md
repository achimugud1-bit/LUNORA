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
