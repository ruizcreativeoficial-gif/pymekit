# Guía de Despliegue en VPS (Coolify / Dokploy + Dominio `pymekit.tech`)

> **Documento alternativo.** El VPS actual ya sirve otros sitios con nginx, así que PymeKit
> se desplegó sin Coolify. La guía vigente es
> **[`DESPLIEGUE-PASO-A-PASO.md`](../DESPLIEGUE-PASO-A-PASO.md)**. Usa esta página sólo si
> montas un VPS nuevo y dedicado.

Esta guía cubre la puesta en producción tanto de la **web pública (`pymekit.tech`)** como del **Dashboard Externo privado (`panel.pymekit.tech`)**, aislados en dos servicios independientes dentro de tu VPS.

---

## 1. Reclamar y apuntar el dominio `pymekit.tech` en Hostinger
En la zona DNS de `pymekit.tech` en Hostinger, crea estos 3 registros apuntando a la IP pública de tu VPS:

| Tipo | Nombre | Destino / Valor | TTL | Uso |
|---|---|---|---|---|
| `A` | `@` | `IP_DE_TU_VPS` | `3600` | Web pública `https://pymekit.tech` |
| `CNAME` | `www` | `pymekit.tech` | `3600` | Redirección `www` → `pymekit.tech` |
| `A` | `panel` | `IP_DE_TU_VPS` | `3600` | Dashboard externo privado `https://panel.pymekit.tech` |

---

## 2. Servicio 1 en Coolify / Dokploy — Web Pública (`pymekit.tech`)
1. Crea una nueva aplicación conectada a tu repositorio de GitHub (`main`).
2. **Build Pack:** `Dockerfile`
3. **Base Directory:** `/` (raíz del repositorio; `.dockerignore` excluye automáticamente `/dashboard` y `/automation` para que no formen parte de la web pública).
4. **Port:** `80`
5. **Domain:** `https://pymekit.tech` (activa SSL Let's Encrypt automático y redirección `www` → non-www).
6. **Auto-Deploy:** Activa el webhook de GitHub. Cada vez que **n8n** haga un commit con una nueva herramienta en `/src/tools/[slug]/`, Coolify/Dokploy compilará la nueva imagen validando el esquema Zod. Si el LLM cometió algún error, el build fallará y **tu versión anterior en vivo no se caerá**.
7. **Environment Variables (opcionales, marcar como *Available at Buildtime*):**
   - `PUBLIC_ADSENSE_CLIENT=ca-pub-XXXXXXXXXXXXXXXX` (cuando AdSense apruebe el dominio)
   - `PUBLIC_UMAMI_SCRIPT_URL=https://umami.tudominio.com/script.js`
   - `PUBLIC_UMAMI_WEBSITE_ID=xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`

---

## 3. Servicio 2 en Coolify / Dokploy — Dashboard Externo (`panel.pymekit.tech`)
El dashboard vive en `/dashboard` pero corre como un contenedor y aplicación 100% independiente:

1. Crea una **segunda aplicación** apuntando al mismo repositorio de GitHub (o muévela a su propio repo si lo prefieres).
2. **Build Pack:** `Dockerfile`
3. **Base Directory:** `/dashboard`
4. **Port:** `3050`
5. **Domain:** `https://panel.pymekit.tech`
6. **Persistent Volume (Importante para conservar tus registros de ingresos):**
   - Monta un volumen persistente apuntando a `/app/data` dentro del contenedor.
7. **Environment Variables del Dashboard:**
   - `DASHBOARD_PASSWORD=UnaClaveSeguraParaTuPanel` *(Activa el login privado con cookie firmada HttpOnly)*
   - `PYMEKIT_MANIFEST_URL=https://pymekit.tech/api/tools-manifest.json`
   - *(Opcionales para traer visitas reales automáticamente desde Umami en tu VPS)*:
     - `UMAMI_API_URL=https://umami.tudominio.com`
     - `UMAMI_API_TOKEN=tu_token_o_api_key` *(o `UMAMI_USERNAME` y `UMAMI_PASSWORD`)*
     - `UMAMI_WEBSITE_ID=xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`
