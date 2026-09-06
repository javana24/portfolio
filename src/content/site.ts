export const site = {
  name: "Javier Ballesteros",
  fullName: "Javier Ballesteros Martínez",
  role: "Desarrollador de aplicaciones multiplataforma",
  location: "Málaga",
  email: "javibamar06@gmail.com",
  phone: "+34 692 726 336",
  phoneHref: "tel:+34692726336",
  tagline:
    "Me gusta el desarrollo web y móvil, sobre todo cuando el proyecto tiene un uso real.",
  links: {
    github: "https://github.com/javana24",
    linkedin:
      "https://www.linkedin.com/in/javier-ballesteros-mart%C3%ADnez-597116277",
    email: "mailto:javibamar06@gmail.com",
    phone: "tel:+34692726336",
  },
} as const;

export const projects = [
  {
    id: "iris",
    name: "IRIS",
    year: "2026",
    badge: "Proyecto en equipo · Mención honorífica · InnoSocial Málaga",
    summary:
      "Plataforma educativa para trabajar la prevención de la violencia de género con adolescentes. El núcleo es un simulador de chat donde se practican conversaciones y se aprende a detectar señales que suelen pasar desapercibidas.",
    stack: ["Angular 17", "TypeScript", "Tailwind", "Node", "Firebase"],
    role: "Desarrollo en equipo (web + base móvil)",
    links: {
      live: "https://www.irisapp.es/",
      repo: "https://github.com/javana24/Iris",
    },
  },
  {
    id: "tripmate",
    name: "TripMate",
    year: "2025",
    badge: "Proyecto en equipo",
    summary:
      "App de viajes con front en Angular + Firebase y API en Node. Aporté al desarrollo web y al backend del equipo: pantallas, flujos y piezas del servicio.",
    stack: ["Angular", "Firebase", "Node", "TypeScript", "Kotlin"],
    role: "Colaboración front y back",
    links: {
      live: "https://tripmateai-web-fb.vercel.app",
      repo: "https://github.com/albertoomaldonadoo/TRIPMATEAI-WEB-FB",
    },
  },
] as const;

export const experience = [
  {
    id: "uitlm",
    org: "UITLM · Universidad de Málaga",
    period: "2025 — 2026",
    title: "Prácticas en tecnología del lenguaje",
    points: [
      "Pipelines de traducción con adaptación de modelos mediante LoRA (Llama3-Med42).",
      "Evaluación NLP con BLEU, chrF y COMET.",
    ],
  },
  {
    id: "dam",
    org: "CPIFP Alan Turing",
    period: "2024 — 2026",
    title: "DAM · Desarrollo de Aplicaciones Multiplataforma",
    points: [
      "Formación en desarrollo web, móvil y trabajo en equipo con metodologías ágiles.",
      "Proyectos reales desarrollados en el aula.",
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

export const stack = {
  frontend: ["Angular", "TypeScript", "Tailwind", "HTML", "CSS"],
  mobile: ["Kotlin", "Jetpack Compose"],
  backend: ["Node", "Firebase"],
  tools: ["VS Code", "Android Studio", "GitHub", "Jira"],
} as const;
