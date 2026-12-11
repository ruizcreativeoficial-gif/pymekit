import type { APIRoute } from 'astro';
import { getAllTools } from '@/data/tools-registry';
import { CATEGORY_LIST } from '@/data/categories';

/**
 * Endpoint estático pre-renderizado en tiempo de build (/api/tools-manifest.json).
 * Permite que el futuro Dashboard Externo mida las herramientas fabricadas por día,
 * su distribución por categoría y presets de monetización sin acoplar código al frontend.
 */
export const GET: APIRoute = () => {
  const tools = getAllTools();

  const byCategory: Record<string, number> = {};
  for (const cat of CATEGORY_LIST) {
    byCategory[cat.slug] = 0;
  }

  const byDate: Record<string, number> = {};

  const items = tools.map((t) => {
    byCategory[t.category] = (byCategory[t.category] ?? 0) + 1;
    byDate[t.createdAt] = (byDate[t.createdAt] ?? 0) + 1;

    return {
      slug: t.slug,
      shortTitle: t.shortTitle,
      title: t.title,
      category: t.category,
      createdAt: t.createdAt,
      updatedAt: t.updatedAt ?? t.createdAt,
      ctaPreset: t.resolvedCta.sourcePreset,
      url: `https://pymekit.tech/${t.slug}/`,
    };
  });

  const payload = {
    site: 'https://pymekit.tech',
    generatedAt: new Date().toISOString(),
    totalTools: items.length,
    byCategory,
    byDate,
    tools: items,
  };

  return new Response(JSON.stringify(payload, null, 2), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
