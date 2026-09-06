"use client";

import { FadeIn } from "@/components/FadeIn";
import { experience } from "@/content/site";

export function Experience() {
  return (
    <section id="path" className="section border-y border-[var(--line)] bg-[rgba(231,224,210,0.45)]">
      <div className="shell">
        <FadeIn>
          <h2 className="section-title">Trayectoria</h2>
        </FadeIn>

        <ol className="mt-14 space-y-0">
          {experience.map((item, index) => (
            <FadeIn key={item.id} delay={index * 0.05}>
              <li className="grid gap-4 border-t border-[var(--line)] py-8 md:grid-cols-[11rem_1fr] md:gap-10">
                <p className="text-sm font-medium text-[var(--muted)]">
                  {item.period}
                </p>
                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-2xl tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[var(--sea)]">
                    {item.org}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {item.points.map((point) => (
                      <li
                        key={point}
                        className="max-w-2xl text-[var(--ink-soft)] leading-relaxed"
                      >
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            </FadeIn>
          ))}
        </ol>
      </div>
    </section>
  );
}
