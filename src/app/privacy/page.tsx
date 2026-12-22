import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { SITE_CONFIG } from "@/lib/content";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Политика конфиденциальности и обработки обращений ProductFlow.ai.",
};

export default function PrivacyPage() {
  return (
    <PageShell>
      <section className="bg-black py-20 lg:py-28">
        <div className="mx-auto max-w-3xl px-6 lg:px-10">
          <p className="text-xs text-white/45">Legal</p>
          <h1 className="mt-4 text-4xl font-light tracking-[-0.03em] text-white">
            Политика конфиденциальности
          </h1>

          <div className="mt-12 space-y-10 border-t border-white/10 pt-10 text-sm leading-relaxed text-white/70">
            <div>
              <h2 className="text-base font-medium text-white">
                1. Какие данные мы получаем
              </h2>
              <p className="mt-3">
                При отправке формы обратной связи на сайте {SITE_CONFIG.name} вы
                добровольно передаёте имя, контакт для связи (Telegram, email или
                телефон), опционально название компании и описание вашей задачи.
              </p>
            </div>

            <div>
              <h2 className="text-base font-medium text-white">
                2. Цель обработки
              </h2>
              <p className="mt-3">
                Переданные данные используются исключительно для обработки вашего
                запроса, подготовки технического предложения и обратной связи по
                проекту. Мы не продаём и не передаём контактные данные третьим
                лицам в рекламных целях.
              </p>
            </div>

            <div>
              <h2 className="text-base font-medium text-white">
                3. Защита от спама и технические журналы
              </h2>
              <p className="mt-3">
                Для защиты серверного обработчика формы от автоматических
                рассылок применяется ограничение частоты запросов и проверка
                корректности заполнения формы.
              </p>
            </div>

            <div>
              <h2 className="text-base font-medium text-white">
                4. Удаление данных и контакты
              </h2>
              <p className="mt-3">
                Вы можете запросить уточнение или удаление переданных данных,
                написав напрямую в Telegram{" "}
                <a
                  href={SITE_CONFIG.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white underline underline-offset-4"
                >
                  {SITE_CONFIG.telegramHandle}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
