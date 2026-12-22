"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { NeuralNetworkCanvas } from "@/components/neural/NeuralNetworkCanvas";
import { SITE_CONFIG } from "@/lib/content";

export function HeroSection() {
  return (
    <section className="relative flex min-h-[88vh] items-center overflow-hidden border-b border-white/10 bg-black">
      <NeuralNetworkCanvas mode="ambient" className="opacity-80" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/35 via-black/45 to-black"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-28 lg:px-10 lg:py-36">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl"
        >
          <p className="text-sm text-white/55">{SITE_CONFIG.tagline}</p>

          <h1 className="mt-6 text-4xl font-light tracking-[-0.03em] text-white sm:text-6xl lg:text-[4.5rem] lg:leading-[1.04]">
            Цифровые системы, AI и автоматизация для бизнеса.
          </h1>

          <p className="mt-8 max-w-2xl text-base leading-relaxed text-white/65 sm:text-lg">
            {SITE_CONFIG.positioning} Проектируем Telegram Mini Apps, автоматизацию
            WhatsApp, прикладные AI-инструменты и надёжные API-интеграции с CRM.
          </p>

          <div className="mt-12 flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-white px-7 py-3.5 text-sm font-medium text-black transition-opacity hover:opacity-90"
            >
              Обсудить задачу
            </Link>

            <a
              href={SITE_CONFIG.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-white/25 bg-black/40 px-7 py-3.5 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-white/10"
            >
              <span>Написать в {SITE_CONFIG.telegramHandle}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </motion.div>

        <div className="mt-24 grid grid-cols-2 gap-6 border-t border-white/10 pt-8 text-xs text-white/50 sm:grid-cols-4">
          <div>
            <p className="text-white">Telegram & Mini Apps</p>
            <p className="mt-1">Боты, каталоги, WebApp</p>
          </div>
          <div>
            <p className="text-white">WhatsApp Business API</p>
            <p className="mt-1">Диалоги и маршрутизация</p>
          </div>
          <div>
            <p className="text-white">AI Solutions</p>
            <p className="mt-1">Ассистенты и RAG</p>
          </div>
          <div>
            <p className="text-white">API & CRM</p>
            <p className="mt-1">Сквозная автоматизация</p>
          </div>
        </div>
      </div>
    </section>
  );
}
