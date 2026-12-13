# Build: Vite static app
FROM node:24-alpine AS builder
WORKDIR /app
COPY package*.json turbo.json ./
COPY apps/dashboard/package.json ./apps/dashboard/
COPY packages/shared/package.json ./packages/shared/
COPY packages/config/package.json ./packages/config/
RUN npm ci
COPY apps/dashboard ./apps/dashboard
COPY packages/shared ./packages/shared
COPY packages/config ./packages/config
RUN npm run build:dashboard

# Runtime: Caddy serves the static files (no Node.js, no npm)
FROM caddy:2-alpine
# Security fixes published since the base image was built
RUN apk upgrade --no-cache
COPY apps/dashboard/Caddyfile /etc/caddy/Caddyfile
COPY --from=builder /app/apps/dashboard/dist /srv
EXPOSE 3000
