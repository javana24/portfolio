"use client";

import { site } from "@/content/site";

const nav = [
  { href: "#work", label: "Proyectos" },
  { href: "#path", label: "Trayectoria" },
  { href: "#stack", label: "Stack" },
  { href: "#contact", label: "Contacto" },
] as const;

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[rgba(243,239,230,0.78)] backdrop-blur-md">
      <div className="shell flex h-16 items-center justify-between gap-4">
        <a
          href="#top"
          className="font-[family-name:var(--font-display)] text-lg tracking-tight text-[var(--ink)] transition-opacity duration-200 hover:opacity-70"
        >
          {site.name}
        </a>
        <nav className="hidden items-center gap-6 md:flex" aria-label="Principal">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-[var(--ink-soft)] transition-colors duration-200 hover:text-[var(--ink)]"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
