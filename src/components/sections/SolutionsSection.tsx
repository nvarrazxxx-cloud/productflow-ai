"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SOLUTIONS } from "@/lib/content";

export function SolutionsSection() {
  const [activeId, setActiveId] = useState(SOLUTIONS[0].id);
  const current = SOLUTIONS.find((item) => item.id === activeId) ?? SOLUTIONS[0];

  return (
    <section
      id="solutions"
      className="border-b border-white/10 bg-black py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-light tracking-[-0.025em] text-white sm:text-4xl">
              Прикладные решения
            </h2>
            <p className="mt-4 text-base text-white/60">
              Переводим разрозненные каналы и ручные операции в управляемую
              инженерную систему.
            </p>
          </div>
          <Link
            href="/solutions"
            className="inline-flex items-center gap-1.5 text-sm text-white/70 transition-colors hover:text-white"
          >
            <span>Подробнее о решениях</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div
            role="tablist"
            aria-label="Business solutions"
            className="flex flex-col border-t border-white/10 lg:col-span-5"
          >
            {SOLUTIONS.map((item) => {
              const selected = item.id === current.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`solution-panel-${item.id}`}
                  onClick={() => setActiveId(item.id)}
                  className={`flex items-center justify-between border-b border-white/10 py-6 text-left transition-colors ${
                    selected
                      ? "text-white"
                      : "text-white/45 hover:text-white/80"
                  }`}
                >
                  <span className="text-lg font-normal tracking-tight">
                    {item.title}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full transition-opacity ${
                      selected ? "bg-white opacity-100" : "bg-white opacity-0"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div
            id={`solution-panel-${current.id}`}
            role="tabpanel"
            className="border-t border-white/10 pt-8 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0"
          >
            <div className="space-y-8">
              <div>
                <h3 className="text-xs font-medium text-white/40">
                  Типовая проблема
                </h3>
                <p className="mt-3 text-base leading-relaxed text-white/75">
                  {current.challenge}
                </p>
              </div>

              <div className="border-t border-white/10 pt-8">
                <h3 className="text-xs font-medium text-white/40">
                  Инженерный подход
                </h3>
                <p className="mt-3 text-base leading-relaxed text-white">
                  {current.approach}
                </p>
              </div>

              <div className="border-t border-white/10 pt-8">
                <h3 className="text-xs font-medium text-white/40">
                  Архитектурные компоненты
                </h3>
                <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {current.components.map((component) => (
                    <li
                      key={component}
                      className="flex items-center gap-3 text-sm text-white/70"
                    >
                      <span
                        aria-hidden="true"
                        className="h-px w-4 bg-white/40"
                      />
                      <span>{component}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
