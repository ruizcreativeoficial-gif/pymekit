import type { ToolConfigInput } from "@/data/tools-registry";

export const toolConfig: ToolConfigInput = {
  slug: "generador-enlaces-cortos",
  title: "Generador de Enlaces Cortos y Limpios para Campañas de Marketing",
  shortTitle: "Enlaces Cortos",
  seoTitle: "Generador de Enlaces Cortos y Limpios | PymeKit",
  seoDescription: "Crea enlaces cortos, limpios y profesionales para tus campañas de marketing en redes sociales y WhatsApp de forma rápida y segura.",
  summary: "Herramienta gratuita para estructurar y acortar URLs con parámetros UTM personalizados para medir el éxito de tus campañas digitales en LATAM y España.",
  category: "marketing",
  tags: ["marketing", "utm", "enlaces", "redes sociales", "campañas", "url"],
  createdAt: "2026-12-15",
  targetAudience: "Emprendedores, marketeros y dueños de pymes que gestionan tráfico digital.",
  editorial: {
    heading: "Optimiza y rastrea tus URLs corporativas sin complicaciones",
    paragraphs: [
      "El uso de enlaces limpios y ordenados transmite mayor confianza y profesionalismo en tus canales de comunicación digital, aumentando la tasa de clics en un porcentaje significativo comparado con URLs largas y desordenadas.",
      "Incorporar parámetros UTM estandarizados te permite identificar con absoluta precisión qué canal de tráfico o anuncio generó cada cliente potencial, facilitando la toma de decisiones basada en datos reales de rendimiento."
    ],
    formulaOrLogic: "Estructura base del enlace combinando el dominio limpio con identificadores de campaña UTM.",
    practicalExamples: [
      {
        "title": "Campaña de Lanzamiento en Instagram",
        "scenario": "Promocionar un nuevo producto en bio con seguimiento de origen.",
        "result": "https://pymekit.tech/tienda?utm_source=instagram&utm_medium=bio"
      },
      {
        "title": "Boletín Semanal de Correo Electrónico",
        "scenario": "Enviar enlaces directos a la sección de ofertas para suscriptores.",
        "result": "https://pymekit.tech/ofertas?utm_source=email&utm_medium=newsletter"
      }
    ]
  },
  faqs: [
    {
      "question": "¿Para qué sirven los parámetros UTM en los enlaces?",
      "answer": "Sirven para etiquetar tus URLs de manera que herramientas de analítica puedan identificar exactamente qué campaña, anuncio o publicación trajo a cada visitante."
    },
    {
      "question": "¿Los enlaces generados expiran con el tiempo?",
      "answer": "No, los enlaces estructurados se mantienen activos permanentemente ya que apuntan directamente a tu sitio web corporativo o página de destino configurada."
    },
    {
      "question": "¿Es seguro utilizar esta herramienta para mi negocio?",
      "answer": "Totalmente, todo el proceso de formateo y construcción del enlace se realiza de forma local en tu navegador sin almacenar datos sensibles de tus URLs."
    }
  ],
  cta: {
    preset: "ruiz-creative",
    title: "Diseño y desarrollo web B2B orientado a la conversión para tu pyme",
    description: "Creamos sitios web profesionales y optimizados para transformar cada visita de tus enlaces cortos en clientes reales y recurrentes.",
    buttonText: "Solicitar propuesta web"
  }
};
