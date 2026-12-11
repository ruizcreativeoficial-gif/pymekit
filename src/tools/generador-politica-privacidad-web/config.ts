import type { ToolConfigInput } from '@/data/tools-registry';

export const toolConfig: ToolConfigInput = {
  slug: 'generador-politica-privacidad-web',
  title: 'Generador de Política de Privacidad para Sitios Web y Tiendas',
  shortTitle: 'Generador de Política de Privacidad Web',
  seoTitle: 'Generador de Política de Privacidad Gratis (LATAM y España) | PymeKit',
  seoDescription:
    'Crea gratis el texto y código HTML de la Política de Privacidad de tu página web o tienda online adaptada a España (RGPD) y países de Latinoamérica.',
  summary:
    'Genera en un minuto un documento claro de Política de Privacidad adaptado a los formularios, WhatsApp, cookies analíticas o pasarelas de pago que usa tu sitio web, listo para copiar en texto o HTML.',
  category: 'legal',
  tags: [
    'politica de privacidad',
    'rgpd',
    'proteccion de datos',
    'aviso de privacidad',
    'legal web',
    'wordpress',
    'landing page',
    'meta ads requisitos',
  ],
  createdAt: '2026-12-11',
  featured: true,
  targetAudience: 'Sitios web, agencias y tiendas',
  editorial: {
    heading: 'Por qué toda página comercial o campaña publicitaria exige una Política de Privacidad visible',
    paragraphs: [
      'Además de cumplir con las normativas locales de protección de datos personales (como el RGPD en España, la Ley 25.326 en Argentina, la LFPDPPP en México o la Ley 1581 en Colombia), contar con una URL pública de Política de Privacidad es un requisito técnico obligatorio para anunciar en Meta Ads, Google Ads, TikTok Ads y activar pasarelas de cobro online.',
      'Un texto transparente debe informar sin rodeos quién es el responsable del sitio, qué datos se solicitan al visitante, con qué finalidad se tratan, qué herramientas de terceros intervienen (analítica, píxeles publicitarios o procesadores de pago) y a qué correo electrónico puede escribir el usuario para ejercer sus derechos de acceso, rectificación o eliminación.',
    ],
    formulaOrLogic:
      'Estructura base: Identificación del Responsable + Datos Recopilados + Finalidad + Terceros/Cookies + Derechos ARCO/RGPD + Contacto',
    practicalExamples: [
      {
        title: 'Landing page de servicios con formulario y botón de WhatsApp',
        scenario:
          'Un estudio o comercio local capta consultas con nombre, teléfono y mensaje, midiendo conversiones con Meta Pixel.',
        result:
          'Incluye cláusulas de atención comercial, contacto vía WhatsApp y medición publicitaria con enlace de baja por email',
      },
      {
        title: 'Tienda online con cobros digitales y newsletter',
        scenario:
          'Un e-commerce procesa pedidos con dirección de envío, pasarela externa cifrada y envío opcional de novedades.',
        result:
          'Aclara que los datos de tarjeta los procesa la pasarela certificada y detalla cómo cancelar suscripciones comerciales',
      },
    ],
  },
  faqs: [
    {
      question: '¿Dónde debo colocar el enlace a la Política de Privacidad dentro de mi web?',
      answer:
        'La práctica recomendada —y exigida por plataformas como Meta Ads y Google Ads— es incluir un enlace permanente en el pie de página (footer) de todo el sitio bajo una ruta clara como /privacidad o /politica-de-privacidad, además de enlazarla debajo de cualquier formulario de contacto o registro.',
    },
    {
      question: '¿Este documento reemplaza el asesoramiento de un abogado especializado?',
      answer:
        'Este generador crea una base operativa sólida y estructurada para sitios informativos, landings comerciales y pymes estándar. Si tu empresa trata datos sensibles de salud, información financiera regulada, menores de edad o transferencias internacionales complejas, debes validarlo con un profesional legal en tu jurisdicción.',
    },
    {
      question: '¿Me sirve para aprobar formularios de clientes potenciales (Lead Ads) en Facebook e Instagram?',
      answer:
        'Sí. Meta exige pegar una URL activa con la política de privacidad de tu negocio al crear formularios instantáneos. Solo debes copiar el HTML o texto generado aquí, publicarlo en una página propia dentro de tu dominio y pegar ese enlace en el administrador de anuncios.',
    },
  ],
  cta: {
    preset: 'hostinger',
    title: '¿Estás armando tu sitio web comercial y necesitas dominio + hosting rápido?',
    description:
      'Publica tu web profesional y tus páginas legales bajo tu propio dominio con certificado SSL gratuito, correo corporativo y servidores rápidos para Latinoamérica y España.',
    buttonText: 'Ver planes de hosting con SSL gratis',
  },
};
