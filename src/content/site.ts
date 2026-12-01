export const site = {
  name: "Javier Ballesteros",
  fullName: "Javier Ballesteros Martínez",
  initials: "JB",
  role: "Desarrollador Full Stack y técnico de sistemas",
  location: "Málaga",
  kicker: "Málaga · Full Stack · Sistemas",
  email: "javibamar06@gmail.com",
  url: "https://portfolio-one-zeta-lp42omy1fb.vercel.app",
  tagline:
    "Desarrollo herramientas de gestión, automatizaciones y chatbots que se usan de verdad en el día a día de una empresa.",
  description:
    "Portfolio de Javier Ballesteros, desarrollador Full Stack y técnico de sistemas en Málaga. Herramientas de gestión a medida, automatizaciones con n8n, chatbots de WhatsApp e IA aplicada.",
  links: {
    github: "https://github.com/javana24",
    linkedin: "https://www.linkedin.com/in/javier-ballesteros-dev/",
    email: "mailto:javibamar06@gmail.com",
  },
} as const;

export type ProjectLink = {
  label: string;
  href: string;
  primary?: boolean;
};

export type Project = {
  id: string;
  name: string;
  year: string;
  badge: string;
  summary: string;
  highlights?: readonly string[];
  stack: readonly string[];
  role: string;
  links: readonly ProjectLink[];
  note?: string;
};

export const projects: readonly Project[] = [
  {
    id: "trabajo",
    name: "Herramientas de gestión a medida",
    year: "2026",
    badge: "Trabajo actual · Servicios Empresariales Direct Marketing",
    summary:
      "Como informático de la empresa desarrollo y mantengo las herramientas internas que se usan cada día, y las despliego en un VPS propio.",
    highlights: [
      "Sistema de gestión para un parking, con frontend y backend separados y entorno de pruebas.",
      "Programa de control de fichajes para el personal.",
      "Dashboard para analizar los datos de la empresa.",
      "Automatizaciones con n8n y chatbot de WhatsApp con la API oficial y plantillas de mensajes.",
    ],
    stack: ["TypeScript", "Node.js", "PostgreSQL", "n8n", "Docker", "WhatsApp API"],
    role: "Desarrollo, despliegue y mantenimiento",
    links: [],
    note: "Código privado de la empresa",
  },
  {
    id: "iris",
    name: "IRIS",
    year: "2026",
    badge: "Proyecto en equipo · Mención honorífica · InnoSocial Málaga",
    summary:
      "Plataforma educativa para trabajar la prevención de la violencia de género con adolescentes. El núcleo es un simulador de chat con IA donde se practican conversaciones y se aprende a detectar señales que suelen pasar desapercibidas.",
    highlights: [
      "El chat lo responde un modelo Llama 3.1 con Ollama en un servidor del instituto, con respaldo en Gemini.",
      "Acceso desde fuera con un túnel de Cloudflare y un backend en la nube que hace de puente.",
      "Versión web en Angular y app Android en Kotlin con Jetpack Compose.",
    ],
    stack: ["Angular", "TypeScript", "Tailwind", "Node.js", "Firebase", "Ollama", "Kotlin"],
    role: "Sobre todo la parte web (Angular, TypeScript y Firebase)",
    links: [
      { label: "Ver demo", href: "https://www.irisapp.es/", primary: true },
      { label: "Código web", href: "https://github.com/javana24/Iris" },
      { label: "Backend", href: "https://github.com/javana24/iris-node" },
      { label: "App Android", href: "https://github.com/javana24/IRISAPPMOVIL" },
    ],
  },
  {
    id: "iuitlm",
    name: "Traducción médica con IA",
    year: "2026",
    badge: "Prácticas · IUITLM · Universidad de Málaga",
    summary:
      "IA aplicada a la traducción especializada en textos de farmacología, dentro de un instituto de investigación en tecnologías lingüísticas.",
    highlights: [
      "Preparé con scripts los datasets para entrenar los modelos de traducción.",
      "Adaptación de modelos con LoRA (Llama3-Med42) y evaluación con BLEU, chrF y COMET.",
      "Transcripción y traducción en tiempo real con Whisper para inglés, italiano, alemán, chino y árabe (proyecto VIP).",
    ],
    stack: ["Python", "Hugging Face", "LoRA", "Whisper"],
    role: "Datos, entrenamiento y evaluación",
    links: [],
    note: "Proyecto de investigación",
  },
  {
    id: "tripmate",
    name: "TripMate",
    year: "2025",
    badge: "Proyecto en equipo",
    summary:
      "App de viajes con front en Angular + Firebase y API en Node. Aporté al desarrollo web y al backend del equipo: pantallas, flujos y piezas del servicio.",
    stack: ["Angular", "Firebase", "Node.js", "TypeScript", "Kotlin"],
    role: "Colaboración front y back",
    links: [
      { label: "Ver demo", href: "https://tripmateai-web-fb.vercel.app", primary: true },
      { label: "Código", href: "https://github.com/albertoomaldonadoo/TRIPMATEAI-WEB-FB" },
    ],
  },
];

export const experience = [
  {
    id: "dm",
    org: "Servicios Empresariales Direct Marketing · Málaga",
    period: "Oct. 2026 — actualidad",
    title: "Técnico de Sistemas y Desarrollador",
    points: [
      "Herramientas de gestión a medida: control de fichajes, gestión de un parking y dashboards de datos.",
      "Automatizaciones con n8n y chatbot de WhatsApp con la API oficial.",
      "Servidores, hosting, dominios y correo, y migración de la infraestructura a un VPS propio.",
    ],
  },
  {
    id: "iuitlm",
    org: "IUITLM · Universidad de Málaga",
    period: "Feb. — jun. 2026",
    title: "Prácticas en IA aplicada a la traducción",
    points: [
      "Datasets, entrenamiento con LoRA (Llama3-Med42) y evaluación con BLEU, chrF y COMET.",
      "Transcripción y traducción en tiempo real con Whisper (proyecto VIP).",
    ],
  },
  {
    id: "dam",
    org: "CPIFP Alan Turing",
    period: "2024 — 2026",
    title: "DAM · Desarrollo de Aplicaciones Multiplataforma",
    points: [
      "Desarrollo web y móvil, y trabajo en equipo con metodologías ágiles.",
      "Proyecto IRIS, mención honorífica en InnoSocial Málaga 2026.",
    ],
  },
  {
    id: "polo",
    org: "Polo Digital · Málaga",
    period: "2024",
    title: "Prácticas (SMR)",
    points: [
      "Prácticas de Sistemas Microinformáticos y Redes en el Polo Digital de Málaga.",
    ],
  },
  {
    id: "smr",
    org: "CPIFP Alan Turing",
    period: "2022 — 2024",
    title: "SMR · Sistemas Microinformáticos y Redes",
    points: [
      "Base de sistemas, redes y soporte técnico en el Parque Tecnológico de Málaga.",
    ],
  },
] as const;

export const stack = [
  {
    title: "Web y móvil",
    items: ["Angular", "TypeScript", "Tailwind", "HTML y CSS", "Kotlin", "Jetpack Compose"],
  },
  {
    title: "Backend y datos",
    items: ["Node.js", "PostgreSQL", "Firebase", "Python"],
  },
  {
    title: "Sistemas y automatización",
    items: ["n8n", "Docker", "Easypanel", "WhatsApp API", "Git y GitHub"],
  },
  {
    title: "IA",
    items: ["Hugging Face", "LoRA", "Whisper", "Ollama"],
  },
] as const;
