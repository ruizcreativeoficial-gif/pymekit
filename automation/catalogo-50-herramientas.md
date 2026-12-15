# Catálogo de 50 herramientas

Origen: `50_herramientas_emprendedores.pdf` (5 categorías × 10 herramientas).
Este documento es la referencia de la cola `automation/seed-keywords-b2b.csv`.

## Herramientas anuladas por duplicado (6)

| PDF | Herramienta | Ya existe como |
|---|---|---|
| 1 | Generador de enlaces de WhatsApp | `generador-link-whatsapp` |
| 6 | Generador de mensajes de cobranza | `generador-recordatorios-pago-whatsapp` |
| 11 | Calculadora de precio de venta | `calculadora-margen-ganancia-markup` |
| 12 | Calculadora de margen de ganancia | `calculadora-margen-ganancia-markup` |
| 13 | Calculadora de markup | `calculadora-margen-ganancia-markup` |
| 16 | Calculadora de ROAS | `calculadora-presupuesto-roas-meta-ads` |

Las herramientas 11, 12 y 13 quedan cubiertas por una sola página porque el cálculo de
precio de venta, margen y markup es el mismo triángulo: no conviene partirlo en tres
URLs que compitan entre sí en SEO.

## Publicadas fuera del catálogo (se conservan)

La cola anterior alcanzó a publicar cinco herramientas que no figuran en el PDF. No se
borran porque ya están indexadas y tener más URLs no molesta; sólo se suman a la cola
como `done` para que la rotación las cuente:

| Slug | Categoría |
|---|---|
| `generador-link-whatsapp-gimnasios` | WhatsApp |
| `generador-mensajes-confirmacion-turnos-whatsapp` | WhatsApp |
| `calculadora-comisiones-mercado-pago-argentina` | Finanzas |
| `calculadora-comisiones-mercado-pago-mexico` | Finanzas |
| `calculadora-comisiones-mercado-pago-colombia` | Finanzas |

## Cola pendiente (44)

### WhatsApp y Ventas
| # | Herramienta | Slug |
|---|---|---|
| 2 | Generador de códigos QR de WhatsApp | `generador-qr-whatsapp` |
| 3 | Generador de mensajes de bienvenida | `generador-mensaje-bienvenida-whatsapp` |
| 4 | Generador de respuestas rápidas | `generador-respuestas-rapidas-whatsapp` |
| 5 | Generador de mensajes de seguimiento | `generador-mensajes-seguimiento-whatsapp` |
| 7 | Generador de mensajes promocionales | `generador-mensajes-promocionales-whatsapp` |
| 8 | Calculadora de comisiones de vendedores | `calculadora-comisiones-vendedores` |
| 9 | Calculadora de tasa de conversión | `calculadora-tasa-conversion` |
| 10 | Calculadora de ticket promedio | `calculadora-ticket-promedio` |

### Finanzas y Precios
| # | Herramienta | Slug |
|---|---|---|
| 14 | Calculadora de punto de equilibrio | `calculadora-punto-equilibrio` |
| 15 | Calculadora de ROI | `calculadora-roi` |
| 17 | Calculadora de descuentos | `calculadora-descuento-precio-final` |
| 18 | Calculadora de IVA | `calculadora-iva` |
| 19 | Calculadora de ganancias netas | `calculadora-ganancia-neta` |
| 20 | Calculadora de flujo de caja | `calculadora-flujo-de-caja` |

### Marketing y Anuncios
| # | Herramienta | Slug |
|---|---|---|
| 21 | Generador de hashtags | `generador-hashtags` |
| 22 | Generador de códigos UTM | `generador-utm` |
| 23 | Generador de enlaces cortos | `generador-enlaces-cortos` |
| 24 | Generador de biografías para Instagram | `generador-bio-instagram` |
| 25 | Generador de ideas de contenido | `generador-ideas-contenido` |
| 26 | Generador de calendario de contenidos | `generador-calendario-contenidos` |
| 27 | Calculadora de engagement | `calculadora-engagement` |
| 28 | Calculadora de CPC | `calculadora-cpc` |
| 29 | Calculadora de CPM | `calculadora-cpm` |
| 30 | Calculadora de CTR | `calculadora-ctr` |

### E-commerce y Tiendas
| # | Herramienta | Slug |
|---|---|---|
| 31 | Generador de códigos SKU | `generador-codigos-sku` |
| 32 | Generador de descripciones de productos | `generador-descripcion-productos` |
| 33 | Calculadora de comisiones de marketplaces | `calculadora-comisiones-marketplace` |
| 34 | Calculadora de costos de envío | `calculadora-costo-envio` |
| 35 | Calculadora de stock mínimo | `calculadora-stock-minimo` |
| 36 | Calculadora de rentabilidad de productos | `calculadora-rentabilidad-producto` |
| 37 | Calculadora de descuentos por volumen | `calculadora-descuento-volumen` |
| 38 | Generador de códigos QR para productos | `generador-qr-productos` |
| 39 | Generador de etiquetas de productos | `generador-etiquetas-productos` |
| 40 | Generador de catálogo PDF | `generador-catalogo-pdf` |

### Legal y Operaciones
| # | Herramienta | Slug |
|---|---|---|
| 41 | Generador de presupuestos | `generador-presupuestos` |
| 42 | Generador de facturas simples | `generador-factura-simple` |
| 43 | Generador de recibos de pago | `generador-recibo-pago` |
| 44 | Generador de contratos de servicios | `generador-contrato-servicios` |
| 45 | Generador de acuerdos de confidencialidad | `generador-nda` |
| 46 | Calculadora de horas trabajadas | `calculadora-horas-trabajadas` |
| 47 | Calculadora de días hábiles | `calculadora-dias-habiles` |
| 48 | Generador de listas de tareas | `generador-lista-tareas` |
| 49 | Generador de actas de reunión | `generador-acta-reunion` |
| 50 | Generador de órdenes de trabajo | `generador-orden-trabajo` |

## Rotación

El nodo **Elegir Proxima Keyword y Armar Prompt** no toma simplemente la `priority` más
baja: elige primero la categoría con menos herramientas publicadas y dentro de ella la de
menor `priority`. Hoy WhatsApp tiene 5 publicadas, Finanzas 4 y el resto 1, así que las
primeras tandas nivelan Marketing, E-commerce y Legal; cuando las cinco categorías quedan
parejas, la fábrica entra en el ciclo WhatsApp → Finanzas → Marketing → E-commerce → Legal.

A cinco ejecuciones diarias (09, 11, 13, 15 y 17 h ART), las 44 herramientas pendientes
se publican en aproximadamente 9 días.

## Notas de contenido

- Las herramientas financieras muestran fórmula y supuestos; no son asesoramiento.
- Los documentos legales son borradores orientativos y no reemplazan comprobantes
  fiscales ni asesoramiento profesional.
- Los CTA con `preset: jason` deben hablar de cobranzas (el build lo valida).
