import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/lib/content";

export function ServicesIndexSection() {
  return (
    <section
      id="services"
      className="border-b border-white/10 bg-[#050506] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-light tracking-[-0.025em] text-white sm:text-4xl">
              Направления разработки
            </h2>
            <p className="mt-4 text-base text-white/60">
              Закрываем ключевые технологические контуры компании — от клиентских
              мессенджеров до внутренней автоматизации и кастомного ПО.
            </p>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm text-white/70 transition-colors hover:text-white"
          >
            <span>Все направления</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-16 border-t border-white/10">
          {SERVICES.map((service) => (
            <Link
              key={service.slug}
              href={service.href}
              className="group grid grid-cols-1 gap-4 border-b border-white/10 py-8 transition-colors hover:bg-white/[0.02] md:grid-cols-12 md:items-baseline md:px-4"
            >
              <span className="font-mono text-xs text-white/35 md:col-span-1">
                {service.index}
              </span>
              <h3 className="text-xl font-normal tracking-tight text-white md:col-span-4">
                {service.title}
              </h3>
              <p className="text-sm leading-relaxed text-white/60 md:col-span-6">
                {service.summary}
              </p>
              <span className="inline-flex items-center justify-start text-white/45 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-white md:col-span-1 md:justify-end">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
