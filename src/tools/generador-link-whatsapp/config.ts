import type { ToolConfigInput } from '@/data/tools-registry';

export const toolConfig: ToolConfigInput = {
  slug: 'generador-link-whatsapp',
  title: 'Generador de Link de WhatsApp con Mensaje Personalizado',
  shortTitle: 'Generador de Link de WhatsApp',
  seoTitle: 'Generador de Link de WhatsApp Gratis con Mensaje (wa.me) | PymeKit',
  seoDescription:
    'Crea tu enlace oficial wa.me de WhatsApp con mensaje prearmado para inmobiliarias, gimnasios, tiendas y ventas. Copia el link o botón HTML gratis y sin registro.',
  summary:
    'Crea un enlace directo de WhatsApp (wa.me) con código de país y mensaje comercial listo para pegar en Instagram, anuncios de Meta Ads, fichas de Google o tu sitio web.',
  category: 'whatsapp',
  tags: [
    'whatsapp',
    'wa.me',
    'link whatsapp',
    'enlace whatsapp',
    'inmobiliarias',
    'gimnasios',
    'ventas',
    'instagram bio',
    'mensaje personalizado',
  ],
  createdAt: '2026-12-11',
  featured: true,
  targetAudience: 'Comercios, inmobiliarias y gimnasios',
  editorial: {
    heading: 'Cómo estructurar enlaces de WhatsApp que conviertan más consultas en ventas',
    paragraphs: [
      'Un enlace directo con formato oficial wa.me elimina el paso más lento en una venta móvil: obligar al cliente a agendar tu número en su libreta de contactos antes de poder escribirte. En campañas de Instagram, TikTok o Google Business Profile, reducir esa fricción duplica la tasa de inicio de conversación.',
      'Además de acortar el camino, incluir un mensaje predeterminado específico te permite identificar de inmediato qué producto, propiedad o anuncio originó la consulta, incluso cuando no utilizas un CRM complejo. La clave está en redactar el texto desde la voz del comprador, breve y con una intención concreta.',
    ],
    formulaOrLogic:
      'https://wa.me/[CódigoPaís + NúmeroSinCerosNiSímbolos]?text=[MensajeCodificadoURL]',
    practicalExamples: [
      {
        title: 'Inmobiliaria — Consulta por propiedad específica',
        scenario:
          'Publicas un departamento en alquiler o venta en portales y redes. Quieres saber por cuál unidad escriben sin preguntar desde cero.',
        result:
          'wa.me/5491123456789?text=Hola%2C%20quiero%20agendar%20visita%20por%20el%20depto%20de%202%20ambientes%20en%20Palermo',
      },
      {
        title: 'Gimnasio o Academia — Clase de prueba',
        scenario:
          'Lanzas un anuncio local en Meta Ads ofreciendo pase libre o inscripción mensual con cupos.',
        result:
          'wa.me/34612345678?text=Hola%2C%20vi%20la%20promo%20mensual%20y%20quiero%20consultar%20horarios%20disponibles',
      },
    ],
  },
  faqs: [
    {
      question: '¿Cómo debo escribir mi número de teléfono para que el enlace wa.me funcione sin errores?',
      answer:
        'Debes seleccionar el código internacional de tu país y escribir el número completo sin el signo +, sin espacios, sin guiones y sin ceros iniciales (0 o 00). En el caso particular de celulares de Argentina, recuerda incluir el 9 entre el código +54 y el código de área (ejemplo: 54911...). Esta herramienta limpia símbolos automáticamente.',
    },
    {
      question: '¿Los enlaces generados caducan o tienen límite de clics?',
      answer:
        'No caducan nunca ni tienen límite de visitas. Al utilizar el dominio oficial wa.me provisto directamente por WhatsApp, el enlace no depende de acortadores externos ni intermediarios que puedan bloquearlo o cobrar suscripción en el futuro.',
    },
    {
      question: '¿Funciona igual en WhatsApp normal y en WhatsApp Business?',
      answer:
        'Sí, funciona exactamente igual tanto en cuentas estándar como en WhatsApp Business, y abre automáticamente la aplicación móvil en Android/iOS o WhatsApp Web / Desktop si el cliente hace clic desde una computadora.',
    },
    {
      question: '¿Puedo usar emojis y saltos de línea en el mensaje personalizado?',
      answer:
        'Sí. El generador codifica automáticamente los espacios, tildes, signos de interrogación y saltos de línea al estándar UTF-8 (por ejemplo, convirtiendo espacios en %20) para que se visualicen intactos en cualquier teléfono.',
    },
  ],
  cta: {
    preset: 'jason',
    title: 'Cuando un link manual ya no alcanza para gestionar cobros',
    description:
      'Este generador es ideal para recibir nuevas consultas. Si además necesitas enviar recordatorios de cuotas mensuales por WhatsApp de forma automática, JASON se encarga de todo el seguimiento.',
    buttonText: 'Ver cómo funciona JASON',
  },
};
