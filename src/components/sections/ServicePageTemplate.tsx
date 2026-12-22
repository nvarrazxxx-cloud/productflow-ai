import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { ContactForm } from "@/components/sections/ContactForm";
import { ServiceDetail, SERVICES, SITE_CONFIG } from "@/lib/content";

export function ServicePageTemplate({ service }: { service: ServiceDetail }) {
  const otherServices = SERVICES.filter((item) => item.slug !== service.slug);

  return (
    <PageShell>
      <section className="border-b border-white/10 bg-black py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs text-white/55 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Все направления</span>
          </Link>

          <div className="mt-10 max-w-4xl">
            <p className="font-mono text-xs text-white/40">
              SERVICE {service.index}
            </p>
            <h1 className="mt-4 text-4xl font-light tracking-[-0.03em] text-white sm:text-5xl">
              {service.title}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-white/65">
              {service.description}
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-white/10 bg-[#050506] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
            <div className="border-t border-white/15 pt-6">
              <h2 className="text-xs font-medium text-white/45">Что входит</h2>
              <ul className="mt-6 space-y-4 text-sm leading-relaxed text-white/80">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-white"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-white/15 pt-6">
              <h2 className="text-xs font-medium text-white/45">
                Инженерные стандарты
              </h2>
              <ul className="mt-6 space-y-4 text-sm leading-relaxed text-white/80">
                {service.architectureNotes.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-white/60"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-white/15 pt-6">
              <h2 className="text-xs font-medium text-white/45">
                Типовые сценарии применения
              </h2>
              <ul className="mt-6 space-y-4 text-sm leading-relaxed text-white/80">
                {service.useCases.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-px w-3 shrink-0 bg-white/50"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-white/10 bg-black py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="text-2xl font-light text-white sm:text-3xl">
                Обсудить проект по направлению {service.shortTitle}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-white/60">
                Опишите текущую систему и желаемый результат — мы подготовим
                предложение по архитектуре и этапам реализации.
              </p>
              <a
                href={SITE_CONFIG.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-1.5 text-sm text-white transition-opacity hover:opacity-80"
              >
                <span>Написать в {SITE_CONFIG.telegramHandle}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
            <div className="lg:col-span-7">
              <ContactForm
                defaultTopic={
                  service.slug === "custom-software"
                    ? "Custom Software"
                    : service.title
                }
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#050506] py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="text-xs text-white/40">Другие направления</p>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {otherServices.map((item) => (
              <Link
                key={item.slug}
                href={item.href}
                className="group flex items-center justify-between border border-white/10 px-5 py-4 text-sm text-white/75 transition-colors hover:border-white/30 hover:text-white"
              >
                <span>{item.shortTitle}</span>
                <ArrowUpRight
                  className="h-4 w-4 text-white/40 transition-transform group-hover:translate-x-0.5 group-hover:text-white"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
