# Guía de Integración Automatizada (n8n + LLM API + GitHub)

El núcleo de **PymeKit (`pymekit.tech`)** está diseñado para que el pipeline externo **nunca modifique archivos centrales** (`layouts`, `pages`, `components`, `tools-registry.ts`).

## 1. Archivos listos en `/automation/`
Ya tienes todo el paquete de fabricación preparado en la carpeta `/automation/` del repositorio:

- **`automation/n8n-pymekit-factory-workflow.json`**: Workflow listo para importar en n8n (*Workflows → Import from File*). Conecta Google Sheets → LLM (JSON estructurado) → Validación de contrato → Doble commit en GitHub (`config.ts` + `Tool.astro`) → Actualización de estado a `published`.
- **`automation/llm-system-prompt.md`**: El *System Prompt* completo con todas las reglas de validación Zod (`ToolConfigSchema`), estilos del sistema (`.pk-input`, `.pk-btn-primary`, `.pk-safe-token`, `min-w-0`) y mapeo de CTAs hacia **JASON**, **Ruiz Creative** y **Hostinger**.
- **`automation/seed-keywords-b2b.csv`**: Matriz inicial de **40 keywords long-tail B2B** de baja competencia y alta intención comercial en LATAM y España, listas para importar en Google Sheets, Supabase o Airtable.

## 2. Qué hace el build automáticamente cuando n8n sube una herramienta
1. **Validación segura con Zod**: `npm run build` verifica en tiempo de compilación que `slug` coincida con el nombre de la carpeta, que las metas SEO tengan la longitud óptima y que existan al menos 2 ejemplos reales y 3 FAQs. Si el LLM falló en algún campo, el build se detiene antes de publicar una página rota.
2. **Integración total sin tocar el core**:
   - Genera `/[slug]/index.html` con esquemas JSON-LD `WebApplication`, `BreadcrumbList` y `FAQPage`.
   - Indexa la herramienta en el buscador instantáneo de Home (`/`).
   - La agrega a `/categoria/[categoria]/index.html` y al enlazado interno (`RelatedTools.astro`).
   - La incluye en `sitemap-index.xml` / `sitemap-0.xml`.
   - Actualiza `/api/tools-manifest.json` incrementando `byDate` y `byCategory` para tu **Dashboard Externo**.

## 3. Variables de Entorno Opcionales (`.env` en tu VPS)
```env
# Activa los bloques reales de Google AdSense en AdSlot.astro y BaseLayout.astro
PUBLIC_ADSENSE_CLIENT=ca-pub-XXXXXXXXXXXXXXXX

# Activa analítica ligera Umami (ideal para consumir visitas por API desde tu Dashboard Externo)
PUBLIC_UMAMI_SCRIPT_URL=https://stats.tudominio.com/script.js
PUBLIC_UMAMI_WEBSITE_ID=xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
```
