FROM node:24-bookworm-slim AS build
WORKDIR /app
COPY frontend/package*.json frontend/
RUN npm ci --prefix frontend
COPY frontend/ frontend/
COPY scripts/check-assets.mjs scripts/check-assets.mjs
RUN npm run build --prefix frontend
FROM node:24-bookworm-slim
WORKDIR /app
COPY backend/package*.json backend/
RUN npm ci --prefix backend --omit=dev
COPY backend/ backend/
COPY --from=build /app/frontend/dist frontend/dist
ENV NODE_ENV=production SERVE_STATIC=true AUTO_MIGRATE=true AUTO_SEED=true PAYMENT_PROVIDER=demo PORT=3001 DB_PATH=/data/fashionhub.db UPLOAD_DIR=/data/uploads
EXPOSE 3001
WORKDIR /app/backend
CMD ["node", "server.js"]
