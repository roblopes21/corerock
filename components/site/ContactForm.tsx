"use client";

import { Button } from "@/components/ui/Button";
import type { Locale } from "@/lib/i18n";
import { getContactFormCopy } from "@/lib/locale-ui";
import { useState } from "react";

export function ContactForm({ locale }: { locale: Locale }) {
  const t = getContactFormCopy(locale);
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "err">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    const fd = new FormData(e.currentTarget);
    const payload = {
      fullName: String(fd.get("fullName") ?? ""),
      role: String(fd.get("role") ?? ""),
      company: String(fd.get("company") ?? ""),
      email: String(fd.get("email") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      topic: String(fd.get("topic") ?? ""),
      message: String(fd.get("message") ?? ""),
      locale,
    };
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("fail");
      setStatus("ok");
      e.currentTarget.reset();
    } catch {
      setStatus("err");
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid max-w-[640px] gap-5">
      <div className="grid gap-2">
        <label className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
          {t.fullName}
        </label>
        <input
          name="fullName"
          required
          className="rounded-[var(--radius-input)] border border-[var(--border-strong)] bg-[var(--surface-primary)] px-4 py-3 text-[15px] text-[var(--text-primary)] outline-none transition-[border,box-shadow] focus:border-[rgba(200,135,29,0.55)] focus:shadow-[0_0_0_3px_rgba(200,135,29,0.12)]"
        />
      </div>
      <div className="grid gap-2">
        <label className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
          {t.role}
        </label>
        <input
          name="role"
          required
          className="rounded-[var(--radius-input)] border border-[var(--border-strong)] bg-[var(--surface-primary)] px-4 py-3 text-[15px] text-[var(--text-primary)] outline-none transition-[border,box-shadow] focus:border-[rgba(200,135,29,0.55)] focus:shadow-[0_0_0_3px_rgba(200,135,29,0.12)]"
        />
      </div>
      <div className="grid gap-2">
        <label className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
          {t.company}
        </label>
        <input
          name="company"
          required
          className="rounded-[var(--radius-input)] border border-[var(--border-strong)] bg-[var(--surface-primary)] px-4 py-3 text-[15px] text-[var(--text-primary)] outline-none transition-[border,box-shadow] focus:border-[rgba(200,135,29,0.55)] focus:shadow-[0_0_0_3px_rgba(200,135,29,0.12)]"
        />
      </div>
      <div className="grid gap-2">
        <label className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
          {t.email}
        </label>
        <input
          name="email"
          type="email"
          required
          className="rounded-[var(--radius-input)] border border-[var(--border-strong)] bg-[var(--surface-primary)] px-4 py-3 text-[15px] text-[var(--text-primary)] outline-none transition-[border,box-shadow] focus:border-[rgba(200,135,29,0.55)] focus:shadow-[0_0_0_3px_rgba(200,135,29,0.12)]"
        />
      </div>
      <div className="grid gap-2">
        <label className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
          {t.phone}
        </label>
        <input
          name="phone"
          required
          className="rounded-[var(--radius-input)] border border-[var(--border-strong)] bg-[var(--surface-primary)] px-4 py-3 text-[15px] text-[var(--text-primary)] outline-none transition-[border,box-shadow] focus:border-[rgba(200,135,29,0.55)] focus:shadow-[0_0_0_3px_rgba(200,135,29,0.12)]"
        />
      </div>
      <div className="grid gap-2">
        <label className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
          {t.topic}
        </label>
        <select
          name="topic"
          required
          className="rounded-[var(--radius-input)] border border-[var(--border-strong)] bg-[var(--surface-primary)] px-4 py-3 text-[15px] text-[var(--text-primary)] outline-none transition-[border,box-shadow] focus:border-[rgba(200,135,29,0.55)] focus:shadow-[0_0_0_3px_rgba(200,135,29,0.12)]"
        >
          <option value="">{t.select}</option>
          {t.topics.map((topic) => (
            <option key={topic} value={topic}>
              {topic}
            </option>
          ))}
        </select>
      </div>
      <div className="grid gap-2">
        <label className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
          {t.message}
        </label>
        <textarea
          name="message"
          required
          rows={5}
          className="rounded-[var(--radius-input)] border border-[var(--border-strong)] bg-[var(--surface-primary)] px-4 py-3 text-[15px] text-[var(--text-primary)] outline-none transition-[border,box-shadow] focus:border-[rgba(200,135,29,0.55)] focus:shadow-[0_0_0_3px_rgba(200,135,29,0.12)]"
        />
      </div>
      <div>
        <Button type="submit" variant="primary" disabled={status === "loading"}>
          {status === "loading" ? t.sending : t.submit}
        </Button>
      </div>
      {status === "ok" ? (
        <p className="text-sm text-[var(--text-secondary)]">{t.success}</p>
      ) : null}
      {status === "err" ? (
        <p className="text-sm text-[var(--text-secondary)]">{t.error}</p>
      ) : null}
    </form>
  );
}
