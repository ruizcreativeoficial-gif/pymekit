# PymeKit (`pymekit.tech`) — Brand & Design System

## 1. Posicionamiento y Ecosistema
- **Nombre de marca:** PymeKit (`https://pymekit.tech`)
- **Promesa:** Herramientas gratuitas, instantáneas y sin registro para resolver cálculos, mensajes y operaciones diarias de tu negocio.
- **Público objetivo:** Emprendedores, dueños de pymes, inmobiliarias, gimnasios, agencias, comercios locales y profesionales de marketing en Latinoamérica y España.
- **Vínculo con el ecosistema:** Marca independiente de utilidad pública con atribución discreta en el footer (*"Un proyecto de Ruiz Creative"*) y conversión contextual mediante `CtaBanner.astro` hacia:
  1. **JASON** — Automatización y bot de cobranzas por WhatsApp (ideal para herramientas de WhatsApp, gimnasios, inmobiliarias, cuotas y recordatorios).
  2. **Ruiz Creative** — Diseño y desarrollo web de alto rendimiento a medida (ideal para herramientas de marketing, conversión, presupuestos publicitarios y presencia digital).
  3. **Afiliados B2B seleccionados** — Hosting, facturación, CRM o e-commerce cuando aplique.

## 2. Tono de Voz y Redacción
- **Español neutro profesional:** Natural tanto en España como en Argentina, México, Colombia y Chile (usar *tu negocio / calcula / copia*, evitando regionalismos cerrados salvo en herramientas específicas de país como Mercado Pago Argentina o IVA España).
- **Directo a la tarea:** Los títulos nombran qué hace la herramienta y para quién. Los botones usan verbos concretos (*Copiar enlace*, *Abrir en WhatsApp*, *Recalcular margen*).
- **Anti-relleno:** Prohibidos los textos genéricos de IA, las etiquetas en mayúsculas sobre cada título (*eyebrows*) y las promesas vacías. Cada guía explica la fórmula real, un caso práctico con números reales y errores frecuentes a evitar.

## 3. Dirección Visual — "Precision Workbench & Ledger"
Inspirada en instrumentos de precisión (Braun / Stripe Docs / Linear Light): superficies claras de lectura diurna, bordes estructurales de `1px`, jerarquía tipográfica limpia y separación clara entre **área de operación** (la herramienta) y **lectura/monetización**.

### Paleta de Color (Tokens Base)
| Token | Hex | Rol |
|---|---|---|
| `--color-canvas` | `#FAFAFA` | Fondo principal de página (papel alabastro, descanso visual) |
| `--color-surface` | `#FFFFFF` | Superficie activa de trabajo (inputs, controles interactivos) |
| `--color-panel` | `#F2F4F7` | Panel secundario de resultados / ticket / lectura de salida |
| `--color-ink` | `#0F172A` | Tinta principal (contraste >15:1) |
| `--color-ink-muted` | `#475467` | Texto secundario entintado en pizarra (contraste >7:1) |
| `--color-line` | `#E4E7EC` | Regla estructural de `1px` |
| `--color-accent` | `#1D4ED8` | Azul Cobalto — acciones primarias, foco de teclado y selección |
| `--color-positive` | `#047857` | Esmeralda profundo — resultados netos positivos y acciones WhatsApp |

### Tipografía
- **UI y Titulares:** `Plus Jakarta Sans` (400, 500, 600, 700). Escala en `rem` fijos, tracking `-0.025em` en titulares (`h1`, `h2`), medida de lectura `65ch–72ch` en textos explicativos.
- **Datos, Fórmulas y Salidas:** `JetBrains Mono` (400, 500, 600) con `font-variant-numeric: tabular-nums` exclusivamente para cifras, porcentajes, montos, enlaces generados y fórmulas.

### Reglas de Oficio (Craft Floor)
- **Elevación única:** Usar borde de `1px` (`#E4E7EC`) **o** sombra suave con desplazamiento vertical en elementos flotantes, nunca ambos apilados sin propósito.
- **Cero CLS en Monetización:** `AdSlot.astro` reserva altura mínima exacta (`min-h-[100px]` / `min-h-[250px]`) para mantener `CLS = 0`.
- **Superficies del navegador tematizadas:** `::selection` en azul cobalto suave, `focus-visible` nítido de `2px`, `caret-color` cobalto y números tabulares en todas las salidas.
