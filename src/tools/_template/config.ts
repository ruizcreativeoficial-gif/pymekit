import type { ToolConfigInput } from '@/data/tools-registry';

/**
 * PLANTILLA BASE PARA AUTOMATIZACIÓN (n8n + API LLM + GitHub)
 * Toda carpeta cuyo nombre empiece por "_" es ignorada automáticamente por tools-registry.ts.
 * Para publicar una herramienta nueva, crear /src/tools/[slug]/config.ts y /src/tools/[slug]/Tool.astro.
 */
export const toolConfig: ToolConfigInput = {
  slug: 'ejemplo-slug-kebab-case',
  title: 'Título Completo H1 Orientado a la Intención de Búsqueda',
  shortTitle: 'Nombre Corto para Listados',
  seoTitle: 'Título SEO Optimizado (45 a 68 caracteres) | PymeKit',
  seoDescription:
    'Descripción meta clara de entre 110 y 165 caracteres explicando qué resuelve la herramienta, para qué rubro y destacando que es gratuita y sin registro.',
  summary:
    'Resumen directo en una o dos oraciones que aparece debajo del H1 explicando el cálculo o resultado inmediato.',
  category: 'finanzas', // 'whatsapp' | 'finanzas' | 'marketing' | 'ecommerce' | 'legal'
  tags: ['palabra clave 1', 'rubro', 'pais', 'sinonimo'],
  createdAt: '2026-12-11', // YYYY-MM-DD (inyectado por n8n en cada ejecución)
  targetAudience: 'Comercios y pymes',
  editorial: {
    heading: 'Subtítulo H2 explicativo con valor real (no genérico)',
    paragraphs: [
      'Primer párrafo de al menos 40 caracteres explicando el criterio comercial o técnico real detrás del cálculo, evitando texto vacío.',
      'Segundo párrafo con recomendaciones accionables para Latinoamérica y España.',
    ],
    formulaOrLogic: 'Resultado = Entrada A × (1 - Comisión%)',
    practicalExamples: [
      {
        title: 'Caso real 1 — Rubro específico',
        scenario: 'Descripción concreta con cifras reales de un negocio aplicando la herramienta.',
        result: 'Resultado numérico claro y verificable',
      },
      {
        title: 'Caso real 2 — Segundo escenario',
        scenario: 'Segundo caso comparativo para otro tamaño de comercio o país.',
        result: 'Resultado numérico claro y verificable',
      },
    ],
  },
  faqs: [
    {
      question: '¿Pregunta frecuente específica 1 sobre el uso o cálculo?',
      answer: 'Respuesta directa, útil y verificada con al menos 25 caracteres.',
    },
    {
      question: '¿Pregunta frecuente específica 2?',
      answer: 'Respuesta directa, útil y verificada con al menos 25 caracteres.',
    },
    {
      question: '¿Pregunta frecuente específica 3?',
      answer: 'Respuesta directa, útil y verificada con al menos 25 caracteres.',
    },
  ],
  // Opcional: si se omite, ToolLayout asigna automáticamente 'jason', 'ruiz-creative' o 'hostinger' según la categoría.
  cta: {
    preset: 'jason',
  },
};
