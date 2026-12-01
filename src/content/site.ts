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

export type ArchNode = {
  label: string;
  sub?: string;
  detail: string;
};

export type ArchFlow = {
  label: string;
  nodes: readonly string[];
};

export type Architecture = {
  nodes: Readonly<Record<string, ArchNode>>;
  flows: readonly ArchFlow[];
  note?: string;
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
  architecture?: Architecture;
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
    architecture: {
      nodes: {
        team: {
          label: "Equipo",
          sub: "Navegador",
          detail: "El personal usa las herramientas desde el navegador, sin instalar nada.",
        },
        front: {
          label: "Frontend",
          sub: "TypeScript",
          detail: "Interfaces de gestión: reservas del parking, fichajes y paneles con los datos del día a día.",
        },
        api: {
          label: "API",
          sub: "Node.js + TypeScript",
          detail: "Backend propio con la lógica de negocio, con entorno de pruebas separado para no tocar producción.",
        },
        db: {
          label: "PostgreSQL",
          sub: "Base de datos",
          detail: "Guarda reservas, fichajes y datos de clientes, con una base de datos aparte para pruebas.",
        },
        client: {
          label: "Clientes",
          sub: "WhatsApp",
          detail: "Los clientes escriben por WhatsApp al número de la empresa, como siempre.",
        },
        wa: {
          label: "WhatsApp API",
          sub: "API oficial",
          detail: "API oficial de WhatsApp Business en modo coexistencia: la app y la API funcionan a la vez en el mismo número, con plantillas aprobadas.",
        },
        n8n: {
          label: "n8n",
          sub: "Automatizaciones",
          detail: "Recibe los mensajes, decide qué responder y automatiza tareas repetitivas. Corre en el mismo VPS con su propia base de datos.",
        },
      },
      flows: [
        { label: "Herramientas de gestión", nodes: ["team", "front", "api", "db"] },
        { label: "Chatbot y automatizaciones", nodes: ["client", "wa", "n8n"] },
      ],
      note: "Todo corre en contenedores Docker en un VPS gestionado con Easypanel, con producción y pruebas separadas.",
    },
  },
  {
    id: "iris",
    name: "IRIS",
    year: "2026",
    badge: "Proyecto en equipo · Mención honorífica · InnoSocial Málaga",
    summary:
      "Plataforma educativa para trabajar la prevención de la violencia de género con adolescentes. El núcleo es un simulador de chat con IA donde se practican conversaciones y se aprende a detectar señales que suelen pasar desapercibidas.",
    highlights: [
      "La IA responde con Groq y, si falla o tarda, entra de respaldo un Ollama en un servidor del instituto al que se llega por un túnel de Cloudflare.",
      "Consejero, simulador con tres niveles de dificultad y banderas rojas que explican cada táctica de control.",
      "Versión web en Angular y app Android en Kotlin con Jetpack Compose, las dos sobre el mismo backend.",
    ],
    stack: ["Angular", "TypeScript", "Tailwind", "Node.js", "Firebase", "Groq", "Ollama", "Kotlin"],
    role: "Sobre todo la parte web (Angular, TypeScript y Firebase)",
    links: [
      { label: "Ver demo", href: "https://www.irisapp.es/", primary: true },
      { label: "Código web", href: "https://github.com/javana24/Iris" },
      { label: "Backend", href: "https://github.com/javana24/iris-node" },
      { label: "App Android", href: "https://github.com/javana24/IRISAPPMOVIL" },
    ],
    architecture: {
      nodes: {
        web: {
          label: "Web",
          sub: "Angular + Firebase",
          detail: "La plataforma: simulador, Dojo de Defensa y avisos de ayuda real (016 / 112). Firebase guarda las cuentas y el progreso.",
        },
        app: {
          label: "App Android",
          sub: "Kotlin + Compose",
          detail: "App nativa que usa exactamente el mismo backend que la web.",
        },
        api: {
          label: "iris-node",
          sub: "Backend en Vercel",
          detail: "Backend serverless con el chat y el informe de entrenamiento. Detecta banderas rojas, limita peticiones por IP y tiene tests.",
        },
        groq: {
          label: "Groq",
          sub: "IA principal",
          detail: "Responde por defecto: rápido y sin coste para un proyecto educativo.",
        },
        cf: {
          label: "Cloudflare Tunnel",
          sub: "Acceso seguro",
          detail: "Expone el servidor del instituto a internet sin abrir puertos.",
        },
        ollama: {
          label: "Ollama",
          sub: "Servidor del instituto",
          detail: "Llama 3.1 corriendo en local en el servidor del instituto. Entra de respaldo si Groq falla o tarda.",
        },
      },
      flows: [
        { label: "Conversación en el simulador", nodes: ["web", "api", "groq"] },
        { label: "La app usa el mismo backend", nodes: ["app", "api"] },
        { label: "Respaldo si Groq falla", nodes: ["api", "cf", "ollama"] },
      ],
      note: "El orden de los proveedores de IA se cambia con una variable de entorno, sin tocar código.",
    },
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
    architecture: {
      nodes: {
        corpus: {
          label: "Textos",
          sub: "Farmacología",
          detail: "Textos especializados de farmacología como materia prima.",
        },
        scripts: {
          label: "Scripts",
          sub: "Python",
          detail: "Extracción y limpieza de los textos para montar los datasets de entrenamiento.",
        },
        lora: {
          label: "LoRA",
          sub: "Llama3-Med42",
          detail: "Ajuste fino del modelo con LoRA usando Hugging Face, sin reentrenarlo entero.",
        },
        evaluation: {
          label: "Evaluación",
          sub: "BLEU · chrF · COMET",
          detail: "Métricas automáticas para comparar las traducciones con referencias humanas.",
        },
        audio: {
          label: "Audio",
          sub: "En directo",
          detail: "Voz en inglés, italiano, alemán, chino o árabe.",
        },
        whisper: {
          label: "Whisper",
          sub: "Transcripción",
          detail: "Convierte la voz en texto en tiempo real.",
        },
        translate: {
          label: "Traducción",
          sub: "Tiempo real",
          detail: "El texto transcrito se traduce al momento.",
        },
      },
      flows: [
        { label: "Traducción especializada", nodes: ["corpus", "scripts", "lora", "evaluation"] },
        { label: "Proyecto VIP", nodes: ["audio", "whisper", "translate"] },
      ],
    },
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
      { label: "Código", href: "https://github.com/albertoomaldonadoo/TRIPMATEAI-WEB-FB", primary: true },
    ],
    architecture: {
      nodes: {
        web: {
          label: "Web",
          sub: "Angular",
          detail: "Pantallas y flujos de la app de viajes.",
        },
        firebase: {
          label: "Firebase",
          sub: "Login y datos",
          detail: "Autenticación y datos de la web.",
        },
        api: {
          label: "API REST",
          sub: "Node.js + Express",
          detail: "Servicio del equipo con autenticación, validación y documentación.",
        },
        db: {
          label: "PostgreSQL",
          sub: "Base de datos",
          detail: "Datos del servicio.",
        },
      },
      flows: [
        { label: "Web", nodes: ["web", "firebase"] },
        { label: "Servicio", nodes: ["web", "api", "db"] },
      ],
    },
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
    items: ["Groq", "Ollama", "Hugging Face", "LoRA", "Whisper"],
  },
] as const;

export type ChatLink = { label: string; href: string };

export type ChatAnswer = {
  text: string;
  links?: readonly ChatLink[];
};

export type ChatTopic = {
  id: string;
  question: string;
  keywords: readonly string[];
  answer: ChatAnswer;
};

export const chat = {
  greeting:
    "¡Hola! Soy el asistente del portfolio de Javi. Respondo con lo que él me ha contado. ¿Qué quieres saber?",
  fallback: {
    text: "Eso no lo tengo apuntado. Mejor pregúntaselo a Javi directamente, que contesta rápido.",
    links: [
      { label: "Escribir un email", href: site.links.email },
      { label: "LinkedIn", href: site.links.linkedin },
    ],
  },
  topics: [
    {
      id: "work",
      question: "¿A qué te dedicas?",
      keywords: ["dedicas", "trabajo", "trabajas", "empresa", "haces", "puesto", "cargo", "quien eres", "quién eres"],
      answer: {
        text: "Desde octubre de 2026 llevo la informática de Servicios Empresariales Direct Marketing, en Málaga. Desarrollo herramientas de gestión a medida (fichajes, un sistema para un parking, dashboards), monto automatizaciones y chatbots, y me encargo de los servidores.",
      },
    },
    {
      id: "n8n",
      question: "¿Qué has hecho con n8n y WhatsApp?",
      keywords: ["n8n", "automat", "whatsapp", "chatbot", "bot", "ycloud", "plantilla"],
      answer: {
        text: "Tengo n8n en un VPS propio y lo uso para automatizar tareas de la empresa. También monté un chatbot de WhatsApp con la API oficial y plantillas de mensajes, en modo coexistencia: la app y la API funcionan a la vez en el mismo número.",
      },
    },
    {
      id: "systems",
      question: "¿Qué haces en la parte de sistemas?",
      keywords: ["sistemas", "servidor", "vps", "docker", "easypanel", "correo", "hosting", "dominio", "infraestructura"],
      answer: {
        text: "Me encargo de los servidores, el hosting, los dominios y el correo. Estoy migrando la infraestructura a un VPS propio donde todo corre en contenedores Docker gestionados con Easypanel, con producción y pruebas separadas.",
      },
    },
    {
      id: "stack",
      question: "¿Con qué tecnologías trabajas?",
      keywords: ["stack", "tecnolog", "lenguaje", "framework", "angular", "node", "postgres", "kotlin", "python"],
      answer: {
        text: "Sobre todo Angular y TypeScript en el front, Node.js y PostgreSQL en el back, n8n y Docker para automatizar y desplegar, y Kotlin para Android. En IA he trabajado con Groq, Ollama, Hugging Face y Whisper.",
      },
    },
    {
      id: "iris",
      question: "Háblame de IRIS",
      keywords: ["iris", "violencia", "simulador", "innosocial"],
      answer: {
        text: "IRIS es una plataforma educativa con un simulador de chat con IA para que adolescentes aprendan a detectar señales de violencia de género. Responde Groq y, de respaldo, un Ollama en el servidor del instituto. Se llevó una mención honorífica en InnoSocial Málaga 2026.",
        links: [{ label: "Probar IRIS", href: "https://www.irisapp.es/" }],
      },
    },
    {
      id: "iuitlm",
      question: "¿Qué hiciste en IUITLM?",
      keywords: ["iuitlm", "practicas", "prácticas", "lora", "whisper", "traduc", "ia", "inteligencia"],
      answer: {
        text: "Hice prácticas en IA aplicada a la traducción. Preparé con scripts los datasets, entrené modelos con LoRA para textos de farmacología y los evalué con BLEU, chrF y COMET. También montamos un transcriptor y traductor en tiempo real con Whisper.",
      },
    },
    {
      id: "contact",
      question: "¿Cómo te contacto?",
      keywords: ["contact", "email", "correo electr", "mail", "linkedin", "hablar", "escribir"],
      answer: {
        text: "Lo más rápido es por email o por LinkedIn.",
        links: [
          { label: site.email, href: site.links.email },
          { label: "LinkedIn", href: site.links.linkedin },
        ],
      },
    },
  ] as readonly ChatTopic[],
};
