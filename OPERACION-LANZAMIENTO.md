# Guía de Puesta en Marcha — PymeKit (`pymekit.tech`)

> **Nota:** este documento describe el plan original con Coolify. El sitio **ya está en
> producción** sobre nginx + certbot (el VPS tenía otros sitios que Coolify habría
> desmontado). Para operar y redesplegar usa **[`DESPLIEGUE-PASO-A-PASO.md`](DESPLIEGUE-PASO-A-PASO.md)**.

El repositorio local ya está inicializado con **Git** en la rama `main` con su primer commit limpio (incluyendo las 5 herramientas iniciales, la configuración Docker para Coolify/Dokploy, el Dashboard Externo y el flujo de n8n con **Gemini 4 Carbon**).

Sigue estos **5 pasos exactos** en orden para dejar toda la fábrica operando en automático.

---

## Paso 1 — Subir el repositorio a tu GitHub (2 minutos)
1. Crea un repositorio nuevo y vacío en GitHub llamado **`pymekit`** (sin README ni `.gitignore`).
2. Abre una terminal en esta carpeta (`c:\Users\Lucio\Documents\D.W\Herramientas Emprendedor`) y ejecuta:

```powershell
git remote add origin https://github.com/ruizcreativeoficial-gif/pymekit.git
git push -u origin main
```

---

## Paso 2 — Apuntar el dominio `pymekit.tech` en Hostinger (3 minutos)
En el panel DNS de `pymekit.tech` en Hostinger, agrega estos 3 registros apuntando a la IP pública de tu VPS:

| Tipo | Nombre / Host | Apunta a / Valor | Uso |
|---|---|---|---|
| `A` | `@` | `2.25.225.127` | Web pública `https://pymekit.tech` |
| `CNAME` | `www` | `pymekit.tech` | Redirección `www` → `pymekit.tech` |
| `A` | `panel` | `2.25.225.127` | Dashboard externo privado `https://panel.pymekit.tech` |

---

## Paso 3 — Desplegar Web + Dashboard en Coolify o Dokploy (5 minutos)

### A) Servicio 1: Web Pública (`https://pymekit.tech`)
- **Source:** Tu repositorio GitHub `pymekit` (rama `main`, **Auto-Deploy activado**).
- **Build Pack:** `Dockerfile`
- **Base Directory:** `/`
- **Port:** `80`
- **Domain:** `https://pymekit.tech` (activar SSL Let's Encrypt)
- **Variables de entorno opcionales (Buildtime):**
  - `PUBLIC_ADSENSE_CLIENT=ca-pub-XXXXXXXXXXXXXXXX` *(cuando AdSense apruebe el sitio)*
  - `PUBLIC_UMAMI_SCRIPT_URL=https://umami.tudominio.com/script.js`
  - `PUBLIC_UMAMI_WEBSITE_ID=...`

### B) Servicio 2: Dashboard Externo (`https://panel.pymekit.tech`)
- **Source:** El mismo repositorio GitHub `pymekit` (rama `main`).
- **Build Pack:** `Dockerfile`
- **Base Directory:** `/dashboard`
- **Port:** `3050`
- **Domain:** `https://panel.pymekit.tech` (activar SSL Let's Encrypt)
- **Volumen Persistente:** Montar volumen hacia `/app/data` (conserva tus registros de ingresos entre reinicios).
- **Variables de entorno:**
  - `DASHBOARD_PASSWORD=TuContraseñaSeguraAqui`
  - `PYMEKIT_MANIFEST_URL=https://pymekit.tech/api/tools-manifest.json`

---

## Paso 4 — Activar la Fábrica en n8n (5 minutos)
1. En tu instancia de **n8n**, ve a **Workflows → Import from File** y selecciona:
   `automation/n8n-pymekit-factory-workflow.json`
2. Crea **2 credenciales simples de tipo `Header Auth`** en n8n:
   - **Credencial 1 — GitHub Token** (asígnala a los 6 nodos HTTP de GitHub):
     - *Name:* `Authorization`
     - *Value:* `Bearer ghp_TU_PERSONAL_ACCESS_TOKEN` *(Token de GitHub con permiso `Contents: Read and write` sobre el repo `pymekit`)*.
   - **Credencial 2 — Gemini API Key** (asígnala al nodo `Gemini 4 Carbon — Interactions API v1`):
     - *Name:* `x-goog-api-key`
     - *Value:* `AIzaSy...TU_CLAVE_DE_GOOGLE_AI_STUDIO`
3. Abre el nodo **`Configuración del Repositorio`** y reemplaza `REEMPLAZAR_TU_USUARIO_GITHUB` por tu usuario real de GitHub (ej. `lucioruiz`). El modelo ya viene configurado en **`gemini-4-carbon`** con pensamiento medio y esquema JSON estricto.
4. Haz clic en **`Test Workflow`** (conectado al nodo *Prueba Manual*):
   - Verás cómo n8n lee `seed-keywords-b2b.csv`, detecta que la primera pendiente es `generador-link-whatsapp-inmobiliarias`, la fabrica con **Gemini 4 Carbon**, valida su código y hace **1 solo commit atómico** en GitHub con `config.ts` y `Tool.astro`.
   - Automáticamente Coolify/Dokploy compilará la nueva versión en ~15 segundos y tu Dashboard en `panel.pymekit.tech` marcará `+1` herramienta fabricada.
5. Activa el interruptor **Active** arriba a la derecha en n8n: fabricará **2 herramientas nuevas cada día (09:00 y 17:00)** sin que toques nada. Cuando quieras sumar 50 o 100 herramientas más, simplemente agrega filas a `automation/seed-keywords-b2b.csv`.

---

## Paso 5 — Conectar Google Search Console (2 minutos)
1. Entra a [Google Search Console](https://search.google.com/search-console) y agrega la propiedad de dominio `pymekit.tech` (verificación rápida por registro TXT en el DNS de Hostinger).
2. En el menú **Sitemaps**, envía:
   `https://pymekit.tech/sitemap-index.xml`
   *(A medida que n8n publique 2 herramientas diarias, el sitemap se actualiza solo en cada build y Google irá indexando las nuevas URLs automáticamente).*
