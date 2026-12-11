import type { ToolConfigInput } from '@/data/tools-registry';

export const toolConfig: ToolConfigInput = {
  slug: 'calculadora-margen-ganancia-markup',
  title: 'Calculadora de Margen de Ganancia, Markup y Precio de Venta',
  shortTitle: 'Calculadora de Margen y Precio de Venta',
  seoTitle: 'Calculadora de Margen de Ganancia y Markup Gratis | PymeKit',
  seoDescription:
    'Calcula el precio de venta exacto, el margen bruto real, el recargo (markup) sobre costo y el precio final con IVA para productos o servicios.',
  summary:
    'Determina exactamente a qué precio vender para obtener tu margen objetivo sin confundir recargo sobre costo (markup) con margen real sobre ventas, incluyendo simulación de IVA.',
  category: 'finanzas',
  tags: [
    'margen de ganancia',
    'markup',
    'precio de venta',
    'rentabilidad',
    'iva',
    'costos',
    'comercio',
    'finanzas pyme',
  ],
  createdAt: '2026-12-11',
  featured: true,
  targetAudience: 'Comercios, mayoristas y servicios',
  editorial: {
    heading: 'Diferencia crítica entre Margen de Ganancia y Recargo (Markup)',
    paragraphs: [
      'Uno de los errores más costosos al fijar precios en comercios y pymes es aplicar un porcentaje de recargo directo sobre el costo creyendo que ese porcentaje será el margen final de ganancia. Si compras un producto a $100 y le sumas un 30% ($130), tu ganancia son $30 sobre una venta de $130: tu margen real es apenas 23,08%, no 30%.',
      'Cuando luego ofreces un descuento promocional del 15% o absorbes comisiones de tarjeta pensando que tenías un 30% de respaldo, terminas vendiendo casi sin utilidad neta. Calcular el precio dividiendo el costo entre (1 − margen deseado) protege tu rentabilidad real en cada operación.',
    ],
    formulaOrLogic:
      'Precio sin IVA = Costo / (1 - Margen%) · Margen Real % = ((Precio - Costo) / Precio) × 100 · Markup % = ((Precio - Costo) / Costo) × 100',
    practicalExamples: [
      {
        title: 'Tienda minorista con objetivo de 35% de margen real',
        scenario:
          'Un artículo tiene costo unitario puesto en local de $10.000. El dueño necesita que el 35% de la facturación neta sea ganancia bruta.',
        result:
          'Precio neto: $15.384,62 · Ganancia unitaria: $5.384,62 · Markup aplicado sobre costo: +53,85%',
      },
      {
        title: 'Servicio B2B con IVA 21% (España / Argentina)',
        scenario:
          'Entregar un servicio cuesta 240 € en horas directas y herramientas. Se busca un margen neto del 40% antes de impuestos.',
        result:
          'Precio base: 400,00 € · Precio final con IVA (21%): 484,00 € · Utilidad limpia: 160,00 €',
      },
    ],
  },
  faqs: [
    {
      question: '¿Por qué no es posible fijar un margen de ganancia del 100% sobre ventas?',
      answer:
        'Porque el margen sobre ventas representa qué porción del precio cobrado queda como utilidad después de pagar el costo. Mientras el costo sea mayor a cero, siempre ocupará una parte del precio final. En cambio, sí puedes aplicar un 100% de recargo (markup), lo cual duplica el costo y equivale exactamente a un 50% de margen de ganancia.',
    },
    {
      question: '¿Qué costos debo incluir dentro del campo Costo Unitario?',
      answer:
        'Incluye todos los costos variables directos necesarios para poner una unidad en manos del cliente: precio del proveedor, flete proporcional de compra, packaging, etiquetas y cualquier comisión directa por venta si no la cobras aparte.',
    },
    {
      question: '¿El IVA forma parte de mi margen de ganancia?',
      answer:
        'No. En regímenes generales de España y Latinoamérica el IVA recaudado pertenece al fisco (débito fiscal menos crédito fiscal). Por eso la calculadora separa claramente tu precio neto sin impuestos —sobre el cual se mide tu ganancia real— del precio final con IVA que paga el consumidor.',
    },
  ],
  cta: {
    preset: 'jason',
    title: 'Cuidar el margen también es cobrar cada cuota a tiempo',
    description:
      'En negocios de servicios, academias o alquileres, los atrasos licúan la ganancia mensual. Con JASON automatizas por WhatsApp los recordatorios de vencimiento de toda tu cartera.',
    buttonText: 'Conocer JASON',
  },
};
