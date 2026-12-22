import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { IntroGate } from "@/components/neural/IntroGate";
import { PageShell } from "@/components/layout/PageShell";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServicesIndexSection } from "@/components/sections/ServicesIndexSection";
import { SolutionsSection } from "@/components/sections/SolutionsSection";
import { InteractiveWorkflowSection } from "@/components/sections/InteractiveWorkflowSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactForm } from "@/components/sections/ContactForm";
import {
  HOW_WE_WORK,
  REFERENCE_ARCHITECTURES,
  SITE_CONFIG,
  WHY_PRODUCTFLOW,
} from "@/lib/content";

export default function HomePage() {
  return (
    <>
      <IntroGate />
      <PageShell>
        {/* Hero */}
        <HeroSection />

        {/* About */}
        <section id="about" className="border-b border-white/10 bg-black py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <h2 className="text-3xl font-light tracking-[-0.025em] text-white sm:text-4xl">
                  О ProductFlow.ai
                </h2>
              </div>
              <div className="border-t border-white/10 pt-8 lg:col-span-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
                <p className="text-xl font-light leading-relaxed text-white sm:text-2xl">
                  {SITE_CONFIG.positioning}
                </p>
                <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/60">
                  Мы работаем как инженерная команда на стороне бизнеса: объединяем
                  мессенджеры, CRM, внутренние базы данных и прикладные AI-модели в
                  единую рабочую инфраструктуру. Без лишнего визуального шума,
                  закрытых платформ и декоративных решений.
                </p>
                <div className="mt-8">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-1.5 text-sm text-white/80 transition-colors hover:text-white"
                  >
                    <span>Принципы и подход команды</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services */}
        <ServicesIndexSection />

        {/* Solutions */}
        <SolutionsSection />

        {/* Interactive Workflow */}
        <InteractiveWorkflowSection />

        {/* How We Work */}
        <section
          id="how-we-work"
          className="border-b border-white/10 bg-black py-24 lg:py-32"
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-light tracking-[-0.025em] text-white sm:text-4xl">
                Как мы работаем
              </h2>
              <p className="mt-4 text-base text-white/60">
                Последовательный инженерный процесс от фиксации бизнес-задачи до
                запуска в production.
              </p>
            </div>

            <ol className="mt-16 grid grid-cols-1 border-t border-white/10 md:grid-cols-2 lg:grid-cols-4">
              {HOW_WE_WORK.map((item) => (
                <li
                  key={item.step}
                  className="border-b border-white/10 py-8 md:border-r md:px-6 md:first:pl-0 md:last:border-r-0 lg:border-b-0"
                >
                  <span className="font-mono text-xs text-white/40">{item.step}</span>
                  <h3 className="mt-4 text-lg font-normal text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/60">
                    {item.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Projects / Reference Architectures */}
        <section
          id="projects"
          className="border-b border-white/10 bg-[#050506] py-24 lg:py-32"
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <h2 className="text-3xl font-light tracking-[-0.025em] text-white sm:text-4xl">
                  Архитектуры и типовые внедрения
                </h2>
                <p className="mt-4 text-base text-white/60">
                  Ниже представлены базовые инженерные схемы, на которых мы строим
                  решения для клиентов. Мы не публикуем выдуманные логотипы и
                  неподтверждённые цифры — детали реальных внедрений обсуждаем под
                  конкретную задачу.
                </p>
              </div>
              <Link
                href="/projects"
                className="inline-flex items-center gap-1.5 text-sm text-white/70 transition-colors hover:text-white"
              >
                <span>Все архитектуры</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-16 border-t border-white/10">
              {REFERENCE_ARCHITECTURES.map((arch) => (
                <article
                  key={arch.id}
                  className="grid grid-cols-1 gap-6 border-b border-white/10 py-10 lg:grid-cols-12"
                >
                  <div className="lg:col-span-4">
                    <p className="text-xs text-white/45">{arch.category}</p>
                    <h3 className="mt-2 text-xl font-normal text-white">
                      {arch.title}
                    </h3>
                  </div>
                  <div className="lg:col-span-5">
                    <p className="text-sm leading-relaxed text-white/65">
                      {arch.summary}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {arch.stack.map((tech) => (
                        <span
                          key={tech}
                          className="border border-white/15 px-2.5 py-1 font-mono text-[11px] text-white/65"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="lg:col-span-3 lg:border-l lg:border-white/10 lg:pl-6">
                    <p className="text-xs text-white/40">Контур работы</p>
                    <ol className="mt-3 space-y-1.5 text-xs text-white/75">
                      {arch.flow.map((step, i) => (
                        <li key={step} className="flex items-center gap-2">
                          <span className="font-mono text-white/35">0{i + 1}</span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Why ProductFlow */}
        <section
          id="why-productflow"
          className="border-b border-white/10 bg-black py-24 lg:py-32"
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <h2 className="max-w-2xl text-3xl font-light tracking-[-0.025em] text-white sm:text-4xl">
              Почему ProductFlow.ai
            </h2>

            <div className="mt-16 grid grid-cols-1 border-t border-white/10 md:grid-cols-2">
              {WHY_PRODUCTFLOW.map((item, idx) => (
                <div
                  key={item.title}
                  className={`border-b border-white/10 py-10 ${
                    idx % 2 === 0 ? "md:border-r md:pr-12" : "md:pl-12"
                  }`}
                >
                  <h3 className="text-xl font-normal text-white">{item.title}</h3>
                  <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/60">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <FaqSection />

        {/* Contact */}
        <section id="contact" className="bg-black py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <h2 className="text-3xl font-light tracking-[-0.025em] text-white sm:text-4xl">
                  Обсудим вашу задачу
                </h2>
                <p className="mt-5 text-base leading-relaxed text-white/60">
                  Расскажите, какой процесс вы хотите автоматизировать или какой
                  цифровой инструмент нужен команде. Мы изучим вводные и предложим
                  архитектурный вариант реализации.
                </p>

                <div className="mt-10 border-t border-white/10 pt-8">
                  <p className="text-xs text-white/40">Прямой контакт в Telegram</p>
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
              </div>

              <div className="lg:col-span-7">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </PageShell>
    </>
  );
}
