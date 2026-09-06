"use client";

import { FadeIn } from "@/components/FadeIn";
import { projects } from "@/content/site";

export function Projects() {
  return (
    <section id="work" className="section">
      <div className="shell">
        <FadeIn>
          <h2 className="section-title">Proyectos</h2>
          <p className="section-lead">
            Iris es el proyecto que más me define. TripMate lo hice en equipo.
          </p>
        </FadeIn>

        <div className="mt-14 space-y-10">
          {projects.map((project, index) => (
            <FadeIn key={project.id} delay={index * 0.06}>
              <article className="group relative overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-[var(--shadow)] transition-transform duration-300 hover:-translate-y-1 md:p-10">
                <div
                  aria-hidden
                  className="absolute inset-y-0 left-0 w-1 bg-[var(--coral)] opacity-80 transition-all duration-300 group-hover:w-1.5"
                />
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--sea)]">
                      {project.badge}
                    </p>
                    <h3 className="mt-2 font-[family-name:var(--font-display)] text-3xl tracking-tight md:text-4xl">
                      {project.name}
                    </h3>
                  </div>
                  <span className="text-sm text-[var(--muted)]">{project.year}</span>
                </div>

                <p className="mt-5 max-w-3xl text-base leading-relaxed text-[var(--ink-soft)] md:text-lg">
                  {project.summary}
                </p>

                <p className="mt-4 text-sm font-medium text-[var(--ink)]">
                  {project.role}
                </p>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md border border-[var(--line)] bg-[#fffaf2] px-2.5 py-1 text-xs text-[var(--ink-soft)]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={project.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary px-4 py-2.5 text-sm"
                  >
                    Ver demo
                  </a>
                  <a
                    href={project.links.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary px-4 py-2.5 text-sm"
                  >
                    Código
                  </a>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
