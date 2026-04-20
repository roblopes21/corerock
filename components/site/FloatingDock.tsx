"use client";

import { getChatbotCopy } from "@/lib/chatbot-copy";
import type { Locale } from "@/lib/i18n";
import { getWhatsAppHref } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type Msg = { role: "user" | "assistant"; text: string };

export function FloatingDock({ locale }: { locale: Locale }) {
  const wa = getWhatsAppHref(locale);
  const t = getChatbotCopy(locale);
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([{ role: "assistant", text: t.welcome }]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs, open]);

  function send() {
    const text = input.trim();
    if (!text) return;
    setInput("");
    setMsgs((m) => [...m, { role: "user", text }]);
    window.setTimeout(() => {
      setMsgs((m) => [...m, { role: "assistant", text: t.autoReply }]);
    }, 450);
  }

  return (
    <>
      <div
        className={cn(
          "pointer-events-none fixed inset-x-0 bottom-0 z-[200] flex justify-end p-4 pb-[max(1rem,env(safe-area-inset-bottom))] md:p-6",
        )}
      >
        <div className="pointer-events-auto flex flex-col items-end gap-3">
          {wa ? (
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              title="WhatsApp"
              className="group flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--border-strong)] bg-[#141416] text-[#25D366] shadow-[0_12px_40px_rgba(0,0,0,0.45)] transition-[transform,box-shadow,border-color] hover:-translate-y-0.5 hover:border-[rgba(200,135,29,0.35)] hover:shadow-[0_16px_48px_rgba(0,0,0,0.55)]"
            >
              <span className="sr-only">WhatsApp</span>
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden>
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
            </a>
          ) : null}

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--border-strong)] bg-[image:var(--gold-gradient)] text-[#0b0b0c] shadow-[0_12px_40px_rgba(0,0,0,0.45)] transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-[0_16px_48px_rgba(0,0,0,0.55)]"
            aria-expanded={open}
            aria-label={t.title}
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          </button>
        </div>
      </div>

      {open ? (
        <div
          className="fixed inset-0 z-[190] bg-black/55 backdrop-blur-[2px] md:bg-black/40"
          role="presentation"
          onClick={() => setOpen(false)}
        />
      ) : null}

      <aside
        className={cn(
          "fixed right-0 top-0 z-[210] flex h-full w-full max-w-md flex-col border-l border-[var(--border-subtle)] bg-[#0b0b0c] shadow-[-12px_0_48px_rgba(0,0,0,0.55)] transition-transform duration-300 ease-out md:rounded-l-[var(--radius-panel)]",
          open
            ? "translate-x-0 pointer-events-auto"
            : "translate-x-full pointer-events-none",
        )}
        aria-hidden={!open}
      >
        <div className="border-b border-[var(--border-subtle)] px-5 py-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--gold-light)]">
                CoreRock
              </p>
              <h2 className="mt-1 font-[family-name:var(--font-sora)] text-lg font-semibold text-[var(--text-primary)]">
                {t.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-[var(--radius-btn)] border border-[var(--border-strong)] px-2.5 py-1 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              ×
            </button>
          </div>
          <p className="mt-3 text-[11px] leading-relaxed text-[var(--text-muted)]">{t.hint}</p>
        </div>

        <div className="min-h-0 flex-1 space-y-3 overflow-y-auto px-5 py-4">
          <div className="flex flex-wrap gap-2">
            {t.quick.map((q) => (
              <Link
                key={q.href}
                href={q.href}
                className="rounded-full border border-[var(--border-strong)] bg-[var(--surface-primary)] px-3 py-1.5 text-[12px] font-medium text-[var(--text-secondary)] transition-colors hover:border-[rgba(200,135,29,0.45)] hover:text-[var(--text-primary)]"
                onClick={() => setOpen(false)}
              >
                {q.label}
              </Link>
            ))}
          </div>

          <div className="space-y-3 pt-2">
            {msgs.map((m, i) => (
              <div
                key={`${i}-${m.role}`}
                className={cn(
                  "max-w-[92%] rounded-2xl px-3.5 py-2.5 text-[14px] leading-relaxed",
                  m.role === "user"
                    ? "ml-auto bg-[var(--surface-secondary)] text-[var(--text-primary)]"
                    : "mr-auto border border-[var(--border-subtle)] bg-[#121214] text-[var(--text-secondary)]",
                )}
              >
                {m.text}
              </div>
            ))}
            <div ref={endRef} />
          </div>
        </div>

        <div className="border-t border-[var(--border-subtle)] p-4">
          <div className="flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && (e.preventDefault(), send())}
              placeholder={t.placeholder}
              className="min-w-0 flex-1 rounded-[var(--radius-input)] border border-[var(--border-strong)] bg-[var(--surface-primary)] px-3 py-2.5 text-[14px] text-[var(--text-primary)] outline-none focus:border-[rgba(200,135,29,0.45)]"
            />
            <button
              type="button"
              onClick={send}
              className="shrink-0 rounded-[var(--radius-btn)] bg-[image:var(--gold-gradient)] px-4 py-2.5 text-[13px] font-semibold text-[#0b0b0c]"
            >
              {t.send}
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
