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
| CI/CD | GitHub Actions (`.github/workflows/deploy.yml`) + usuario SSH `deploy` |
| Docker | n8n (`clinica_n8n`, workflow activo), Postgres (`clinica_postgres`), Redis (`clinica_redis`) |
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
| `/usr/local/bin/pymekit-deploy` | script de publicación (único comando con sudo para `deploy`) |
| `deploy@2.25.225.127` | usuario SSH restringido usado por GitHub Actions |

---

## 4. Despliegue automático (GitHub Actions)

Pipeline completo:

```
n8n (09:00 / 17:00)  →  commit a main  →  GitHub Actions  →  dist/  →  deploy@VPS  →  nginx
```

- Workflow: `.github/workflows/deploy.yml` (job **Deploy PymeKit**).
- Se dispara con cualquier push a `main` y también a mano (*Actions → Deploy PymeKit → Run workflow*).
- Compila en un runner de GitHub: el código generado por IA **nunca se ejecuta en el VPS**.
- Sube el artefacto y ejecuta `sudo /usr/local/bin/pymekit-deploy`, que valida que existan
  `index.html` y `ads.txt`, sincroniza con `rsync --delete` y recarga nginx.
- Si el build falla, el sitio en vivo queda intacto.

### Configuración ya aplicada

| Elemento | Dónde |
|---|---|
| Secreto `VPS_SSH_KEY` | GitHub → Settings → Secrets and variables → Actions |
| Variables `PUBLIC_ADSENSE_*` / `PUBLIC_UMAMI_*` | GitHub → Settings → **Variables** → Actions |

Cambiar AdSense no requiere tocar código: edita la variable y relanza el workflow.

### Despliegue manual (respaldo)

```powershell
pwsh -File deploy/vps/deploy.ps1
```

Compila, empaqueta `dist/`, lo sube y **aplica `chmod -R a+rX`** antes de recargar nginx.

> El `chmod` no es opcional: `scp` crea las carpetas con permisos `700` y nginx
> (`www-data`) devuelve 404 en todo lo que esté dentro de ellas.

Si alguna vez hay que recrear el usuario de deploy en un VPS nuevo:

```bash
scp deploy/vps/pymekit-deploy.sh deploy/vps/setup-deploy-user.sh root@IP:/tmp/
ssh root@IP "sed -i 's/\r$//' /tmp/*.sh && bash /tmp/setup-deploy-user.sh"
# luego pegar la clave pública de GitHub Actions en /home/deploy/.ssh/authorized_keys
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
3. En GitHub → *Settings → Secrets and variables → Actions → Variables*, crea:

```env
PUBLIC_ADSENSE_CLIENT=ca-pub-XXXXXXXXXXXXXXXX
```

4. Relanza el workflow (*Actions → Deploy PymeKit → Run workflow*). Astro incrusta las
   `PUBLIC_*` en el HTML, así que un simple reinicio no basta: hace falta rebuild.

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

## 8. n8n: workflow real y activación

`automation/n8n-pymekit-factory-workflow.json` es el export real de la instancia
(`i1w3i1PyPr5yR0q7`): 13 nodos, `gemini-4-hydrogen` con respaldo `gemini-3.5-flash-lite`,
validación Zod y commit atómico a `main`. Se re-exportó el 2026-12-13 y **el workflow
quedó activo** con schedule `0 9,17 * * *` (zona `America/Argentina/Buenos_Aires`).

Para respaldarlo de nuevo tras editarlo en la UI:

```bash
docker exec clinica_n8n n8n export:workflow --id=i1w3i1PyPr5yR0q7 --output=/tmp/wf.json
docker cp clinica_n8n:/tmp/wf.json /root/wf.json
```

Y reemplaza el JSON del repo (la exportación envuelve el workflow en un array: guarda
el primer elemento).

Verificar estado:

```bash
docker exec clinica_postgres psql -U clinica_admin -d n8n_db -t -A \
  -c "select id, active, name from workflow_entity"
```

> El workflow sólo crea el commit. La publicación en el sitio la hace GitHub Actions
> (ver §4); no hace falta ningún nodo extra en n8n.

---

## 9. Pendientes

- [ ] Cambiar la contraseña inicial del panel (`/etc/pymekit-dashboard.env`).
- [ ] Cargar `PUBLIC_ADSENSE_CLIENT` como **Variable** de GitHub cuando la cuenta esté aprobada.
- [ ] Sumar herramientas antes de pedir AdSense.
- [ ] Revisar la primera ejecución programada de la fábrica (09:00 ART) y que el deploy
      automático cierre el circuito.
