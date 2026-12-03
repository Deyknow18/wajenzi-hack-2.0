# Smart Crypto: one container serves the page and the API.
# Build from this folder:  docker build -t smart-crypto teams/smart-crypto
# Set CELINA_API_KEY and ANTHROPIC_API_KEY as environment variables on
# PrimeCloud, never in this image.

FROM node:22-alpine

ENV NODE_ENV=production
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force

COPY src ./src
COPY public ./public
COPY fixtures ./fixtures

# PrimeCloud injects PORT (default 8000) and gives the container 512 MiB on the trial tier.
ENV PORT=8000 \
    NODE_OPTIONS=--max-old-space-size=384
EXPOSE 8000

USER node

HEALTHCHECK --interval=10s --timeout=5s --retries=3 \
  CMD wget -qO- "http://127.0.0.1:${PORT}/healthz" >/dev/null || exit 1

CMD ["node", "src/server.js"]
