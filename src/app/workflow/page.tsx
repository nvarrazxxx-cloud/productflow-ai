import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { InteractiveWorkflowSection } from "@/components/sections/InteractiveWorkflowSection";
import { WORKFLOW_NODES } from "@/lib/content";

export const metadata: Metadata = {
  title: "Interactive Workflow",
  description:
    "Интерактивная схема работы систем автоматизации и AI-контуров ProductFlow.ai: каналы, логика, CRM-интеграции и контроль.",
};

export default function WorkflowPage() {
  return (
    <PageShell>
      <section className="border-b border-white/10 bg-black py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-xs text-white/45">Architecture</p>
            <h1 className="mt-4 text-4xl font-light tracking-[-0.03em] text-white sm:text-5xl">
              Как устроен рабочий контур автоматизации
            </h1>
            <p className="mt-6 text-base leading-relaxed text-white/65 sm:text-lg">
              Прозрачная архитектура без чёрных ящиков: каждый этап проверяет
              данные, логирует результат и предусматривает безопасную передачу
              оператору.
            </p>
          </div>
        </div>
      </section>

      <InteractiveWorkflowSection showLink={false} />

      <section className="bg-black py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <h2 className="text-2xl font-light text-white sm:text-3xl">
            Спецификация всех этапов
          </h2>
          <div className="mt-12 border-t border-white/10">
            {WORKFLOW_NODES.map((node) => (
              <div
                key={node.id}
                className="grid grid-cols-1 gap-6 border-b border-white/10 py-10 lg:grid-cols-12"
              >
                <div className="lg:col-span-3">
                  <span className="font-mono text-xs text-white/40">
                    STAGE {node.stage}
                  </span>
                  <h3 className="mt-2 text-lg font-medium text-white">
                    {node.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-white/45">
                    {node.protocol}
                  </p>
                </div>
                <div className="lg:col-span-5">
                  <p className="text-sm leading-relaxed text-white/70">
                    {node.description}
                  </p>
                </div>
                <div className="lg:col-span-4 lg:border-l lg:border-white/10 lg:pl-8">
                  <p className="text-xs text-white/40">Надёжность</p>
                  <p className="mt-2 text-sm text-white/75">{node.reliability}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 border border-white/25 px-7 py-3.5 text-sm text-white transition-colors hover:border-white hover:bg-white hover:text-black"
            >
              <span>Спроектировать контур под ваши системы</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
