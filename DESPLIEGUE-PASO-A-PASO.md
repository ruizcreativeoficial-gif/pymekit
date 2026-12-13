# Despliegue de PymeKit (estado real del VPS)

> **Sitio en producción:** <https://pymekit.tech> — panel privado en <https://panel.pymekit.tech>.
>
> Esta guía describe cómo está montado **hoy** y cómo volver a desplegar. No usa Coolify:
> el VPS ya tenía nginx + certbot sirviendo otros sitios y montar Coolify habría exigido
> desmontarlos.

---

## 1. Infraestructura

| Elemento | Valor |
|---|---|
| VPS | `2.25.225.127` (`srv2183646`), Ubuntu 26.04 LTS |
| Web | nginx 1.28.3, sitio estático en `/var/www/pymekit` |
| SSL | Let's Encrypt vía certbot 4.0 (`certbot.timer` activo) |
| Runtime del panel | Node.js 22 + systemd (`pymekit-dashboard.service`) |
| Docker | n8n (`clinica_n8n`), Postgres (`clinica_postgres`), Redis (`clinica_redis`) |
| Otros sitios que **no se deben tocar** | `clinica.2-25-225-127.sslip.io`, `jason.ruizcreative.com.ar`, `geysselberg.com` |

### Por qué no Coolify

Coolify instala Traefik y se apropia de los puertos 80/443. En este servidor eso
rompería los tres sitios existentes. La web de PymeKit es 100 % estática, así que
nginx la sirve directamente sin capa extra.

---

## 2. DNS (ya configurado en Hostinger)

| Tipo | Nombre | Valor |
|---|---|---|
| `A` | `@` | `2.25.225.127` |
| `CNAME` | `www` | `pymekit.tech` |
| `A` | `panel` | `2.25.225.127` |

Verificación:

```powershell
Resolve-DnsName pymekit.tech -Type A
Resolve-DnsName panel.pymekit.tech -Type A
```

El certificado cubre los tres nombres (`pymekit.tech`, `www`, `panel`) y se renueva
solo. Para forzar una renovación manual:

```bash
certbot renew --dry-run   # prueba
certbot renew             # real
```

---

## 3. Qué hay en el servidor

| Ruta | Contenido |
|---|---|
| `/var/www/pymekit` | salida de `npm run build` (`dist/`) |
| `/etc/nginx/sites-available/pymekit.conf` | sitios HTTP/HTTPS (copia en `deploy/vps/`) |
| `/etc/nginx/snippets/pymekit-security.conf` | headers de seguridad reutilizables |
| `/etc/letsencrypt/live/pymekit.tech/` | certificado y clave |
| `/opt/pymekit-dashboard` | `server.mjs` + `public/` |
| `/etc/pymekit-dashboard.env` | variables del panel (modo 600) |
| `/var/lib/pymekit-dashboard` | datos persistentes (enlazado como `/opt/pymekit-dashboard/data`) |

---

## 4. Volver a desplegar la web

Desde la raíz del repo (Windows con `npm`, `tar`, `scp` y `ssh`):

```powershell
pwsh -File deploy/vps/deploy.ps1
```

El script compila, empaqueta `dist/`, lo sube, **aplica `chmod -R a+rX`** y recarga nginx.

> El `chmod` no es opcional: `scp` crea las carpetas con permisos `700` y nginx
> (`www-data`) devuelve 404 en todo lo que esté dentro de ellas.

Despliegue manual equivalente:

```powershell
npm run build
tar -czf "$env:TEMP\pymekit.tar.gz" -C dist .
scp "$env:TEMP\pymekit.tar.gz" root@2.25.225.127:/tmp/
ssh root@2.25.225.127 "rm -rf /var/www/pymekit/* && tar -xzf /tmp/pymekit.tar.gz -C /var/www/pymekit && chmod -R a+rX /var/www/pymekit && nginx -t && systemctl reload nginx"
```

### Verificación posterior

```powershell
foreach ($u in @(
  "https://pymekit.tech/",
  "https://pymekit.tech/healthz",
  "https://pymekit.tech/privacidad/",
  "https://pymekit.tech/contacto/",
  "https://pymekit.tech/acerca-de/",
  "https://pymekit.tech/ads.txt",
  "https://pymekit.tech/api/tools-manifest.json",
  "https://pymekit.tech/sitemap-index.xml",
  "https://panel.pymekit.tech/"
)) { "$(curl.exe -s -o NUL -w '%{http_code}' $u)  $u" }
```

Todos deben responder `200`.

---

## 5. Panel privado

Variables en `/etc/pymekit-dashboard.env`:

```env
DASHBOARD_PASSWORD=...                  # obligatoria
PYMEKIT_MANIFEST_URL=https://pymekit.tech/api/tools-manifest.json
PORT=3050
NODE_ENV=production
```

- Si `DASHBOARD_PASSWORD` queda vacía, el panel se abre sin login.
- Los endpoints `/api/*` responden `401` sin sesión (verificado).
- Activar Umami es opcional: agrega `UMAMI_API_URL`, `UMAMI_API_TOKEN`, `UMAMI_WEBSITE_ID`.

Actualizar el panel tras cambiar `dashboard/`:

```powershell
scp dashboard/server.mjs root@2.25.225.127:/opt/pymekit-dashboard/
scp -r dashboard/public root@2.25.225.127:/opt/pymekit-dashboard/
scp deploy/vps/pymekit-dashboard.service root@2.25.225.127:/etc/systemd/system/
ssh root@2.25.225.127 "systemctl daemon-reload && systemctl restart pymekit-dashboard && systemctl is-active pymekit-dashboard"
```

Cambiar la contraseña:

```bash
nano /etc/pymekit-dashboard.env
systemctl restart pymekit-dashboard
```

---

## 6. Google AdSense

### 6.1 Antes de solicitar revisión

- [ ] Al menos 10–15 herramientas publicadas (con 6 el riesgo de rechazo por contenido escaso es alto).
- [ ] `contacto@pymekit.tech` operativo (crear el buzón/reenvío en Hostinger).
- [ ] Dominio con HTTPS, sin errores de consola ni enlaces rotos.
- [ ] Privacidad, contacto y acerca de accesibles desde el footer.

### 6.2 Verificar la propiedad

1. En <https://adsense.google.com> añade el sitio `pymekit.tech`.
2. Copia el ID `ca-pub-...`.
3. Edita `.env` local o las variables del build y **recompila** (Astro incrusta las
   `PUBLIC_*` en el HTML):

```env
PUBLIC_ADSENSE_CLIENT=ca-pub-XXXXXXXXXXXXXXXX
```

4. `pwsh -File deploy/vps/deploy.ps1`

Eso inserta el script en el `<head>` de todas las páginas y publica
`https://pymekit.tech/ads.txt` con `google.com, pub-..., DIRECT, f08c47fec0942fa0`.

Comprobación:

```powershell
Invoke-WebRequest https://pymekit.tech/ads.txt | Select-Object -ExpandProperty Content
```

### 6.3 Bloques de anuncio (sólo tras la aprobación)

Crea cuatro unidades *Display responsive* y pega el ID numérico de cada una:

| Nombre en AdSense | Variable |
|---|---|
| Herramientas — superior | `PUBLIC_ADSENSE_SLOT_TOOL_TOP` |
| Herramientas — inferior | `PUBLIC_ADSENSE_SLOT_TOOL_BOTTOM` |
| Inicio — inferior | `PUBLIC_ADSENSE_SLOT_HOME_BOTTOM` |
| Categoría — inferior | `PUBLIC_ADSENSE_SLOT_CATEGORY` |

Sin ID configurado, esa posición muestra un marcador neutro (sin errores en consola).

### 6.4 Consentimiento UE/Reino Unido/Suiza

AdSense → *Privacidad y mensajes* → *GDPR* → configurar y publicar la CMP gratuita
de Google. No requiere código en el sitio.

> No hagas clics en tus propios anuncios ni pidas a conocidos que los hagan.

---

## 7. Google Search Console

1. <https://search.google.com/search-console> → propiedad de **dominio**.
2. Verifica con el registro `TXT` que indique Google (Hostinger → DNS).
3. *Sitemaps* → envía `https://pymekit.tech/sitemap-index.xml`.

---

## 8. n8n: versionar el workflow real

El archivo `automation/n8n-pymekit-factory-workflow.json` del repo todavía apunta al
endpoint antiguo (`/v1/interactions`, `gemini-4-carbon`), pero la instancia ya publicó
`generador-link-whatsapp-inmobiliarias`.

Para no perder la configuración si se cae el contenedor:

1. n8n → *Workflow* → `⋯` → *Download*.
2. Reemplaza el JSON del repo por ese archivo.
3. Commit y push.

---

## 9. Pendientes

- [ ] Cambiar la contraseña inicial del panel (`/etc/pymekit-dashboard.env`).
- [ ] Exportar y commitear el workflow real de n8n.
- [ ] Decidir auto-deploy: hoy publicar requiere ejecutar `deploy.ps1`. Alternativas:
      un GitHub Action que haga build y suba por SSH, o un `git pull` + build con
      systemd timer en el VPS.
- [ ] Sumar herramientas antes de pedir AdSense.
