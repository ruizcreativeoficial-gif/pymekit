FROM node:22-alpine
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3050

COPY package.json ./
COPY server.mjs ./
COPY public ./public

RUN mkdir -p /app/data

EXPOSE 3050

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1:3050/healthz || exit 1

CMD ["node", "server.mjs"]
