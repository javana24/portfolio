"use client";

import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { FadeIn } from "@/components/FadeIn";
import { projects } from "@/content/site";

export function Projects() {
  return (
    <section id="work" className="section">
      <div className="shell">
        <FadeIn>
          <h2 className="section-title">Proyectos</h2>
          <p className="section-lead">
            Lo que hago en mi trabajo actual, el proyecto que más me define y lo que aprendí en IUITLM.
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

                {project.image && (
                  <div className="mt-6 overflow-hidden rounded-xl border border-[var(--line)] bg-white shadow-sm">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={project.image.src}
                      alt={project.image.alt}
                      width={project.image.width}
                      height={project.image.height}
                      loading="lazy"
                      className="block h-auto w-full"
                      onError={(event) => {
                        const wrapper = event.currentTarget.parentElement;
                        if (wrapper) wrapper.style.display = "none";
                      }}
                    />
                  </div>
                )}

                <p className="mt-5 max-w-3xl text-base leading-relaxed text-[var(--ink-soft)] md:text-lg">
                  {project.summary}
                </p>

                {project.highlights && project.highlights.length > 0 && (
                  <ul className="mt-5 max-w-3xl space-y-2">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="relative pl-5 text-[var(--ink-soft)] leading-relaxed before:absolute before:left-0 before:top-[0.7em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-[var(--coral)]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                )}

                <p className="mt-5 text-sm font-medium text-[var(--ink)]">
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

                {project.architecture && (
                  <ArchitectureDiagram
                    architecture={project.architecture}
                    defaultOpen={index === 0}
                  />
                )}

                {project.links.length > 0 ? (
                  <div className="mt-8 flex flex-wrap gap-3">
                    {project.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${link.primary ? "btn-primary" : "btn-secondary"} px-4 py-2.5 text-sm`}
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                ) : (
                  project.note && (
                    <p className="mt-8 inline-flex items-center gap-2 rounded-md border border-dashed border-[var(--line)] px-3 py-2 text-xs font-medium uppercase tracking-[0.12em] text-[var(--muted)]">
                      {project.note}
                    </p>
                  )
                )}
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
