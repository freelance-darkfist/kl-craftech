# syntax=docker/dockerfile:1
#
# Production image for KL Craftech — used by Coolify (dev/staging environment).
# The production site is deployed to Vercel from the same codebase, so the build
# stays platform-neutral: Nitro emits `.output/` (node-server preset) here, and
# `.vercel/output` when Vercel runs the build.
#
#   docker build -t kl-craftech .
#   docker run -p 3000:3000 kl-craftech

# --- Build -------------------------------------------------------------------
FROM node:22-alpine AS build
WORKDIR /app

ENV PNPM_HOME=/pnpm
ENV PATH=$PNPM_HOME:$PATH
RUN npm install --global pnpm@11.5.0

# Install dependencies first so this layer is cached until the lockfile changes.
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN --mount=type=cache,id=pnpm-store,target=/pnpm/store \
    pnpm install --frozen-lockfile

COPY . .
RUN pnpm build

# --- Runtime -----------------------------------------------------------------
# Nitro bundles the server and its dependencies, so the runtime image only needs
# Node plus the `.output` folder — no node_modules, no pnpm.
FROM node:22-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production \
    PORT=3000 \
    HOST=0.0.0.0

COPY --from=build --chown=node:node /app/.output ./.output

USER node
EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:' + (process.env.PORT || 3000) + '/').then((r) => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"

CMD ["node", ".output/server/index.mjs"]