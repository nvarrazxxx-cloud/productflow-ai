import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { SERVICES } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Направления ProductFlow.ai: Telegram Bots & Mini Apps, WhatsApp Automation, AI Solutions, Business Process Automation, Custom Software и API/CRM Integrations.",
};

export default function ServicesPage() {
  return (
    <PageShell>
      <section className="border-b border-white/10 bg-black py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-xs text-white/45">Services</p>
            <h1 className="mt-4 text-4xl font-light tracking-[-0.03em] text-white sm:text-5xl">
              Технологические направления
            </h1>
            <p className="mt-6 text-base leading-relaxed text-white/65 sm:text-lg">
              Создаём цифровые продукты, автоматизируем обработку обращений и
              связываем бизнес-системы через надёжные API.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#050506] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="border-t border-white/10">
            {SERVICES.map((service) => (
              <article
                key={service.slug}
                className="grid grid-cols-1 gap-8 border-b border-white/10 py-12 lg:grid-cols-12"
              >
                <div className="lg:col-span-4">
                  <span className="font-mono text-xs text-white/35">
                    {service.index}
                  </span>
                  <h2 className="mt-3 text-2xl font-normal text-white">
                    {service.title}
                  </h2>
                  <Link
                    href={service.href}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm text-white/75 transition-colors hover:text-white"
                  >
                    <span>Подробнее о направлении</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>

                <div className="lg:col-span-8">
                  <p className="text-base leading-relaxed text-white/70">
                    {service.description}
                  </p>
                  <ul className="mt-6 grid grid-cols-1 gap-3 border-t border-white/10 pt-6 sm:grid-cols-2">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-white/65"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-white/60"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
