FROM node:22-bookworm-slim AS base
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1

FROM base AS deps
COPY package.json package-lock.json ./
RUN npm ci

FROM base AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NODE_ENV=production
# Build-only values. Runtime secrets are supplied by the deployment environment.
ENV BETTER_AUTH_SECRET=fanova-build-only-secret-never-use-at-runtime-000000000000
ENV BETTER_AUTH_URL=https://fanova-build.invalid
ENV DATABASE_URL=postgres://fanova:build-only@127.0.0.1:5432/fanova
ENV FANOVA_PROVENANCE_CONTRACT=0x3A302Cbb8570a76E8e7E1Dc15A763552A3c40880
RUN npm run build

# A separate target runs Drizzle migrations with the CLI installed. It is not
# included in the smaller application runtime image.
FROM deps AS migrate
COPY --chown=node:node . .
ENV NODE_ENV=production
USER node
CMD ["npm", "run", "db:migrate"]

FROM base AS runner
ENV NODE_ENV=production
ENV HOSTNAME=0.0.0.0
ENV PORT=3000
RUN groupadd --system --gid 1001 nodejs && useradd --system --uid 1001 --gid nodejs nextjs
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=builder --chown=nextjs:nodejs /app/scripts/production-config.mjs ./scripts/production-config.mjs
COPY --from=builder --chown=nextjs:nodejs /app/scripts/production-preflight.mjs ./scripts/production-preflight.mjs
RUN mkdir -p .next/cache && chown -R nextjs:nodejs .next
USER nextjs
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 CMD node -e "fetch('http://127.0.0.1:3000/api/health').then((r) => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"
CMD ["sh", "-c", "node scripts/production-preflight.mjs && exec node server.js"]
