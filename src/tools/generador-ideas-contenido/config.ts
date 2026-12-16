import type { ToolConfigInput } from "@/data/tools-registry";

export const toolConfig: ToolConfigInput = {
  slug: "generador-ideas-contenido",
  title: "Generador de ideas de contenido para redes sociales",
  shortTitle: "Ideas de contenido",
  seoTitle: "Generador de ideas de contenido para redes | PymeKit",
  seoDescription: "Genera ideas de contenido para Instagram, TikTok y LinkedIn segun tu rubro, objetivo comercial y formato ideal.",
  summary: "Planifica publicaciones para tu negocio en segundos filtrando por nicho, red social y etapa del embudo de ventas.",
  category: "marketing",
  tags: [
    "contenido",
    "redes sociales",
    "instagram",
    "tiktok",
    "linkedin",
    "marketing",
    "pimes"
  ],
  createdAt: "2026-12-16",
  targetAudience: "Emprendedores, community managers y equipos de marketing de pymes",
  editorial: {
    heading: "Como estructurar un calendario editorial que convierta",
    paragraphs: [
      "Publicar sin una estrategia definida desgasta al equipo y rara vez genera consultas comerciales. Para que las redes sociales funcionen como canal de adquisicion, cada pieza debe responder a un objetivo claro: atraer audiencia nueva, educar sobre el problema que resuelves o demostrar resultados reales de clientes.",
      "Esta herramienta combina tu rubro comercial con el formato de mayor retencion en cada plataforma y el angulo psicologico adecuado para tu etapa del embudo. Asi evitas el bloqueo creativo y mantienes una frecuencia constante sin depender de tendencias pasajeras."
    ],
    formulaOrLogic: "Idea = [Formato de red] + [Angulo de valor] + [Dolor o deseo del cliente en tu rubro] + [Llamado a la accion].",
    practicalExamples: [
      {
        title: "Clinica dental en Madrid buscando pacientes nuevos",
        scenario: "Rubro: Salud y estetica | Red: Instagram Reels | Objetivo: Atraer clientes nuevos.",
        result: "Mito vs. Realidad: 3 errores al cepillarse que manchan el esmalte + CTA a valoracion inicial."
      },
      {
        title: "Agencia B2B en Ciudad de Mexico cerrando contratos",
        scenario: "Rubro: Servicios B2B | Red: LinkedIn Carrusel | Objetivo: Generar confianza y autoridad.",
        result: "Desglose de caso real: Como redujimos 32% el costo por lead en 60 dias sin subir pauta."
      }
    ]
  },
  faqs: [
    {
      question: "Cuantas veces a la semana deberia publicar mi pyme?",
      answer: "Es preferible mantener 3 publicaciones semanales de alta calidad y orientadas a resolver dudas reales, antes que publicar todos los dias contenido generico sin llamado a la accion."
    },
    {
      question: "Sirve la misma idea para Instagram, TikTok y LinkedIn?",
      answer: "El tema central puede reutilizarse, pero el formato y el tono deben adaptarse. En TikTok funciona mejor un gancho directo en video corto, mientras que en LinkedIn rinde mas un carrusel o texto estructurado con datos."
    },
    {
      question: "Que porcentaje de mi contenido debe ser de venta directa?",
      answer: "Una proporcion saludable es la regla 70-20-10: 70% contenido educativo o de valor, 20% casos de exito o prueba social, y 10% ofertas directas con llamado a la accion."
    }
  ],
  cta: {
    preset: "ruiz-creative",
    title: "Convierte las visitas de tus redes en clientes reales",
    description: "Disenamos sitios web y landing pages B2B optimizadas para transformar el trafico de tus publicaciones en consultas y ventas calificadas.",
    buttonText: "Ver diseno web B2B"
  }
};
