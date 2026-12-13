# Despliegue de PymeKit + Google AdSense (paso a paso)

Guía operativa con el orden correcto: **DNS → web → dashboard → AdSense**.

> Estado del repo: `main` ya incluye las páginas legales, el `ads.txt` automático, las fuentes
> auto-hospedadas y el componente de anuncios con IDs numéricos por variable de entorno.

---

## 0. Lo que necesitas a mano

- IP pública del VPS.
- Acceso al panel DNS de `pymekit.tech` en Hostinger.
- Coolify instalado en el VPS (si no lo está, ver §1).
- Cuenta de GitHub con acceso a `ruizcreativeoficial-gif/pymekit`.
- Buzón real para `contacto@pymekit.tech` (crea el reenvío en Hostinger antes de enviar tráfico).

---

## 1. Coolify (solo si todavía no está instalado)

En el VPS (Ubuntu 22.04/24.04, como root):

```bash
curl -fsSL https://cdn.coollabs.io/coolify/install.sh | bash
```

Abre `http://IP_DEL_VPS:8000`, crea el usuario administrador y conecta tu GitHub
(*Settings → Sources → GitHub App*).

> No ejecutes el comando si Coolify ya está instalado: sobrescribe configuración.

---

## 2. DNS en Hostinger (hacerlo primero)

| Tipo | Nombre | Valor | TTL |
|---|---|---|---|
| `A` | `@` | `IP_DEL_VPS` | 3600 |
| `CNAME` | `www` | `pymekit.tech` | 3600 |
| `A` | `panel` | `IP_DEL_VPS` | 3600 |

Espera a que propague (de minutos a un par de horas). Coolify **no puede emitir el certificado
SSL** hasta que el dominio resuelva al VPS.

Verificación rápida desde tu PC:

```powershell
Resolve-DnsName pymekit.tech
Resolve-DnsName panel.pymekit.tech
```

---

## 3. Servicio 1 — Web pública

En Coolify: *Project → New Resource → Public Repository* → selecciona `pymekit`, rama `main`.

| Campo | Valor |
|---|---|
| Build Pack | `Dockerfile` |
| Base Directory | `/` |
| Ports Exposes | `80` |
| Domain | `https://pymekit.tech` |
| Auto Deploy | Activado |

### Variables de entorno

En *Environment Variables*, agrega cada una y **marca "Available at Buildtime"**:

```env
PUBLIC_ADSENSE_CLIENT=                 # ca-pub-... cuando tengas cuenta aprobada
PUBLIC_ADSENSE_SLOT_TOOL_TOP=
PUBLIC_ADSENSE_SLOT_TOOL_BOTTOM=
PUBLIC_ADSENSE_SLOT_HOME_BOTTOM=
PUBLIC_ADSENSE_SLOT_CATEGORY=
PUBLIC_UMAMI_SCRIPT_URL=               # opcional
PUBLIC_UMAMI_WEBSITE_ID=               # opcional
```

> **Importante:** Astro incrusta las variables `PUBLIC_*` en el HTML durante el build.
> Si las cambias después, tienes que **redeployar** (no basta con reiniciar el contenedor).

Pulsa **Deploy** y espera el build (2-4 minutos). Verifica:

- `https://pymekit.tech` carga con candado.
- `https://pymekit.tech/healthz` responde `ok`.
- `https://pymekit.tech/api/tools-manifest.json` devuelve el JSON del catálogo.
- `https://pymekit.tech/ads.txt` existe (por ahora con comentario de "pendiente").
- `https://pymekit.tech/privacidad/`, `/contacto/`, `/acerca-de/`.
- `https://pymekit.tech/sitemap-index.xml`.
- `https://pymekit.tech/calculadora-margen-ganancia-markup` redirige a la URL con `/` final.

---

## 4. Servicio 2 — Dashboard privado

Mismo repositorio, **nuevo recurso**:

| Campo | Valor |
|---|---|
| Build Pack | `Dockerfile` |
| Base Directory | `/dashboard` |
| Ports Exposes | `3050` |
| Domain | `https://panel.pymekit.tech` |

### Volumen persistente

*Persistent Storage → Add* → volumen `pymekit-data` montado en **`/app/data`**.
Sin esto, cada redeploy borra las cargas de ingresos y visitas.

### Variables de entorno

```env
DASHBOARD_PASSWORD=UnaClaveLargaYUnica
PYMEKIT_MANIFEST_URL=https://pymekit.tech/api/tools-manifest.json
# Opcional, para leer Umami por API:
UMAMI_API_URL=https://stats.tudominio.com
UMAMI_API_TOKEN=...
UMAMI_WEBSITE_ID=...
```

Deploy y comprueba que `https://panel.pymekit.tech` pide contraseña.

> Nota: si `DASHBOARD_PASSWORD` queda vacía, el panel se abre sin login. No la omitas.

---

## 5. Google AdSense

### 5.1 Crear la cuenta y registrar el sitio

1. Entra a <https://adsense.google.com> → *Empezar*.
2. Añade el sitio `pymekit.tech`, tu país y moneda (USD recomendado).
3. AdSense te da un **ID de editor** `ca-pub-...` incluso antes de aprobar.

### 5.2 Verificar la propiedad

La forma más simple: agregar el ID como variable y redeployar.

```env
PUBLIC_ADSENSE_CLIENT=ca-pub-XXXXXXXXXXXXXXXX
```

Eso hace tres cosas automáticamente:

- Inserta el script de AdSense en el `<head>` de todas las páginas.
- Publica `https://pymekit.tech/ads.txt` con el registro `google.com, pub-..., DIRECT, ...`.
- Deja los cuatro bloques listos para recibir sus slot IDs.

Verifica en:

```powershell
Invoke-WebRequest https://pymekit.tech/ads.txt | Select-Object -ExpandProperty Content
```

Debe contener `google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0`.

### 5.3 Solicitar la revisión

Antes de pulsar *Solicitar revisión* comprueba:

- [ ] Privacidad, contacto y acerca de accesibles desde el footer.
- [ ] Al menos 10-15 herramientas publicadas (con 6 es probable un rechazo por contenido escaso).
- [ ] Sin enlaces rotos ni páginas vacías.
- [ ] Dominio con HTTPS y sin errores de consola.
- [ ] Buzón `contacto@pymekit.tech` operativo.

La revisión suele tardar entre unos días y 2-4 semanas. No hagas clics en tus propios anuncios
ni pidas a conocidos que lo hagan: es motivo de suspensión.

### 5.4 Crear los bloques de anuncio (solo tras la aprobación)

En AdSense: *Anuncios → Por unidad → Display → Crear*. Crea cuatro unidades responsive:

| Nombre en AdSense | Variable de entorno |
|---|---|
| Herramientas — superior | `PUBLIC_ADSENSE_SLOT_TOOL_TOP` |
| Herramientas — inferior | `PUBLIC_ADSENSE_SLOT_TOOL_BOTTOM` |
| Inicio — inferior | `PUBLIC_ADSENSE_SLOT_HOME_BOTTOM` |
| Categoría — inferior | `PUBLIC_ADSENSE_SLOT_CATEGORY` |

Copia el **ID numérico** de cada bloque (10 dígitos), pégalo en Coolify y redeploya.
Mientras falte un slot, esa posición muestra el marcador neutro sin errores.

### 5.5 Consentimiento para Europa (obligatorio)

Si recibes tráfico de la UE/Reino Unido/Suiza:

1. AdSense → *Privacidad y mensajes* → *GDPR*.
2. Configura el mensaje (Google ofrece una CMP certificada gratuita).
3. Publícalo.

No hace falta código en el sitio: Google lo inyecta.

---

## 6. Google Search Console

1. <https://search.google.com/search-console> → añadir propiedad de **dominio**.
2. Verifica con el registro TXT que te da Google en Hostinger.
3. *Sitemaps* → envía `https://pymekit.tech/sitemap-index.xml`.

---

## 7. n8n: versionar el workflow real

El archivo del repo (`automation/n8n-pymekit-factory-workflow.json`) todavía tiene el endpoint
antiguo. Como ya funcionó una vez (`generador-link-whatsapp-inmobiliarias` está publicado):

1. En n8n: *Workflow → ⋯ → Download* (exportar JSON).
2. Reemplaza el archivo del repo por ese JSON y haz commit.
3. Comprueba credenciales: GitHub con permiso `Contents: Read and write` y la API key de Gemini.

Así el repo refleja lo que realmente corre y no se pierde la configuración.

---

## 8. Checklist final de lanzamiento

- [ ] `pymekit.tech` con HTTPS y `www` redirigiendo.
- [ ] `panel.pymekit.tech` con login y volumen montado.
- [ ] `/ads.txt` correcto.
- [ ] Sitemap enviado a Search Console.
- [ ] Páginas legales revisadas con tus datos reales.
- [ ] `DASHBOARD_PASSWORD` definida.
- [ ] Al menos 10 herramientas antes de pedir AdSense.
- [ ] Workflow exportado y commiteado.
