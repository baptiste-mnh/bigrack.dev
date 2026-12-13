FROM node:24-alpine AS base
# Security fixes published since the base image was built
RUN apk upgrade --no-cache
ENV NEXT_TELEMETRY_DISABLED=1

FROM base AS builder
WORKDIR /app
COPY package*.json turbo.json ./
COPY apps/website/package.json ./apps/website/
COPY packages/shared/package.json ./packages/shared/
COPY packages/config/package.json ./packages/config/
RUN npm ci
COPY apps/website ./apps/website
COPY packages/shared ./packages/shared
COPY packages/config ./packages/config
RUN NEXT_STANDALONE=1 npm run build:website

# Runtime: Next.js standalone server, no npm (its bundled packages carry CVEs)
FROM base
RUN rm -rf /usr/local/lib/node_modules/npm /usr/local/lib/node_modules/corepack \
           /usr/local/bin/npm /usr/local/bin/npx /usr/local/bin/corepack
WORKDIR /app
ENV NODE_ENV=production PORT=3001 HOSTNAME=0.0.0.0
COPY --from=builder --chown=node:node /app/apps/website/.next/standalone ./
COPY --from=builder --chown=node:node /app/apps/website/.next/static ./apps/website/.next/static
COPY --from=builder --chown=node:node /app/apps/website/public ./apps/website/public
USER node
EXPOSE 3001
CMD ["node", "apps/website/server.js"]
