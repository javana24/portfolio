"use client";

import { useId, useState } from "react";
import type { Architecture } from "@/content/site";

type Props = {
  architecture: Architecture;
  defaultOpen?: boolean;
};

export function ArchitectureDiagram({ architecture, defaultOpen = false }: Props) {
  const [open, setOpen] = useState(defaultOpen);
  const firstNode = architecture.flows[0]?.nodes[0] ?? "";
  const [active, setActive] = useState<string>(firstNode);
  const panelId = useId();
  const activeNode = architecture.nodes[active];

  return (
    <div className="mt-8">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls={panelId}
        className="group/btn inline-flex items-center gap-2 text-sm font-semibold text-[var(--sea)] transition-colors hover:text-[var(--ink)]"
      >
        <span
          aria-hidden
          className={`inline-flex h-5 w-5 items-center justify-center rounded-full border border-current text-xs transition-transform duration-300 ${open ? "rotate-45" : ""}`}
        >
          +
        </span>
        {open ? "Ocultar cómo funciona" : "Ver cómo funciona por dentro"}
      </button>

      {open && (
        <div
          id={panelId}
          className="mt-5 rounded-xl border border-[var(--line)] bg-[#fffaf2] p-4 md:p-6"
        >
          <div className="space-y-5">
            {architecture.flows.map((flow) => (
              <div key={flow.label}>
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                  {flow.label}
                </p>
                <ol className="flex flex-col items-stretch gap-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-0">
                  {flow.nodes.map((nodeId, index) => {
                    const node = architecture.nodes[nodeId];
                    if (!node) return null;
                    const isActive = nodeId === active;
                    return (
                      <li key={`${flow.label}-${nodeId}`} className="flex flex-col items-stretch sm:flex-row sm:items-center">
                        {index > 0 && (
                          <span
                            aria-hidden
                            className="flex justify-center py-0.5 text-[var(--coral)] sm:px-2 sm:py-0"
                          >
                            <span className="sm:hidden">↓</span>
                            <span className="hidden sm:inline">→</span>
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() => setActive(nodeId)}
                          onMouseEnter={() => setActive(nodeId)}
                          onFocus={() => setActive(nodeId)}
                          aria-pressed={isActive}
                          className={`rounded-lg border px-3 py-2 text-left transition-all duration-200 ${
                            isActive
                              ? "border-[var(--ink)] bg-[var(--ink)] text-[#f3efe6] shadow-md"
                              : "border-[var(--line)] bg-white/70 text-[var(--ink)] hover:border-[var(--ink)]"
                          }`}
                        >
                          <span className="block text-sm font-semibold leading-tight">
                            {node.label}
                          </span>
                          {node.sub && (
                            <span
                              className={`block text-xs leading-tight ${
                                isActive ? "text-[rgba(243,239,230,0.75)]" : "text-[var(--muted)]"
                              }`}
                            >
                              {node.sub}
                            </span>
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </div>
            ))}
          </div>

          {activeNode && (
            <div
              aria-live="polite"
              className="mt-6 border-l-2 border-[var(--coral)] pl-4"
            >
              <p className="text-sm font-semibold text-[var(--ink)]">
                {activeNode.label}
              </p>
              <p className="mt-1 max-w-2xl text-sm leading-relaxed text-[var(--ink-soft)]">
                {activeNode.detail}
              </p>
            </div>
          )}

          {architecture.note && (
            <p className="mt-5 text-xs leading-relaxed text-[var(--muted)]">
              {architecture.note}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
