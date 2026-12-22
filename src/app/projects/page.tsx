import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { REFERENCE_ARCHITECTURES, SITE_CONFIG } from "@/lib/content";

export const metadata: Metadata = {
  title: "Projects & Architectures",
  description:
    "Инженерные архитектуры и типовые схемы внедрений ProductFlow.ai в Telegram, WhatsApp, AI и корпоративной автоматизации.",
};

export default function ProjectsPage() {
  return (
    <PageShell>
      <section className="border-b border-white/10 bg-black py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-xs text-white/45">Projects & Blueprints</p>
            <h1 className="mt-4 text-4xl font-light tracking-[-0.03em] text-white sm:text-5xl">
              Типовые архитектуры внедрений
            </h1>
            <p className="mt-6 text-base leading-relaxed text-white/65 sm:text-lg">
              Мы не публикуем выдуманные кейсы и неподтверждённые метрики. Здесь
              собраны реальные инженерные шаблоны, которые мы адаптируем под
              инфраструктуру и бизнес-процессы заказчика.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#050506] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="border-t border-white/10">
            {REFERENCE_ARCHITECTURES.map((arch) => (
              <article
                key={arch.id}
                className="grid grid-cols-1 gap-8 border-b border-white/10 py-12 lg:grid-cols-12"
              >
                <div className="lg:col-span-4">
                  <p className="text-xs text-white/45">{arch.category}</p>
                  <h2 className="mt-2 text-2xl font-normal text-white">
                    {arch.title}
                  </h2>
                </div>
                <div className="lg:col-span-5">
                  <p className="text-sm leading-relaxed text-white/70">
                    {arch.summary}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {arch.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-white/15 px-3 py-1 font-mono text-xs text-white/65"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="lg:col-span-3 lg:border-l lg:border-white/10 lg:pl-6">
                  <p className="text-xs text-white/40">Схема потоков</p>
                  <ol className="mt-3 space-y-2 text-sm text-white/75">
                    {arch.flow.map((step, i) => (
                      <li key={step} className="flex items-center gap-2.5">
                        <span className="font-mono text-xs text-white/35">
                          0{i + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-14 flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-white px-7 py-3.5 text-sm font-medium text-black transition-opacity hover:opacity-90"
            >
              Запросить разбор вашей задачи
            </Link>
            <a
              href={SITE_CONFIG.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border border-white/20 px-6 py-3.5 text-sm text-white transition-colors hover:border-white"
            >
              <span>Telegram {SITE_CONFIG.telegramHandle}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
