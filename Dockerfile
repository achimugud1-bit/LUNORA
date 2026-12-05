FROM node:24-bookworm-slim AS build
WORKDIR /app
COPY frontend/package*.json frontend/
RUN npm ci --prefix frontend --no-audit --no-fund
COPY frontend/ frontend/
COPY scripts/check-assets.mjs scripts/check-assets.mjs
RUN npm run build --prefix frontend
FROM node:24-bookworm-slim AS backend-deps
RUN apt-get update \
    && apt-get install -y --no-install-recommends python3 make g++ \
    && rm -rf /var/lib/apt/lists/*
WORKDIR /app/backend
COPY backend/package*.json ./
RUN npm ci --omit=dev --no-audit --no-fund
# Verify the native addon loads before producing the runtime image.
RUN node -e "const Database = require('better-sqlite3'); const db = new Database(':memory:'); db.prepare('SELECT 1').get(); db.close();"

FROM node:24-bookworm-slim
WORKDIR /app
COPY backend/ backend/
COPY --from=backend-deps /app/backend/node_modules backend/node_modules
COPY --from=build /app/frontend/dist frontend/dist
ENV NODE_ENV=production SERVE_STATIC=true AUTO_MIGRATE=true AUTO_SEED=true PAYMENT_PROVIDER=demo PORT=3001 DB_PATH=/data/fashionhub.db UPLOAD_DIR=/data/uploads
EXPOSE 3001
WORKDIR /app/backend
CMD ["node", "server.js"]
