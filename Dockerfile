# ============================================================================
# PymeKit (pymekit.tech) — Multi-stage Dockerfile para Coolify / Dokploy
# Compila Astro SSG (validando cada herramienta con Zod) y sirve con Nginx
# ============================================================================

FROM node:22-alpine AS builder
WORKDIR /app

# Variables públicas opcionales inyectables desde Coolify / Dokploy (Build Variables)
ARG PUBLIC_ADSENSE_CLIENT=""
ARG PUBLIC_ADSENSE_SLOT_HOME_BOTTOM=""
ARG PUBLIC_ADSENSE_SLOT_TOOL_TOP=""
ARG PUBLIC_ADSENSE_SLOT_TOOL_BOTTOM=""
ARG PUBLIC_ADSENSE_SLOT_CATEGORY=""
ARG PUBLIC_UMAMI_SCRIPT_URL=""
ARG PUBLIC_UMAMI_WEBSITE_ID=""

ENV PUBLIC_ADSENSE_CLIENT=$PUBLIC_ADSENSE_CLIENT
ENV PUBLIC_ADSENSE_SLOT_HOME_BOTTOM=$PUBLIC_ADSENSE_SLOT_HOME_BOTTOM
ENV PUBLIC_ADSENSE_SLOT_TOOL_TOP=$PUBLIC_ADSENSE_SLOT_TOOL_TOP
ENV PUBLIC_ADSENSE_SLOT_TOOL_BOTTOM=$PUBLIC_ADSENSE_SLOT_TOOL_BOTTOM
ENV PUBLIC_ADSENSE_SLOT_CATEGORY=$PUBLIC_ADSENSE_SLOT_CATEGORY
ENV PUBLIC_UMAMI_SCRIPT_URL=$PUBLIC_UMAMI_SCRIPT_URL
ENV PUBLIC_UMAMI_WEBSITE_ID=$PUBLIC_UMAMI_WEBSITE_ID

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build

# Stage 2: Servidor estático ultrarrápido
FROM nginx:1.27-alpine AS runner

COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1/healthz || exit 1

CMD ["nginx", "-g", "daemon off;"]
