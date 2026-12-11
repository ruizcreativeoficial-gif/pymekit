export type CategorySlug =
  | 'whatsapp'
  | 'finanzas'
  | 'marketing'
  | 'ecommerce'
  | 'legal';

export interface CategoryPalette {
  /** Clases estáticas Tailwind para badges, íconos y bordes de categoría */
  iconBg: string;
  iconText: string;
  iconBorder: string;
  badgeBg: string;
  badgeText: string;
  accentHex: string;
  softHex: string;
}

export interface CategoryDefinition {
  slug: CategorySlug;
  name: string;
  shortName: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  defaultCtaPreset: 'jason' | 'ruiz-creative' | 'hostinger';
  iconPaths: string[];
  palette: CategoryPalette;
}

export const CATEGORIES: Record<CategorySlug, CategoryDefinition> = {
  whatsapp: {
    slug: 'whatsapp',
    name: 'WhatsApp y Ventas',
    shortName: 'WhatsApp',
    description:
      'Generadores de enlaces wa.me, plantillas de mensajes comerciales y accesos directos para iniciar chats y cerrar ventas por WhatsApp.',
    seoTitle: 'Herramientas de WhatsApp para Negocios y Ventas | PymeKit',
    seoDescription:
      'Generadores gratuitos de links de WhatsApp, mensajes prearmados para inmobiliarias, gimnasios y comercios locales sin registro.',
    defaultCtaPreset: 'jason',
    iconPaths: [
      'M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z',
    ],
    palette: {
      iconBg: 'bg-emerald-500 text-white shadow-sm shadow-emerald-500/25',
      iconText: 'text-emerald-700',
      iconBorder: 'border-emerald-200',
      badgeBg: 'bg-emerald-50 border-emerald-200/80',
      badgeText: 'text-emerald-800',
      accentHex: '#059669',
      softHex: '#ECFDF5',
    },
  },
  finanzas: {
    slug: 'finanzas',
    name: 'Finanzas y Precios',
    shortName: 'Finanzas',
    description:
      'Calculadoras de comisiones de cobro, margen de ganancia, recargos e impuestos para fijar precios rentables sin planillas complejas.',
    seoTitle: 'Calculadoras Financieras y de Precios para Pymes | PymeKit',
    seoDescription:
      'Calcula comisiones de cobro, márgenes reales de ganancia, markup, punto de equilibrio e impuestos de tu negocio al instante.',
    defaultCtaPreset: 'jason',
    iconPaths: [
      'M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z',
      'M12 9v6',
      'M9.5 10.5c0-.83.9-1.5 2.5-1.5s2.5.67 2.5 1.5c0 1.5-5 1.5-5 3 0 .83.9 1.5 2.5 1.5s2.5-.67 2.5-1.5',
    ],
    palette: {
      iconBg: 'bg-blue-600 text-white shadow-sm shadow-blue-600/25',
      iconText: 'text-blue-700',
      iconBorder: 'border-blue-200',
      badgeBg: 'bg-blue-50 border-blue-200/80',
      badgeText: 'text-blue-800',
      accentHex: '#2563EB',
      softHex: '#EFF6FF',
    },
  },
  marketing: {
    slug: 'marketing',
    name: 'Marketing y Anuncios',
    shortName: 'Marketing',
    description:
      'Simuladores para estimar presupuestos de Meta Ads, calcular ROAS de equilibrio, etiquetar campañas UTM y medir conversión web.',
    seoTitle: 'Herramientas de Marketing Digital y Anuncios B2B | PymeKit',
    seoDescription:
      'Calculadoras gratuitas de presupuesto Meta Ads, ROAS, CPA objetivo y generadores de enlaces UTM para campañas rentables en español.',
    defaultCtaPreset: 'ruiz-creative',
    iconPaths: [
      'M3 3v18h18',
      'M7 14l4-4 4 3 5-6',
    ],
    palette: {
      iconBg: 'bg-orange-600 text-white shadow-sm shadow-orange-600/25',
      iconText: 'text-orange-700',
      iconBorder: 'border-orange-200',
      badgeBg: 'bg-orange-50 border-orange-200/80',
      badgeText: 'text-orange-800',
      accentHex: '#EA580C',
      softHex: '#FFF7ED',
    },
  },
  ecommerce: {
    slug: 'ecommerce',
    name: 'E-commerce y Tiendas',
    shortName: 'E-commerce',
    description:
      'Calculadoras de rentabilidad por pedido, umbrales de envío gratis, descuentos por volumen y utilidades para vender online.',
    seoTitle: 'Herramientas para E-commerce y Tiendas Online | PymeKit',
    seoDescription:
      'Optimiza márgenes por pedido, calcula el monto mínimo de envío gratis y simula promociones sin perder rentabilidad en tu tienda online.',
    defaultCtaPreset: 'ruiz-creative',
    iconPaths: [
      'M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z',
      'M3 6h18',
      'M16 10a4 4 0 0 1-8 0',
    ],
    palette: {
      iconBg: 'bg-teal-600 text-white shadow-sm shadow-teal-600/25',
      iconText: 'text-teal-700',
      iconBorder: 'border-teal-200',
      badgeBg: 'bg-teal-50 border-teal-200/80',
      badgeText: 'text-teal-800',
      accentHex: '#0D9488',
      softHex: '#F0FDFA',
    },
  },
  legal: {
    slug: 'legal',
    name: 'Legal y Operaciones',
    shortName: 'Legal',
    description:
      'Generadores rápidos de políticas de privacidad, avisos comerciales, condiciones de servicio y textos operativos para tu web.',
    seoTitle: 'Generadores Legales y Operativos para Sitios Web y Pymes | PymeKit',
    seoDescription:
      'Crea textos base de políticas de privacidad, términos y condiciones y documentos operativos para tu página web o comercio en minutos.',
    defaultCtaPreset: 'hostinger',
    iconPaths: [
      'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z',
      'M14 2v6h6',
      'M8 13h8',
      'M8 17h5',
    ],
    palette: {
      iconBg: 'bg-indigo-600 text-white shadow-sm shadow-indigo-600/25',
      iconText: 'text-indigo-700',
      iconBorder: 'border-indigo-200',
      badgeBg: 'bg-indigo-50 border-indigo-200/80',
      badgeText: 'text-indigo-800',
      accentHex: '#4F46E5',
      softHex: '#EEF2FF',
    },
  },
};

export const CATEGORY_LIST: CategoryDefinition[] = Object.values(CATEGORIES);

export function getCategory(slug: CategorySlug): CategoryDefinition {
  return CATEGORIES[slug];
}
