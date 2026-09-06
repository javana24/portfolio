"use client";

import { FadeIn } from "@/components/FadeIn";
import { stack } from "@/content/site";

const groups = [
  { title: "Frontend", items: stack.frontend },
  { title: "Móvil", items: stack.mobile },
  { title: "Backend", items: stack.backend },
  { title: "Herramientas", items: stack.tools },
] as const;

export function Stack() {
  return (
    <section id="stack" className="section">
      <div className="shell">
        <FadeIn>
          <h2 className="section-title">Stack</h2>
          <p className="section-lead">
            Lo que más uso día a día en clase y en proyectos.
          </p>
        </FadeIn>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {groups.map((group, index) => (
            <FadeIn key={group.title} delay={index * 0.05}>
              <div className="h-full rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 transition-transform duration-200 hover:-translate-y-0.5">
                <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--sea)]">
                  {group.title}
                </h3>
                <ul className="mt-4 space-y-2">
                  {group.items.map((item) => (
                    <li key={item} className="text-[var(--ink)]">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
