"use client";

import { FormEvent, useState } from "react";
import { ArrowUpRight, CheckCircle2, AlertCircle } from "lucide-react";
import { SITE_CONFIG } from "@/lib/content";

const TOPICS = [
  "Telegram Bots & Mini Apps",
  "WhatsApp Automation",
  "AI Solutions",
  "Business Process Automation",
  "Custom Software",
  "API & CRM Integrations",
  "General Inquiry",
];

interface ApiResponse {
  ok: boolean;
  referenceId?: string;
  message?: string;
  error?: string;
  fieldErrors?: Record<string, string>;
}

export function ContactForm({ defaultTopic = "General Inquiry" }: { defaultTopic?: string }) {
  const [startedAt] = useState<number>(() => Date.now());
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [company, setCompany] = useState("");
  const [topic, setTopic] = useState(
    TOPICS.includes(defaultTopic) ? defaultTopic : "General Inquiry"
  );
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot

  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<ApiResponse | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;

    setSubmitting(true);
    setResult(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          contact,
          company,
          topic,
          message,
          website,
          startedAt,
        }),
      });

      const data = (await response.json()) as ApiResponse;
      setResult(data);

      if (response.ok && data.ok) {
        setName("");
        setContact("");
        setCompany("");
        setMessage("");
      }
    } catch {
      setResult({
        ok: false,
        error:
          "Сетевая ошибка при отправке формы. Попробуйте повторить или напишите в Telegram @Productflowai.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {/* Honeypot field hidden from real users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="pf-website">Website</label>
        <input
          id="pf-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="pf-name" className="block text-xs text-white/55">
            Имя *
          </label>
          <input
            id="pf-name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Как к вам обращаться"
            className="mt-2 w-full border-b border-white/20 bg-transparent py-3 text-sm text-white placeholder:text-white/30 focus:border-white focus:outline-none"
          />
          {result?.fieldErrors?.name ? (
            <p className="mt-1.5 text-xs text-red-400">{result.fieldErrors.name}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="pf-contact" className="block text-xs text-white/55">
            Telegram, email или телефон *
          </label>
          <input
            id="pf-contact"
            name="contact"
            type="text"
            required
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            placeholder="@username или email"
            className="mt-2 w-full border-b border-white/20 bg-transparent py-3 text-sm text-white placeholder:text-white/30 focus:border-white focus:outline-none"
          />
          {result?.fieldErrors?.contact ? (
            <p className="mt-1.5 text-xs text-red-400">
              {result.fieldErrors.contact}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="pf-company" className="block text-xs text-white/55">
            Компания (необязательно)
          </label>
          <input
            id="pf-company"
            name="company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Название компании или проекта"
            className="mt-2 w-full border-b border-white/20 bg-transparent py-3 text-sm text-white placeholder:text-white/30 focus:border-white focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="pf-topic" className="block text-xs text-white/55">
            Направление *
          </label>
          <select
            id="pf-topic"
            name="topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="mt-2 w-full border-b border-white/20 bg-black py-3 text-sm text-white focus:border-white focus:outline-none"
          >
            {TOPICS.map((item) => (
              <option key={item} value={item} className="bg-black text-white">
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="pf-message" className="block text-xs text-white/55">
          Опишите задачу *
        </label>
        <textarea
          id="pf-message"
          name="message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Какой процесс нужно автоматизировать или какой продукт создать?"
          className="mt-2 w-full resize-y border-b border-white/20 bg-transparent py-3 text-sm text-white placeholder:text-white/30 focus:border-white focus:outline-none"
        />
        {result?.fieldErrors?.message ? (
          <p className="mt-1.5 text-xs text-red-400">{result.fieldErrors.message}</p>
        ) : null}
      </div>

      {result ? (
        <div
          role="status"
          aria-live="polite"
          className={`flex items-start gap-3 border p-4 text-sm ${
            result.ok
              ? "border-white/25 bg-white/[0.04] text-white"
              : "border-red-500/40 bg-red-950/20 text-red-200"
          }`}
        >
          {result.ok ? (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-white" aria-hidden="true" />
          ) : (
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" aria-hidden="true" />
          )}
          <div>
            <p>{result.ok ? result.message : result.error}</p>
            {result.ok && result.referenceId ? (
              <p className="mt-1 font-mono text-xs text-white/60">
                Reference ID: {result.referenceId}
              </p>
            ) : null}
          </div>
        </div>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center bg-white px-7 py-3.5 text-sm font-medium text-black transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {submitting ? "Отправка..." : "Отправить запрос"}
        </button>

        <a
          href={SITE_CONFIG.telegramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs text-white/60 transition-colors hover:text-white"
        >
          <span>Или написать напрямую в {SITE_CONFIG.telegramHandle}</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </form>
  );
}
