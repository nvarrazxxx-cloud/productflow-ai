import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { HOW_WE_WORK, SITE_CONFIG, WHY_PRODUCTFLOW } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description:
    "ProductFlow.ai — технологический партнёр бизнеса. Инженерный подход к разработке цифровых систем, AI и автоматизации.",
};

export default function AboutPage() {
  return (
    <PageShell>
      <section className="border-b border-white/10 bg-black py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-xs text-white/45">About ProductFlow.ai</p>
            <h1 className="mt-4 text-4xl font-light tracking-[-0.03em] text-white sm:text-5xl">
              Технологический партнёр бизнеса
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-white/75">
              {SITE_CONFIG.positioning}
            </p>
            <p className="mt-5 text-base leading-relaxed text-white/60">
              Мы фокусируемся на практической инженерии: создаём системы, которые
              легко поддерживать, прозрачно контролировать и безопасно
              масштабировать вместе с ростом компании.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-white/10 bg-[#050506] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <h2 className="text-2xl font-light text-white sm:text-3xl">
            Принципы работы
          </h2>
          <div className="mt-12 grid grid-cols-1 border-t border-white/10 md:grid-cols-2">
            {WHY_PRODUCTFLOW.map((item, idx) => (
              <div
                key={item.title}
                className={`border-b border-white/10 py-10 ${
                  idx % 2 === 0 ? "md:border-r md:pr-12" : "md:pl-12"
                }`}
              >
                <h3 className="text-xl font-normal text-white">{item.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-white/60">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-black py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <h2 className="text-2xl font-light text-white sm:text-3xl">
            Этапы взаимодействия
          </h2>
          <ol className="mt-12 grid grid-cols-1 border-t border-white/10 md:grid-cols-2 lg:grid-cols-4">
            {HOW_WE_WORK.map((step) => (
              <li
                key={step.step}
                className="border-b border-white/10 py-8 md:border-r md:px-6 md:first:pl-0 md:last:border-r-0 lg:border-b-0"
              >
                <span className="font-mono text-xs text-white/40">{step.step}</span>
                <h3 className="mt-4 text-lg font-normal text-white">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/60">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>

          <div className="mt-14 flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-white px-7 py-3.5 text-sm font-medium text-black transition-opacity hover:opacity-90"
            >
              Связаться с нами
            </Link>
            <a
              href={SITE_CONFIG.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-white/75 transition-colors hover:text-white"
            >
              <span>{SITE_CONFIG.telegramHandle}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
