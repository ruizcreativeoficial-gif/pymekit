import { z } from 'zod';
import type { AstroComponentFactory } from 'astro/runtime/server/index.js';
import { CATEGORIES, type CategorySlug } from './categories';

export const CtaPresetSlugSchema = z.enum(['jason', 'ruiz-creative', 'hostinger']);
export type CtaPresetSlug = z.infer<typeof CtaPresetSlugSchema>;

export interface CtaConfig {
  preset?: CtaPresetSlug;
  title: string;
  description: string;
  buttonText: string;
  url: string;
  note?: string;
}

export const CTA_PRESETS: Record<CtaPresetSlug, Omit<CtaConfig, 'preset'>> = {
  jason: {
    title: 'Automatiza tus recordatorios de pago por WhatsApp',
    description:
      'Si tu negocio cobra cuotas o abonos todos los meses, creamos JASON para enviar avisos de vencimiento y registrar pagos automáticamente sin escribir cliente por cliente.',
    buttonText: 'Explorar JASON',
    url: 'https://jason.ruizcreative.com.ar/info',
  },
  'ruiz-creative': {
    title: 'Diseño y desarrollo web pensado para convertir visitas',
    description:
      'Cuando una plantilla genérica se queda corta, en Ruiz Creative construimos sitios comerciales ultrarrápidos y a medida para empresas y profesionales.',
    buttonText: 'Ver estudio Ruiz Creative',
    url: 'https://ruizcreative.com.ar/',
  },
  hostinger: {
    title: 'Publica la web de tu negocio con dominio y SSL incluidos',
    description:
      'Registra tu dominio comercial con correo corporativo y servidores optimizados para Latinoamérica y España en pocos minutos.',
    buttonText: 'Ver planes recomendados',
    url: 'https://www.hostinger.com',
  },
};

const CategorySlugEnum = z.enum([
  'whatsapp',
  'finanzas',
  'marketing',
  'ecommerce',
  'legal',
]);

export const PracticalExampleSchema = z.object({
  title: z.string().min(5),
  scenario: z.string().min(15),
  result: z.string().min(10),
});

export const ToolFaqSchema = z.object({
  question: z.string().min(10),
  answer: z.string().min(25),
});

export const ToolCtaOverrideSchema = z.object({
  preset: CtaPresetSlugSchema.optional(),
  title: z.string().min(8).optional(),
  description: z.string().min(20).optional(),
  buttonText: z.string().min(4).optional(),
  url: z.string().url().optional(),
  note: z.string().optional(),
});

/**
 * Contrato estricto para todas las herramientas en /src/tools/[slug]/config.ts.
 * Diseñado para validar automáticamente en tiempo de build las entregas del pipeline n8n + LLM + GitHub.
 */
export const ToolConfigSchema = z.object({
  slug: z
    .string()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'El slug debe estar en kebab-case sin espacios ni acentos'),
  title: z.string().min(12),
  shortTitle: z.string().min(6),
  seoTitle: z.string().min(25).max(75),
  seoDescription: z.string().min(80).max(175),
  summary: z.string().min(30).max(260),
  category: CategorySlugEnum,
  tags: z.array(z.string().min(2)).min(3),
  createdAt: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'createdAt debe tener formato YYYY-MM-DD'),
  updatedAt: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'updatedAt debe tener formato YYYY-MM-DD')
    .optional(),
  featured: z.boolean().optional().default(false),
  targetAudience: z.string().min(5).optional(),
  editorial: z.object({
    heading: z.string().min(10),
    paragraphs: z.array(z.string().min(40)).min(2),
    formulaOrLogic: z.string().min(10).optional(),
    practicalExamples: z.array(PracticalExampleSchema).min(2),
  }),
  faqs: z.array(ToolFaqSchema).min(3),
  cta: ToolCtaOverrideSchema.optional(),
});

export type ToolConfigInput = z.input<typeof ToolConfigSchema>;
export type ToolConfig = z.output<typeof ToolConfigSchema>;

export interface RegisteredTool extends ToolConfig {
  Component: AstroComponentFactory;
  resolvedCta: CtaConfig & { trackedUrl: string; sourcePreset: CtaPresetSlug };
}

/**
 * JASON es un agente de IA de cobranzas: recordatorios de vencimiento, cuotas y mora.
 * La fábrica n8n no debe presentarlo como bot de atención al cliente, de leads ni de
 * agenda de citas, porque rompe la promesa del producto y confunde al visitante.
 */
const JASON_COLLECTION_TOPIC = /cobr|pago|cuota|vencimiento|mora|deuda/i;
const JASON_FORBIDDEN_TOPIC =
  /atenci[oó]n al cliente|calificar|leads?\b|prospectos?|agendar|agenda de (?:citas|visitas)|reservas? de (?:citas|turnos|visitas)/i;

function assertJasonCta(configPath: string, cta: RegisteredTool['resolvedCta']) {
  if (cta.sourcePreset !== 'jason') return;
  const copy = `${cta.title} ${cta.description}`;
  if (JASON_FORBIDDEN_TOPIC.test(copy) || !JASON_COLLECTION_TOPIC.test(copy)) {
    throw new Error(
      `[PymeKit Factory] El CTA con preset "jason" en ${configPath} no describe a JASON como agente de cobranzas.\n` +
        '  JASON envía recordatorios de vencimiento y gestiona cobros por WhatsApp; no es un bot de atención al cliente, de leads ni de agenda de citas.\n' +
        `  Texto actual: "${copy.trim()}"`
    );
  }
}

function buildTrackedUrl(baseUrl: string, category: CategorySlug, slug: string, preset: CtaPresetSlug): string {
  try {
    const parsed = new URL(baseUrl);
    parsed.searchParams.set('utm_source', 'pymekit');
    parsed.searchParams.set('utm_medium', 'tool_cta');
    parsed.searchParams.set('utm_campaign', `${category}_${preset}`);
    parsed.searchParams.set('utm_content', slug);
    return parsed.toString();
  } catch {
    return baseUrl;
  }
}

export function resolveToolCta(config: ToolConfig): RegisteredTool['resolvedCta'] {
  const defaultPreset = CATEGORIES[config.category].defaultCtaPreset;
  const presetKey: CtaPresetSlug = config.cta?.preset ?? defaultPreset;
  const basePreset = CTA_PRESETS[presetKey];

  const merged: CtaConfig = {
    preset: presetKey,
    title: config.cta?.title ?? basePreset.title,
    description: config.cta?.description ?? basePreset.description,
    buttonText: config.cta?.buttonText ?? basePreset.buttonText,
    url: config.cta?.url ?? basePreset.url,
    note: config.cta?.note ?? basePreset.note,
  };

  return {
    ...merged,
    sourcePreset: presetKey,
    trackedUrl: buildTrackedUrl(merged.url, config.category, config.slug, presetKey),
  };
}

// Auto-importación estática en tiempo de build: cero intervención manual al inyectar carpetas desde n8n.
const configModules = import.meta.glob<{ toolConfig: ToolConfigInput }>(
  '../tools/*/config.ts',
  { eager: true }
);

const componentModules = import.meta.glob<{ default: AstroComponentFactory }>(
  '../tools/*/Tool.astro',
  { eager: true }
);

const rawComponentModules = import.meta.glob<string>('../tools/*/Tool.astro', {
  query: '?raw',
  import: 'default',
  eager: true,
});

function loadAllTools(): RegisteredTool[] {
  const registered: RegisteredTool[] = [];
  const seenSlugs = new Set<string>();

  for (const [configPath, mod] of Object.entries(configModules)) {
    const match = configPath.match(/\.\.\/tools\/([^/]+)\/config\.ts$/);
    if (!match) continue;

    const folderSlug = match[1];
    // Ignorar plantillas que comiencen con guion bajo (ej. _template)
    if (folderSlug.startsWith('_')) continue;

    if (!mod?.toolConfig) {
      throw new Error(
        `[PymeKit Factory] El archivo ${configPath} debe exportar "export const toolConfig = { ... }".`
      );
    }

    const parsed = ToolConfigSchema.safeParse(mod.toolConfig);
    if (!parsed.success) {
      const issues = parsed.error.issues
        .map((i) => `  - ${i.path.join('.')}: ${i.message}`)
        .join('\n');
      throw new Error(
        `[PymeKit Factory] Error de validación en ${configPath}:\n${issues}`
      );
    }

    const config = parsed.data;
    if (config.slug !== folderSlug) {
      throw new Error(
        `[PymeKit Factory] El slug "${config.slug}" en ${configPath} no coincide con el nombre de carpeta "${folderSlug}".`
      );
    }

    if (seenSlugs.has(config.slug)) {
      throw new Error(`[PymeKit Factory] Slug duplicado detectado: "${config.slug}".`);
    }

    const componentPath = `../tools/${folderSlug}/Tool.astro`;
    const compMod = componentModules[componentPath];
    if (!compMod?.default) {
      throw new Error(
        `[PymeKit Factory] Falta el componente ${componentPath} para la herramienta "${config.slug}".`
      );
    }

    const rawComponent = rawComponentModules[componentPath];
    if (typeof rawComponent === 'string' && /ToolLayout/.test(rawComponent)) {
      throw new Error(
        `[PymeKit Factory] ${componentPath} no debe importar ni renderizar ToolLayout: la página ` +
          '[slug].astro ya envuelve la herramienta. Dejá sólo el contenido interno (la grilla).'
      );
    }

    seenSlugs.add(config.slug);
    const resolvedCta = resolveToolCta(config);
    assertJasonCta(configPath, resolvedCta);
    registered.push({
      ...config,
      Component: compMod.default,
      resolvedCta,
    });
  }

  // Ordenar: destacadas primero, luego más recientes por createdAt, luego alfabético
  return registered.sort((a, b) => {
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    if (a.createdAt !== b.createdAt) return b.createdAt.localeCompare(a.createdAt);
    return a.shortTitle.localeCompare(b.shortTitle, 'es');
  });
}

let cachedTools: RegisteredTool[] | null = null;

export function getAllTools(): RegisteredTool[] {
  if (!cachedTools) {
    cachedTools = loadAllTools();
  }
  return cachedTools;
}

export function getToolBySlug(slug: string): RegisteredTool | undefined {
  return getAllTools().find((t) => t.slug === slug);
}

export function getToolsByCategory(category: CategorySlug): RegisteredTool[] {
  return getAllTools().filter((t) => t.category === category);
}

export function getRelatedTools(currentSlug: string, category: CategorySlug, limit = 4): RegisteredTool[] {
  const sameCategory = getAllTools().filter(
    (t) => t.category === category && t.slug !== currentSlug
  );
  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit);
  }
  const fallbackOthers = getAllTools().filter(
    (t) => t.category !== category && t.slug !== currentSlug
  );
  return [...sameCategory, ...fallbackOthers].slice(0, limit);
}
