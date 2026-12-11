import type { ToolConfigInput } from '@/data/tools-registry';

export const toolConfig: ToolConfigInput = {
  slug: 'calculadora-presupuesto-roas-meta-ads',
  title: 'Calculadora de Presupuesto, CPA Máximo y ROAS para Meta Ads',
  shortTitle: 'Calculadora de Presupuesto y ROAS Meta Ads',
  seoTitle: 'Calculadora de Presupuesto Meta Ads y ROAS Mínimo | PymeKit',
  seoDescription:
    'Simula tu presupuesto mensual de Facebook e Instagram Ads, calcula el ROAS de equilibrio, CPA máximo rentable, ventas estimadas y retorno neto.',
  summary:
    'Calcula cuánto puedes pagar como máximo por cada cliente (CPA), cuál es tu ROAS mínimo para no perder dinero y cuántas ventas proyecta tu inversión mensual en Facebook e Instagram Ads.',
  category: 'marketing',
  tags: [
    'meta ads',
    'facebook ads',
    'instagram ads',
    'roas',
    'cpa',
    'presupuesto publicidad',
    'conversion web',
    'marketing digital',
  ],
  createdAt: '2026-12-11',
  featured: true,
  targetAudience: 'Anunciantes, agencias y tiendas',
  editorial: {
    heading: 'Cómo saber si una campaña en Meta Ads es realmente rentable antes de escalar',
    paragraphs: [
      'Un ROAS de 3x en el administrador de anuncios de Meta puede parecer saludable a simple vista, pero si tu margen bruto de producto es del 25%, en realidad estás perdiendo dinero en cada venta generada por publicidad. Antes de definir cuánto invertir por mes, necesitas conocer tu ROAS de punto de equilibrio (Break-even ROAS), que depende exclusivamente de tu margen comercial.',
      'El segundo multiplicador oculto está fuera de Meta Ads: la tasa de conversión de tu página de destino. Duplicar la velocidad y claridad de tu landing page del 1,2% al 2,4% reduce a la mitad tu costo por adquisición (CPA) con exactamente el mismo costo por clic.',
    ],
    formulaOrLogic:
      'ROAS Equilibrio = 1 / Margen Bruto · CPA Máximo = Ticket Promedio × Margen Bruto · Ventas = (Presupuesto / CPC) × Tasa de Conversión',
    practicalExamples: [
      {
        title: 'Tienda online con ticket de $60 USD y margen del 45%',
        scenario:
          'Invierte $600 USD/mes con CPC promedio de $0,35 USD y una web que convierte al 2% de las visitas.',
        result:
          'ROAS mínimo equilibrio: 2,22x · CPA máximo permitido: $27,00 USD · ~34 ventas estimadas (ROAS 3,43x rentable)',
      },
      {
        title: 'Estudio profesional / Clínica con cierre por consulta',
        scenario:
          'Ticket promedio de servicio $250 USD (margen 70%), presupuesto $500 USD, CPC $0,50 USD y conversión a cliente pagador del 1,5%.',
        result:
          'ROAS equilibrio: 1,43x · CPA máximo: $175 USD · ~15 nuevos clientes ($3.750 USD facturados)',
      },
    ],
  },
  faqs: [
    {
      question: '¿Qué es el ROAS de equilibrio (Break-even ROAS)?',
      answer:
        'Es el retorno sobre el gasto publicitario exacto en el que no ganas ni pierdes dinero después de descontar el costo del producto o servicio vendido. Si tu margen bruto es 50%, tu ROAS de equilibrio es 2,0x (1 dividido 0,50): por cada dólar invertido necesitas facturar al menos dos dólares para cubrir costos.',
    },
    {
      question: '¿Cuál es una tasa de conversión web razonable para tráfico frío de Meta Ads?',
      answer:
        'En e-commerce en Latinoamérica y España, una tienda estándar convierte entre 0,8% y 1,8% del tráfico frío, mientras que una landing page optimizada, rápida y enfocada en una sola oferta suele alcanzar entre 2,2% y 4,5%. En captación de prospectos (leads B2B o servicios locales), la conversión a contacto suele ubicarse entre 5% y 15%.',
    },
    {
      question: '¿Qué hago si mi CPA proyectado supera mi CPA máximo rentable?',
      answer:
        'Tienes tres palancas directas: aumentar el ticket promedio mediante packs o ventas complementarias, mejorar el margen del producto promocionado, o rediseñar tu página de aterrizaje para subir la tasa de conversión sin pagar clics más caros.',
    },
  ],
  cta: {
    preset: 'ruiz-creative',
    title: 'Multiplica el retorno de tus anuncios mejorando tu página de destino',
    description:
      'Prueba subir 1 punto la tasa de conversión en la calculadora de arriba y mira cómo cambia tu utilidad limpia. En Ruiz Creative construimos páginas rápidas diseñadas para lograr esa diferencia.',
    buttonText: 'Ver trabajos de Ruiz Creative',
  },
};
