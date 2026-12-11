import type { ToolConfigInput } from '@/data/tools-registry';

export const toolConfig: ToolConfigInput = {
  slug: 'calculadora-envio-gratis-ecommerce',
  title: 'Calculadora de Monto Mínimo para Envío Gratis en E-commerce',
  shortTitle: 'Calculadora de Umbral de Envío Gratis',
  seoTitle: 'Calculadora de Envío Gratis y Rentabilidad E-commerce | PymeKit',
  seoDescription:
    'Calcula a partir de qué monto ofrecer envío gratis en tu tienda online sin perder margen, descontando costo logístico y comisión de pasarela de pago.',
  summary:
    'Descubre cuál es el carrito mínimo exacto a partir del cual puedes absorber el costo de envío en tu tienda online aumentando tu ticket promedio y tu ganancia neta por pedido.',
  category: 'ecommerce',
  tags: [
    'envio gratis',
    'ecommerce',
    'tienda online',
    'tiendanube',
    'shopify',
    'woocommerce',
    'logistica',
    'ticket promedio',
    'rentabilidad pedido',
  ],
  createdAt: '2026-12-11',
  featured: true,
  targetAudience: 'Tiendas online y marcas D2C',
  editorial: {
    heading: 'Cómo fijar el umbral de envío gratis sin regalar tu ganancia',
    paragraphs: [
      'Ofrecer envío gratis en todos los pedidos sin calcular tu estructura de costos es una de las causas más frecuentes de pérdida silenciosa en tiendas online. Sin embargo, eliminar el envío gratis por completo dispara el abandono de carrito. La solución rentable es fijar un umbral mínimo estratégico por encima de tu ticket promedio actual.',
      'Para que la promoción juegue a tu favor, el margen neto adicional generado por los productos extra que el cliente agrega al carrito para alcanzar el beneficio debe cubrir íntegramente el costo del correo y la comisión de la pasarela de cobro, dejándote al menos la misma utilidad limpia en dinero que un pedido normal.',
    ],
    formulaOrLogic:
      'Margen Neto % = Margen Bruto % − Comisión Cobro % · Umbral Recomendado = Ticket Actual + (Costo Envío / Margen Neto %)',
    practicalExamples: [
      {
        title: 'Tienda de indumentaria o cosmética',
        scenario:
          'Ticket promedio actual de $32.000, margen bruto del 55%, comisión de cobro del 5% (margen neto 50%) y costo de correo de $6.500.',
        result:
          'Umbral recomendado: $45.000 · Conservas exactamente $16.000 de ganancia limpia por pedido tras pagar el correo',
      },
      {
        title: 'Tienda en España con envíos peninsulares',
        scenario:
          'Carrito medio de 38 €, margen bruto 48%, pasarela Stripe/Redsys 2% y envío estándar de 5,50 €.',
        result:
          'Umbral recomendado: 50,00 € (+31,5% sobre ticket actual) · Pedido mínimo de equilibrio: 11,96 €',
      },
    ],
  },
  faqs: [
    {
      question: '¿Qué pasa si el umbral calculado queda demasiado lejos de mi ticket promedio?',
      answer:
        'Si el umbral recomendado supera en más de un 50% tu ticket promedio actual, pocos compradores agregarán tantos productos extra. En ese caso conviene negociar tarifas corporativas con operadores logísticos, ofrecer retiro gratuito en puntos cercanos o subsidiar solo la mitad del envío (tarifa plana reducida).',
    },
    {
      question: '¿Por qué la calculadora descuenta la comisión de la pasarela de pago?',
      answer:
        'Porque cada peso o euro adicional que el comprador suma al carrito también paga comisión de cobro (Mercado Pago, Stripe, PayPal, tarjetas). Si no restas esa comisión de tu margen bruto, subestimas cuánto necesitas vender para cubrir realmente la etiqueta del correo.',
    },
    {
      question: '¿Conviene redondear el monto mínimo de envío gratis?',
      answer:
        'Sí. Si el cálculo exacto arroja $48.750 o 49,20 €, en vitrina suele funcionar mejor comunicar un número redondo comercial como "Envío gratis superando los $50.000" o "Envío gratis desde 50 €", acompañándolo en el carrito con una barra que muestre cuánto falta para alcanzarlo.',
    },
  ],
  cta: {
    preset: 'ruiz-creative',
    title: '¿Tu tienda online carga lento o pierde ventas en el checkout móvil?',
    description:
      'Un umbral de envío gratis rinde el doble en una tienda rápida y clara. En Ruiz Creative diseñamos y optimizamos experiencias comerciales pensadas para elevar conversión y ticket promedio.',
    buttonText: 'Consultar con Ruiz Creative',
  },
};
