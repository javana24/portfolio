"use client";

import { FadeIn } from "@/components/FadeIn";
import { site } from "@/content/site";

export function Contact() {
  return (
    <section id="contact" className="section pb-24">
      <div className="shell">
        <FadeIn>
          <div className="overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--ink)] px-6 py-12 text-[#f3efe6] shadow-[var(--shadow)] md:px-12 md:py-16">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[rgba(243,239,230,0.7)]">
              Contacto
            </p>
            <h2 className="mt-3 max-w-2xl font-[family-name:var(--font-display)] text-4xl leading-tight tracking-tight md:text-5xl">
              ¿Hablamos? Escríbeme.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[rgba(243,239,230,0.75)]">
              Respondo por email o por LinkedIn.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={site.links.email} className="btn-primary px-5 py-3 text-sm">
                {site.email}
              </a>
              <a
                href={site.links.cv}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost-dark px-5 py-3 text-sm"
              >
                Descargar CV
              </a>
              <a
                href={site.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost-dark px-5 py-3 text-sm"
              >
                LinkedIn
              </a>
              <a
                href={site.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost-dark px-5 py-3 text-sm"
              >
                GitHub
              </a>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
