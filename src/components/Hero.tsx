"use client";

import { FadeIn } from "@/components/FadeIn";
import { site } from "@/content/site";

export function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[calc(100svh-4rem)] overflow-hidden"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, rgba(31,79,91,0.18) 0%, transparent 42%), linear-gradient(180deg, transparent 55%, rgba(231,224,210,0.9) 100%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-16 h-[28rem] w-[28rem] rounded-full opacity-40 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(196,92,62,0.35) 0%, transparent 70%)",
        }}
      />

      <div className="shell relative flex min-h-[calc(100svh-4rem)] flex-col justify-end pb-20 pt-24 md:justify-center md:pb-28 md:pt-16">
        <FadeIn>
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.18em] text-[var(--sea)]">
            {site.kicker}
          </p>
        </FadeIn>

        <FadeIn delay={0.08}>
          <h1 className="max-w-4xl font-[family-name:var(--font-display)] text-[clamp(3.25rem,10vw,6.5rem)] leading-[0.92] tracking-[-0.03em] text-[var(--ink)]">
            {site.name}
          </h1>
        </FadeIn>

        <FadeIn delay={0.12}>
          <p className="mt-5 text-base font-medium text-[var(--ink)] md:text-lg">
            {site.role}
          </p>
        </FadeIn>

        <FadeIn delay={0.16}>
          <p className="mt-3 max-w-xl text-lg leading-relaxed text-[var(--ink-soft)] md:text-xl">
            {site.tagline}
          </p>
        </FadeIn>

        <FadeIn delay={0.24}>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a href="#work" className="btn-primary px-5 py-3 text-sm">
              Ver proyectos
            </a>
            <a href={site.links.email} className="btn-secondary px-5 py-3 text-sm">
              Escríbeme
            </a>
            <a
              href={site.links.cv}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary px-5 py-3 text-sm"
            >
              Descargar CV
            </a>
            <a
              href={site.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary px-5 py-3 text-sm"
            >
              GitHub
            </a>
            <a
              href={site.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary px-5 py-3 text-sm"
            >
              LinkedIn
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
