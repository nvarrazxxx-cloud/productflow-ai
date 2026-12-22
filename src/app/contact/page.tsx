import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { ContactForm } from "@/components/sections/ContactForm";
import { SITE_CONFIG } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Свяжитесь с ProductFlow.ai через форму обратной связи или напрямую в Telegram @Productflowai.",
};

export default function ContactPage() {
  return (
    <PageShell>
      <section className="bg-black py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs text-white/45">Contact</p>
              <h1 className="mt-4 text-4xl font-light tracking-[-0.03em] text-white sm:text-5xl">
                Начнём с вашей задачи
              </h1>
              <p className="mt-6 text-base leading-relaxed text-white/65">
                Опишите цели, текущие каналы коммуникации и системы, с которыми
                нужна интеграция. Мы ответим с конкретными вопросами и вариантом
                архитектуры.
              </p>

              <div className="mt-10 space-y-6 border-t border-white/10 pt-8">
                <div>
                  <p className="text-xs text-white/40">Telegram</p>
                  <a
                    href={SITE_CONFIG.telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-2 text-lg text-white transition-opacity hover:opacity-80"
                  >
                    <span>{SITE_CONFIG.telegramHandle}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>

                <div>
                  <p className="text-xs text-white/40">Защита данных</p>
                  <p className="mt-2 text-xs leading-relaxed text-white/55">
                    Данные формы используются исключительно для ответа на ваше
                    обращение и не передаются третьим лицам.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
