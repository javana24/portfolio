# Portfolio · Javier Ballesteros

Portfolio personal: trabajo actual, proyectos, trayectoria y stack.

**Web:** https://portfolio-one-zeta-lp42omy1fb.vercel.app

## Qué tiene

- Proyectos con un esquema interactivo de cómo funciona cada uno por dentro.
- Chat "Pregúntame" con respuestas automáticas sobre mi trabajo.
- Captura en vivo de la demo de IRIS, regenerada como mucho una vez por semana.
- Imagen para compartir en redes generada con `next/og` y metadatos para buscadores.

## Stack

Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 4 y Framer Motion. Desplegado en Vercel.

## Estructura

- `src/content/site.ts`: todo el contenido (textos, proyectos, esquemas y respuestas del chat).
- `src/components/`: secciones de la página, el esquema interactivo y el chat.
- `src/app/`: layout, metadatos, icono, imagen para compartir y la ruta de capturas.

## En local

```bash
npm install
npm run dev
```
