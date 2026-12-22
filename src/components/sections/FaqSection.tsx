"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { FAQ_ITEMS } from "@/lib/content";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="border-b border-white/10 bg-[#050506] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="text-3xl font-light tracking-[-0.025em] text-white sm:text-4xl">
              Частые вопросы
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/60">
              Короткие ответы по формату работы, интеграциям и передаче
              результатов.
            </p>
          </div>

          <div className="border-t border-white/10 lg:col-span-8">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;

              return (
                <div key={item.question} className="border-b border-white/10">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left transition-colors hover:text-white"
                  >
                    <span className="text-base font-normal text-white">
                      {item.question}
                    </span>
                    <span className="shrink-0 text-white/50">
                      {isOpen ? (
                        <Minus className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      )}
                    </span>
                  </button>

                  {isOpen ? (
                    <div id={panelId} className="pb-6 pr-8">
                      <p className="text-sm leading-relaxed text-white/65">
                        {item.answer}
                      </p>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
