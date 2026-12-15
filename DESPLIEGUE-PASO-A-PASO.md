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
| Analítica | Umami 3.5 en Docker (`pymekit_umami`) + base `umami` en Postgres |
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

## 4. Despliegue automático (GitHub Actions + pull del VPS)

Pipeline completo:

```
n8n (5 corridas: 09, 11, 13, 15 y 17 h) → commit a main → GitHub Actions → rama deploy-dist
        → pymekit-pull.timer (cada minuto, por HTTPS) → /var/www/pymekit → nginx
```

- Workflow: `.github/workflows/deploy.yml` (job **Deploy PymeKit**).
- Se dispara con cualquier push a `main` y también a mano (*Actions → Deploy PymeKit → Run workflow*).
- Compila en un runner de GitHub: el código generado por IA **nunca se ejecuta en el VPS**.
- Publica `dist/` como un commit forzado en la rama **`deploy-dist`** (sólo artefactos
  compilados, sin historial). Esa rama es el canal de entrega.
- **El VPS no recibe conexiones**: `pymekit-pull.timer` consulta cada minuto
  `deploy-dist/version.json` y, si el SHA cambió, baja el tarball por HTTPS, valida que
  existan `index.html` y `ads.txt`, hace `rsync --delete` y recarga nginx.
- El workflow espera hasta 10 minutos a ver su propio SHA en
  `https://pymekit.tech/version.json`; si no aparece, falla (y el vigilante lo reintenta).
- Si el build falla, el sitio en vivo queda intacto.

### Por qué pull y no push

Los deploys por SSH fallaban de forma intermitente: el runner de GitHub no lograba abrir el
puerto 22 del VPS y las conexiones **ni siquiera aparecían** en `journalctl -u ssh` (el
paquete se perdía antes de llegar). Con el VPS trayendo el build, un corte de conexiones
entrantes ya no puede frenar una publicación: alcanza con que el servidor pueda salir a
GitHub por HTTPS.

### Verificar que la fábrica está viva

```bash
# 1. ¿Producción sirve el último commit de main?
curl -s https://pymekit.tech/version.json
git ls-remote https://github.com/ruizcreativeoficial-gif/pymekit.git refs/heads/main

# 2. ¿El pull corrió y qué aplicó?
ssh root@2.25.225.127 "journalctl -u pymekit-pull --no-pager -n 20; cat /var/lib/pymekit/deployed.sha"

# 3. ¿El timer está activo y sobrevive reinicios?
ssh root@2.25.225.127 "systemctl is-enabled pymekit-pull.timer; systemctl list-timers pymekit-pull.timer"

# 4. ¿El workflow de n8n sigue activo?
ssh root@2.25.225.127 "docker exec clinica_postgres psql -U clinica_admin -d n8n_db -tAc \
  \"select active from workflow_entity where id='i1w3i1PyPr5yR0q7'\""
```

- `dist/version.json` lleva el SHA del commit, así se sabe qué versión está en producción.
- `.github/workflows/deploy-watchdog.yml` corre **cada 5 minutos**, compara el SHA de
  `/version.json` con el de `main` y, si quedaron desfasados y el último deploy de ese
  commit ya falló o no existe, relanza `deploy.yml` (no toca nada si hay uno en curso ni
  si el intento tiene menos de 5 minutos).

### Configuración ya aplicada

| Elemento | Dónde |
|---|---|
| Rama `deploy-dist` | se reescribe en cada deploy (no editar a mano) |
| `pymekit-pull.timer` | `/etc/systemd/system/`, instalado con `deploy/vps/setup-pull-deploy.sh` |
| Secreto `VPS_SSH_KEY` | ya no lo usa el CI; queda para el deploy manual de emergencia |
| Variables `PUBLIC_ADSENSE_*` / `PUBLIC_UMAMI_*` | GitHub → Settings → **Variables** → Actions |

Cambiar AdSense no requiere tocar código: edita la variable y relanza el workflow.

### Reinstalar el pull en un VPS nuevo

```bash
scp deploy/vps/pymekit-pull.sh deploy/vps/pymekit-pull.service \
    deploy/vps/pymekit-pull.timer deploy/vps/setup-pull-deploy.sh root@IP:/tmp/pymekit-pull/
ssh root@IP "cd /tmp/pymekit-pull && sed -i 's/\r$//' * && bash setup-pull-deploy.sh"
```

El repositorio es público, así que el pull no necesita tokens ni credenciales.

### Despliegue manual (respaldo)

Sólo para emergencias (por ejemplo, si GitHub Actions no compila). Usa el camino SSH
antiguo; el usuario `deploy` y `/usr/local/bin/pymekit-deploy` siguen instalados en el VPS.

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
UMAMI_API_URL=https://stats.2-25-225-127.sslip.io
UMAMI_WEBSITE_ID=812b413e-5850-4b1c-abe5-fab419ffe7bf
UMAMI_API_TOKEN=umami_...
UMAMI_TIMEZONE=America/Argentina/Buenos_Aires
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

## 5.1 Analítica de visitas (Umami)

Las visitas del panel salen de **Umami 3.5 autoalojado**, no de una bitácora manual.

```
pymekit.tech (script.js) → stats.… → contenedor pymekit_umami → Postgres (base umami)
                                              ↑ API
                                   panel.pymekit.tech
```

| Elemento | Valor |
|---|---|
| URL actual | `https://stats.2-25-225-127.sslip.io` |
| URL prevista | `https://stats.pymekit.tech` (falta el registro DNS) |
| Contenedor | `pymekit_umami` (127.0.0.1:3001 → 3000) |
| Base de datos | `umami` dentro de `clinica_postgres` |
| Config | `/etc/pymekit-umami.env` y `/etc/pymekit-umami-panel.env` (600) |
| nginx | `/etc/nginx/sites-available/pymekit-stats.conf` |
| Admin de Umami | usuario `admin`, contraseña en `/root/.pymekit-umami-admin` |

Variables del sitio (GitHub → Variables):

```env
PUBLIC_UMAMI_SCRIPT_URL=https://stats.2-25-225-127.sslip.io/script.js
PUBLIC_UMAMI_WEBSITE_ID=812b413e-5850-4b1c-abe5-fab419ffe7bf
```

### Verificar

```powershell
$(curl.exe -s -o NUL -w '%{http_code}' https://stats.2-25-225-127.sslip.io/api/heartbeat)  # 200
(Invoke-WebRequest https://pymekit.tech/).Content -match 'data-website-id'
```

El panel debe responder `umamiConnected: true` y mostrar visitas de hoy con el huso
`America/Argentina/Buenos_Aires` (medianoche argentina, no UTC).

### Actualizar Umami

```bash
docker pull ghcr.io/umami-software/umami:postgresql-latest
docker rm -f pymekit_umami
docker run -d --name pymekit_umami --restart unless-stopped \
  --network infra_default --env-file /etc/pymekit-umami.env \
  -p 127.0.0.1:3001:3000 ghcr.io/umami-software/umami:postgresql-latest
```

### Respaldo

```bash
docker exec clinica_postgres pg_dump -U clinica_admin -Fc umami > /root/umami-$(date +%F).dump
```

### Migrar a `stats.pymekit.tech`

1. En Hostinger: `A stats` → `2.25.225.127`.
2. Reemplazar `server_name` en el bloque de nginx y emitir el certificado:
   `certbot certonly --webroot -w /var/www/letsencrypt -d stats.pymekit.tech`.
3. Actualizar `UMAMI_API_URL` en `/etc/pymekit-dashboard.env` y
   `PUBLIC_UMAMI_SCRIPT_URL` en GitHub; redeployar.
4. La base de datos y el `data-website-id` no cambian: el histórico se conserva.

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

### 7.1 Aviso a IndexNow (Bing y Yandex)

Google no tiene API pública de indexación, pero IndexNow sí y Bing la comparte con Yandex.
El deploy avisa solo de las herramientas nuevas o modificadas: el step **Avisar a IndexNow**
compara el commit con su padre (`git diff HEAD^ HEAD -- src/tools`), arma la lista de URLs y
hace un `POST` a `https://api.indexnow.org/indexnow`.

Para que el buscador acepte el aviso, la clave está publicada en
`public/a44746c9466b8e095af962b9d71a898d.txt` (se sirve como
`https://pymekit.tech/a44746c9466b8e095af962b9d71a898d.txt`). Si hay que rotarla:

1. `node -e "console.log(require('crypto').randomBytes(16).toString('hex'))"`.
2. Borra el `.txt` anterior de `public/`, crea el nuevo con la clave adentro (una sola línea).
3. Actualiza `KEY=` en el step del workflow y pushea.

Un ping caído no rompe el deploy: sólo deja un `::warning::` y el sitemap sigue siendo el
camino de descubrimiento. Para probarlo a mano:

```bash
curl -sS -o /dev/null -w "%{http_code}\n" -X POST https://api.indexnow.org/indexnow \
  -H 'Content-Type: application/json; charset=utf-8' \
  -d '{"host":"pymekit.tech","key":"a44746c9466b8e095af962b9d71a898d","keyLocation":"https://pymekit.tech/a44746c9466b8e095af962b9d71a898d.txt","urlList":["https://pymekit.tech/generador-hashtags/"]}'
```

Respuesta esperada: `200` (o `202`, que significa "aceptado, se procesa después").

---

## 8. n8n: workflow real y activación

`automation/n8n-pymekit-factory-workflow.json` es el export real de la instancia
(`i1w3i1PyPr5yR0q7`): 13 nodos, `gemini-4-hydrogen` con respaldo `gemini-3.5-flash-lite`,
validación Zod y commit atómico a `main`. Se re-exportó el 2026-12-15 y **el workflow
quedó activo** con schedule `0 9,11,13,15,17 * * *` (zona `America/Argentina/Buenos_Aires`),
o sea cinco corridas por día.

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

**Tiempos.** El workflow tiene `executionTimeout: 900` (15 min). Una corrida normal tarda
entre 1 y 5 minutos, pero si Gemini se demora se cortaba a los 5 minutos con el commit ya
creado y la ejecución marcada como `canceled`. Si una ejecución queda en `canceled` o
`error`, revisá `main`: puede que la herramienta se haya publicado igual.

**No pushear mientras corre la fábrica.** La fábrica lee el SHA de `main`, crea el commit
por API y hace un `PATCH` del ref (sin `force`). Si entra otro push en el medio, ese
`PATCH` falla y la corrida se pierde: es preferible esperar los 5 minutos que dura.

### 8.1 Cola de herramientas y rotación por categoría

La cola vive en `automation/seed-keywords-b2b.csv` (columnas
`slug,keyword,category,country_focus,cta_preset,priority,status`). El nodo
**Elegir Proxima Keyword y Armar Prompt** la lee desde GitHub y descarta:

- slugs que ya tienen carpeta en `src/tools/`;
- filas con `status = skip`;
- herramientas marcadas como `done` (sólo sirven para contar categorías).

Además de `priority`, la selección es **por categoría**: elige la categoría con menos
herramientas publicadas (WhatsApp, Finanzas, Marketing, E-commerce, Legal) y dentro de
ella toma la de menor `priority`. Así la fábrica intercala rubros en lugar de publicar
seis herramientas de WhatsApp seguidas.

La cola actual sale del catálogo de 50 herramientas
(`automation/catalogo-50-herramientas.md`), sin las seis que ya existían. Para agregar
una herramienta nueva basta con sumar una fila `pending` con un slug en kebab-case y sin
comas en `keyword`.

### 8.2 Actualizar el workflow en el VPS

```bash
scp automation/n8n-pymekit-factory-workflow.json root@2.25.225.127:/tmp/pymekit-wf.json
```

```bash
docker cp /tmp/pymekit-wf.json clinica_n8n:/tmp/pymekit-wf.json
docker exec clinica_n8n n8n import:workflow --input=/tmp/pymekit-wf.json
docker exec clinica_n8n n8n publish:workflow --id=i1w3i1PyPr5yR0q7
docker restart clinica_n8n
```

Comprobar que quedó activo y con el código nuevo:

```bash
docker exec clinica_postgres psql -U clinica_admin -d n8n_db -t -A \
  -c "select id, active, nodes::text like '%rotationCategory%' from workflow_entity where id='i1w3i1PyPr5yR0q7'"
```

### 8.3 Forzar corridas manuales (sin tocar la UI)

`docker exec clinica_n8n n8n execute` **no sirve**: choca con el task broker del proceso que
ya está corriendo (`port 5679 is already in use`). Hay que lanzar un contenedor aparte, con
la misma imagen, el mismo volumen de datos y las variables del contenedor real:

```bash
IMG=$(docker inspect clinica_n8n --format '{{.Image}}')
docker inspect clinica_n8n --format '{{json .Config.Env}}' \
  | tr ',' '\n' | sed 's/^\[//; s/\]$//; s/^"//; s/"$//' \
  | grep -v -E '^(PATH|SHELL|NODE_VERSION|NPM_CONFIG_UPDATE_NOTIFIER|HOSTNAME)=' \
  > /root/n8n-exec.env
chmod 600 /root/n8n-exec.env
```

Y para cada corrida:

```bash
docker run --rm --network infra_default --env-file /root/n8n-exec.env \
  -v infra_n8n_data:/home/node/.n8n "$IMG" execute --id=i1w3i1PyPr5yR0q7
```

Correr siempre **en serie**: cada corrida lee el estado de `main` y crea su propio commit,
así que dos en paralelo chocan. Un `for i in 1 2 3 4 5; do ...; done` con `sleep 3` entre
medio alcanza.

> El archivo `/root/n8n-exec.env` tiene credenciales: no se versiona.

---

## 9. Pendientes

- [ ] Cambiar la contraseña inicial del panel (`/etc/pymekit-dashboard.env`).
- [ ] Agregar el registro DNS `stats` para pasar Umami a `stats.pymekit.tech`.
- [ ] Programar un respaldo periódico de la base `umami`.
- [ ] Sumar herramientas antes de pedir AdSense.
- [ ] Revisar la primera ejecución programada de la fábrica (09:00 ART) y que el deploy
      automático cierre el circuito.
- [ ] Revisar el ritmo de 5 corridas diarias (09, 11, 13, 15 y 17 h ART) y ajustarlo si
      Gemini empieza a devolver errores de cuota.
- [ ] Ver en Bing Webmaster Tools (alta gratis, usa la misma clave de IndexNow) si las
      URLs nuevas se indexan más rápido que por sitemap.
