"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { chat, site, type ChatAnswer, type ChatTopic } from "@/content/site";

type Message = {
  id: number;
  from: "bot" | "user";
  text: string;
  links?: ChatAnswer["links"];
};

const normalize = (value: string) =>
  value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

function findAnswer(input: string): ChatAnswer {
  const text = normalize(input);
  const words = new Set(text.split(/[^a-z0-9]+/).filter(Boolean));
  let best: ChatTopic | null = null;
  let bestScore = 0;

  for (const topic of chat.topics) {
    let score = 0;
    for (const raw of topic.keywords) {
      // Las palabras con "~" son genéricas y pesan menos que las concretas.
      const weak = raw.startsWith("~");
      const keyword = normalize(weak ? raw.slice(1) : raw);
      const hit = keyword.length <= 3 ? words.has(keyword) : text.includes(keyword);
      if (hit) score += weak ? 0.5 : 1;
    }
    if (score > bestScore) {
      best = topic;
      bestScore = score;
    }
  }

  return best ? best.answer : chat.fallback;
}

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: 0, from: "bot", text: chat.greeting },
  ]);
  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState("");
  const [asked, setAsked] = useState<string[]>([]);
  const nextId = useRef(1);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const ask = (question: string, answer?: ChatAnswer) => {
    if (typing) return;
    const reply = answer ?? findAnswer(question);
    setMessages((prev) => [...prev, { id: nextId.current++, from: "user", text: question }]);
    setTyping(true);
    window.setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { id: nextId.current++, from: "bot", text: reply.text, links: reply.links },
      ]);
      setTyping(false);
    }, 650);
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const value = draft.trim();
    if (!value) return;
    setDraft("");
    ask(value);
  };

  const suggestions = chat.topics.filter((topic) => !asked.includes(topic.id)).slice(0, 4);

  return (
    <>
      {open && (
        <div
          role="dialog"
          aria-label="Chat con el asistente del portfolio"
          className="fixed inset-x-3 bottom-24 z-50 flex max-h-[min(34rem,calc(100svh-8rem))] flex-col overflow-hidden rounded-2xl border border-[var(--line)] bg-[#fffaf2] shadow-[0_24px_60px_rgba(20,33,43,0.25)] sm:inset-x-auto sm:right-6 sm:w-[23rem]"
        >
          <div className="flex items-center gap-3 bg-[var(--ink)] px-4 py-3 text-[#f3efe6]">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--coral)] font-[family-name:var(--font-display)] text-sm font-semibold">
              {site.initials}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">Pregúntale a Javi</p>
              <p className="text-xs text-[rgba(243,239,230,0.7)]">
                {typing ? "escribiendo…" : "Respuestas automáticas"}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Cerrar chat"
              className="rounded-md px-2 py-1 text-lg leading-none text-[rgba(243,239,230,0.8)] transition-colors hover:text-white"
            >
              ×
            </button>
          </div>

          <div
            ref={listRef}
            className="flex-1 space-y-2 overflow-y-auto px-3 py-4"
            style={{
              background:
                "linear-gradient(180deg, rgba(231,224,210,0.45), rgba(243,239,230,0.6))",
            }}
          >
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.from === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm leading-relaxed shadow-sm ${
                    message.from === "user"
                      ? "rounded-br-md bg-[var(--sea)] text-white"
                      : "rounded-bl-md bg-white text-[var(--ink)]"
                  }`}
                >
                  <p>{message.text}</p>
                  {message.links && message.links.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-2">
                      {message.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                          rel="noopener noreferrer"
                          className="rounded-md border border-[var(--line)] px-2 py-1 text-xs font-semibold text-[var(--coral)] transition-colors hover:border-[var(--coral)]"
                        >
                          {link.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex justify-start" aria-hidden>
                <div className="flex gap-1 rounded-2xl rounded-bl-md bg-white px-3 py-3 shadow-sm">
                  {[0, 1, 2].map((dot) => (
                    <span
                      key={dot}
                      className="h-1.5 w-1.5 animate-bounce rounded-full bg-[var(--muted)]"
                      style={{ animationDelay: `${dot * 120}ms` }}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {suggestions.length > 0 && (
            <div className="flex gap-2 overflow-x-auto border-t border-[var(--line)] px-3 py-2">
              {suggestions.map((topic) => (
                <button
                  key={topic.id}
                  type="button"
                  disabled={typing}
                  onClick={() => {
                    setAsked((prev) => [...prev, topic.id]);
                    ask(topic.question, topic.answer);
                  }}
                  className="shrink-0 rounded-full border border-[var(--line)] bg-white px-3 py-1.5 text-xs font-medium text-[var(--ink-soft)] transition-colors hover:border-[var(--ink)] hover:text-[var(--ink)] disabled:opacity-50"
                >
                  {topic.question}
                </button>
              ))}
            </div>
          )}

          <form onSubmit={onSubmit} className="flex gap-2 border-t border-[var(--line)] p-3">
            <label htmlFor="chat-input" className="sr-only">
              Escribe tu pregunta
            </label>
            <input
              id="chat-input"
              ref={inputRef}
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Escribe una pregunta…"
              autoComplete="off"
              className="min-w-0 flex-1 rounded-lg border border-[var(--line)] bg-white px-3 py-2 text-sm text-[var(--ink)] outline-none transition-colors focus:border-[var(--sea)]"
            />
            <button
              type="submit"
              disabled={!draft.trim() || typing}
              className="btn-primary px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-50"
            >
              Enviar
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? "Cerrar chat" : "Abrir chat con preguntas sobre Javi"}
        aria-expanded={open}
        className="fixed bottom-5 right-5 z-50 flex h-14 items-center gap-2 rounded-full bg-[var(--coral)] px-5 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(196,92,62,0.4)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[var(--coral-deep)] sm:right-6"
      >
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {open ? (
            <path d="M18 6 6 18M6 6l12 12" />
          ) : (
            <path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.6 8.6 0 0 1-3.8-.9L3 20l1.1-4.6A8.4 8.4 0 1 1 21 11.5Z" />
          )}
        </svg>
        <span className="hidden sm:inline">{open ? "Cerrar" : "Pregúntame"}</span>
      </button>
    </>
  );
}
