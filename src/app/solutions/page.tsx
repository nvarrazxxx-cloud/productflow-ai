import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { SolutionsSection } from "@/components/sections/SolutionsSection";
import { SOLUTIONS } from "@/lib/content";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Прикладные технологические решения ProductFlow.ai для обработки обращений, AI-поддержки и синхронизации корпоративных систем.",
};

export default function SolutionsPage() {
  return (
    <PageShell>
      <section className="border-b border-white/10 bg-black py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-xs text-white/45">Solutions</p>
            <h1 className="mt-4 text-4xl font-light tracking-[-0.03em] text-white sm:text-5xl">
              Решения под конкретные узлы бизнеса
            </h1>
            <p className="mt-6 text-base leading-relaxed text-white/65 sm:text-lg">
              Комбинируем мессенджеры, API-шлюзы и прикладной AI так, чтобы
              команда работала быстрее и без потери данных между системами.
            </p>
          </div>
        </div>
      </section>

      <SolutionsSection />

      <section className="bg-[#050506] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <h2 className="text-2xl font-light text-white sm:text-3xl">
            Полный обзор сценариев
          </h2>
          <div className="mt-12 border-t border-white/10">
            {SOLUTIONS.map((sol) => (
              <div
                key={sol.id}
                className="grid grid-cols-1 gap-8 border-b border-white/10 py-10 lg:grid-cols-12"
              >
                <div className="lg:col-span-4">
                  <h3 className="text-xl font-normal text-white">{sol.title}</h3>
                </div>
                <div className="space-y-4 lg:col-span-5">
                  <p className="text-sm text-white/55">{sol.challenge}</p>
                  <p className="text-sm leading-relaxed text-white/85">
                    {sol.approach}
                  </p>
                </div>
                <div className="lg:col-span-3 lg:border-l lg:border-white/10 lg:pl-6">
                  <ul className="space-y-2 text-xs text-white/65">
                    {sol.components.map((comp) => (
                      <li key={comp}>{comp}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-white px-7 py-3.5 text-sm font-medium text-black transition-opacity hover:opacity-90"
            >
              <span>Обсудить решение для вашей компании</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
