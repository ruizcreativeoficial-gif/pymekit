import type { ToolConfigInput } from "@/data/tools-registry";

export const toolConfig: ToolConfigInput = {
  slug: "generador-nda",
  title: "Generador de acuerdos de confidencialidad (NDA) gratis",
  shortTitle: "Generador NDA",
  seoTitle: "Generador de Acuerdos de Confidencialidad (NDA) Gratis | PymeKit",
  seoDescription: "Genera un acuerdo de confidencialidad (NDA) unilateral o mutuo listo para firmar. Adaptado a pymes, agencias y freelancers en LATAM y España.",
  summary: "Redacta en segundos un contrato de confidencialidad (NDA) personalizado, unilateral o bilateral, con vigencia, jurisdicción y penalidad.",
  category: "legal",
  tags: [
    "nda",
    "confidencialidad",
    "contratos",
    "legal",
    "pymes",
    "freelancers",
    "propiedad intelectual"
  ],
  createdAt: "2026-12-17",
  targetAudience: "Emprendedores, pymes, agencias, freelancers y startups en LATAM y España",
  editorial: {
    heading: "Cuándo y cómo usar un acuerdo de confidencialidad (NDA)",
    paragraphs: [
      "Un Acuerdo de Confidencialidad (NDA o Non-Disclosure Agreement) protege información sensible, estrategias comerciales, código fuente, bases de clientes o secretos industriales antes de compartirlos con terceros. Es indispensable al iniciar negociaciones con socios, inversores, proveedores o talento externo.",
      "Elegir entre un NDA unilateral (una parte divulga y la otra protege) o mutuo (ambas partes intercambian información reservada) evita fricciones legales. Además, definir una vigencia clara entre 2 y 5 años y especificar la jurisdicción aplicable en España o Latinoamérica garantiza que el documento sea ejecutable."
    ],
    formulaOrLogic: "Tipo de NDA (Unilateral / Mutuo) + Partes + Objeto + Vigencia (años) + Jurisdicción + Cláusula penal = Borrador legal estructurado",
    practicalExamples: [
      {
        title: "Agencia de software y desarrollador freelance",
        scenario: "NDA Unilateral por 3 años en Ciudad de México para compartir repositorios y arquitectura de una app móvil antes de firmar el contrato principal.",
        result: "Protección inmediata de código fuente y propiedad intelectual con penalidad de 10.000 USD por divulgación no autorizada."
      },
      {
        title: "Alianza comercial entre dos pymes en Madrid",
        scenario: "NDA Mutuo por 2 años para intercambiar listados de precios mayoristas, márgenes y cartera de clientes durante una fase de evaluación.",
        result: "Resguardo bilateral equilibrado con obligación de devolución o destrucción de datos si no se concreta la alianza."
      }
    ]
  },
  faqs: [
    {
      question: "¿Cuál es la diferencia entre un NDA unilateral y uno mutuo?",
      answer: "En el NDA unilateral solo una parte entrega información confidencial y la otra se obliga a no divulgarla. En el NDA mutuo o bilateral ambas partes comparten datos sensibles y asumen las mismas obligaciones de reserva."
    },
    {
      question: "¿Este generador de NDA tiene validez legal en LATAM y España?",
      answer: "El borrador incluye la estructura estándar utilizada en el ámbito mercantil hispanohablante. Para operaciones de alto riesgo o montos elevados, siempre recomendamos la revisión final de un abogado local en tu jurisdicción."
    },
    {
      question: "¿Qué vigencia conviene establecer en un acuerdo de confidencialidad?",
      answer: "Lo habitual en acuerdos comerciales y tecnológicos es fijar entre 2 y 5 años tras la finalización de la relación. Para secretos industriales críticos, la obligación puede extenderse mientras la información no sea pública."
    },
    {
      question: "¿Es necesario incluir una cláusula de penalidad económica?",
      answer: "No es obligatorio, pero incluir una indemnización o penalidad estimada disuade incumplimientos y facilita la reclamación sin tener que probar cada centavo de daño emergente."
    }
  ],
  cta: {
    preset: "hostinger",
    title: "Lleva tu empresa al siguiente nivel con web y correo propio",
    description: "Proyecta confianza al enviar tus contratos y NDA desde un dominio corporativo con certificado SSL y hosting de alta velocidad.",
    buttonText: "Ver planes de hosting"
  }
};
