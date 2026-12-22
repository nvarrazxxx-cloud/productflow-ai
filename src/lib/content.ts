export interface ServiceDetail {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  deliverables: string[];
  architectureNotes: string[];
  useCases: string[];
  href: string;
}

export interface WorkflowNode {
  id: string;
  stage: string;
  title: string;
  protocol: string;
  description: string;
  inputs: string[];
  outputs: string[];
  reliability: string;
}

export interface SolutionDomain {
  id: string;
  title: string;
  challenge: string;
  approach: string;
  components: string[];
}

export interface ReferenceArchitecture {
  id: string;
  category: string;
  title: string;
  summary: string;
  stack: string[];
  flow: string[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

export const SITE_CONFIG = {
  name: "ProductFlow.ai",
  tagline: "Technology partner for business.",
  positioning:
    "Мы создаём цифровые инструменты, автоматизируем процессы и помогаем компаниям эффективнее работать с клиентами.",
  telegramHandle: "@Productflowai",
  telegramUrl: "https://t.me/Productflowai",
  url: "https://productflow-ai.vercel.app",
};

export const NAV_LINKS = [
  { label: "Services", href: "/services" },
  { label: "Solutions", href: "/solutions" },
  { label: "Workflow", href: "/workflow" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const SERVICES: ServiceDetail[] = [
  {
    slug: "telegram",
    index: "01",
    title: "Telegram Bots & Mini Apps",
    shortTitle: "Telegram",
    summary:
      "Коммерческие боты, Telegram Mini Apps (WebApp), личные кабинеты, каталоги и платёжные сценарии внутри мессенджера.",
    description:
      "Проектируем Telegram-экосистемы как полноценные бизнес-приложения: от интерактивных Mini Apps с авторизацией и корзиной до сервисных ботов, подключённых к вашей CRM и складскому учёту.",
    deliverables: [
      "Telegram Mini Apps (React / Next.js + Telegram WebApp SDK)",
      "Сценарные и AI-боты для продаж, записи и поддержки",
      "Синхронизация заказов, статусов и уведомлений с CRM",
      "Административные панели для управления контентом и рассылками",
    ],
    architectureNotes: [
      "Валидация Telegram initData на сервере (HMAC-SHA256)",
      "Идемпотентная обработка вебхуков и очередей сообщений",
      "Мониторинг доступности и логирование ошибок",
    ],
    useCases: [
      "Заказ услуг и товаров без установки отдельного мобильного приложения",
      "Личный кабинет клиента с историей обращений и статусами",
      "Внутренний бот для сотрудников: заявки, отчёты, согласования",
    ],
    href: "/services/telegram",
  },
  {
    slug: "whatsapp",
    index: "02",
    title: "WhatsApp Automation",
    shortTitle: "WhatsApp",
    summary:
      "Официальные интеграции WhatsApp Business API, маршрутизация диалогов, автоматические ответы и синхронизация с CRM.",
    description:
      "Выстраиваем управляемую коммуникацию с клиентами в WhatsApp: автоматическая квалификация обращений, передача контекста менеджеру, шаблонные уведомления и единая история переписки в CRM.",
    deliverables: [
      "Подключение официального WhatsApp Business Cloud API",
      "Автоматическая первичная обработка и маршрутизация лидов",
      "Триггерные уведомления о статусах заказов и напоминания",
      "Двусторонняя синхронизация диалогов с CRM-системой",
    ],
    architectureNotes: [
      "Соответствие правилам шаблонных сообщений Meta",
      "Безопасный приём webhook-событий с проверкой подписи",
      "Плавная передача диалога от автоматики живому оператору",
    ],
    useCases: [
      "Мгновенный ответ клиенту вне рабочего времени",
      "Автоматическое подтверждение записи и напоминания о визите",
      "Сбор обратной связи после завершения заказа",
    ],
    href: "/services/whatsapp",
  },
  {
    slug: "ai-solutions",
    index: "03",
    title: "AI Solutions",
    shortTitle: "AI Solutions",
    summary:
      "Прикладные AI-ассистенты на базе ваших документов, классификация обращений, извлечение данных и поддержка команд.",
    description:
      "Внедряем языковые модели туда, где они дают измеримую пользу: поиск по внутренним базам знаний, умная обработка входящих заявок, подготовка черновиков ответов и структурирование неструктурированных данных.",
    deliverables: [
      "AI-ассистенты по регламентам, каталогам и базе знаний (RAG)",
      "Автоматическая классификация и маршрутизация обращений",
      "Извлечение параметров из писем, чатов и документов в JSON/CRM",
      "Контроль качества ответов, ограничения контекста и эскалация на человека",
    ],
    architectureNotes: [
      "Строгий grounding на проверенных источниках компании",
      "Защита от утечки чувствительных данных и prompt-инъекций",
      "Оценка стоимости токенов, кэширование и fallback-модели",
    ],
    useCases: [
      "Первая линия поддержки клиентов с опорой на реальную документацию",
      "Внутренний помощник для отдела продаж и онбординга сотрудников",
      "Автоматический разбор входящих заявок с заполнением карточки CRM",
    ],
    href: "/services/ai-solutions",
  },
  {
    slug: "automation",
    index: "04",
    title: "Business Process Automation",
    shortTitle: "Automation",
    summary:
      "Автоматизация операционной рутины: от обработки лидов и выставления документов до отчётности и межсистемных связок.",
    description:
      "Убираем ручной перенос данных между таблицами, мессенджерами и учётными системами. Строим предсказуемые, наблюдаемые пайплайны, которые работают стабильно при росте нагрузки.",
    deliverables: [
      "Сквозные сценарии обработки заявок от первого касания до оплаты",
      "Автоматическая генерация отчётов, счетов и уведомлений",
      "Оркестрация фоновых задач, очередей и расписаний",
      "Аудит текущих процессов и устранение узких мест",
    ],
    architectureNotes: [
      "Повторные попытки с экспоненциальной задержкой при сбоях внешних API",
      "Журнал выполнения каждого шага и алерты при отклонениях",
      "Отсутствие хрупких связок без контроля ошибок",
    ],
    useCases: [
      "Автоматическое создание сделки, задачи и чата при новой заявке",
      "Ежедневная сводка по продажам и операциям в Telegram руководству",
      "Синхронизация остатков и прайс-листов между системами",
    ],
    href: "/services/automation",
  },
  {
    slug: "custom-software",
    index: "05",
    title: "Custom Software & API / CRM Integrations",
    shortTitle: "Custom Software",
    summary:
      "Индивидуальные веб-приложения, внутренние порталы, личные кабинеты и надёжные API-интеграции с CRM и ERP.",
    description:
      "Когда коробочных инструментов недостаточно, проектируем и разрабатываем собственные сервисы: веб-платформы, клиентские порталы, административные интерфейсы и middleware-слои для связи корпоративных систем.",
    deliverables: [
      "Веб-приложения и личные кабинеты на Next.js / TypeScript",
      "Backend-сервисы, REST/GraphQL API и webhook-шлюзы",
      "Интеграции с CRM, платёжными шлюзами и учётными системами",
      "Проектирование баз данных, ролевой модели доступа и безопасности",
    ],
    architectureNotes: [
      "Типизированная архитектура и чистые контракты API",
      "Горизонтальная масштабируемость и предсказуемый CI/CD",
      "Передача полной документации и исходного кода заказчику",
    ],
    useCases: [
      "Единый клиентский портал для B2B-заказов и документооборота",
      "Интеграционный шлюз между сайтом, мессенджерами и CRM",
      "Внутренний операционный инструмент под нестандартный бизнес-процесс",
    ],
    href: "/services/custom-software",
  },
];

export const SOLUTIONS: SolutionDomain[] = [
  {
    id: "client-acquisition",
    title: "Обработка входящих обращений",
    challenge:
      "Заявки приходят одновременно из сайта, Telegram и WhatsApp, теряются в личных переписках и обрабатываются с задержкой.",
    approach:
      "Единая точка входа: мгновенный первичный ответ, сбор нужных параметров, автоматическое создание сделки в CRM и передача менеджеру с полным контекстом.",
    components: [
      "Telegram & WhatsApp intake",
      "Structured qualification",
      "CRM deal & contact sync",
      "Manager escalation alerts",
    ],
  },
  {
    id: "ai-knowledge",
    title: "AI-поддержка на базе знаний компании",
    challenge:
      "Сотрудники тратят часы на повторяющиеся вопросы клиентов или поиск актуальных регламентов по разрозненным документам.",
    approach:
      "Индексируем проверенные документы компании и подключаем AI-ассистента с чёткими границами компетенции и быстрой передачей сложных запросов оператору.",
    components: [
      "Document ingestion pipeline",
      "Retrieval-augmented generation",
      "Confidence & handoff rules",
      "Audit logs",
    ],
  },
  {
    id: "operations-sync",
    title: "Синхронизация систем и отчётность",
    challenge:
      "Данные дублируются вручную между CRM, таблицами, мессенджерами и учётными системами, что приводит к ошибкам и задержкам.",
    approach:
      "Настраиваем API-шлюз и фоновые процессы, которые автоматически синхронизируют статусы, формируют сводки и уведомляют команду о критичных событиях.",
    components: [
      "Webhook & API middleware",
      "Idempotent queue workers",
      "Automated status notifications",
      "Operational dashboards",
    ],
  },
];

export const WORKFLOW_NODES: WorkflowNode[] = [
  {
    id: "channels",
    stage: "01",
    title: "Inbound Channels",
    protocol: "HTTPS / Webhook / Bot API",
    description:
      "Клиент пишет в Telegram, WhatsApp или оставляет заявку на сайте. Сообщение нормализуется в единый формат события с проверкой подписи.",
    inputs: ["Telegram Bot / Mini App", "WhatsApp Cloud API", "Web Contact Form"],
    outputs: ["Normalized Event Payload", "Session Identity"],
    reliability: "Валидация подписей, защита от дублей и спама на периметре.",
  },
  {
    id: "intelligence",
    stage: "02",
    title: "AI & Business Logic",
    protocol: "Structured LLM / Rules Engine",
    description:
      "Система определяет намерение, извлекает ключевые параметры запроса, сверяется с базой знаний компании и решает: ответить сразу или подключить специалиста.",
    inputs: ["Normalized Event", "Company Knowledge Base", "Business Rules"],
    outputs: ["Structured Intent JSON", "Drafted Response / Action Plan"],
    reliability: "Строгие схемы ответа, лимиты контекста и предсказуемый fallback.",
  },
  {
    id: "integration",
    stage: "03",
    title: "CRM & API Orchestration",
    protocol: "REST / GraphQL / Queue",
    description:
      "Создаётся или обновляется карточка клиента и сделка в CRM, проверяются статусы в учётной системе, фиксируется полная история взаимодействий.",
    inputs: ["Structured Intent JSON", "CRM / ERP API Credentials"],
    outputs: ["CRM Record ID", "Synchronized Entity State"],
    reliability: "Идемпотентные запросы и повторные попытки при временных сбоях API.",
  },
  {
    id: "execution",
    stage: "04",
    title: "Automated Delivery & Handoff",
    protocol: "Async Dispatch / Alerts",
    description:
      "Клиент получает точный ответ в том же канале, а команда — структурированное уведомление с контекстом, если требуется участие человека.",
    inputs: ["Action Plan", "CRM Record ID"],
    outputs: ["Client Reply", "Team Notification", "Audit Trail"],
    reliability: "Полная наблюдаемость каждого шага и мгновенный контроль со стороны команды.",
  },
];

export const HOW_WE_WORK = [
  {
    step: "01",
    title: "Диагностика и постановка задачи",
    description:
      "Разбираем текущие процессы, каналы коммуникации и ограничения. Фиксируем измеримую цель и границы первого этапа без лишней сложности.",
  },
  {
    step: "02",
    title: "Архитектура и прототип",
    description:
      "Проектируем схему данных, интеграции, сценарии диалогов и точки контроля. Согласовываем план до начала основной разработки.",
  },
  {
    step: "03",
    title: "Разработка и интеграция",
    description:
      "Реализуем модули поэтапно, подключаем CRM, мессенджеры и AI-компоненты, тестируем граничные случаи и обработку ошибок.",
  },
  {
    step: "04",
    title: "Запуск и сопровождение",
    description:
      "Выводим систему в production, передаём документацию, обучаем команду и при необходимости развиваем решение дальше.",
  },
];

export const REFERENCE_ARCHITECTURES: ReferenceArchitecture[] = [
  {
    id: "tg-commerce-miniapp",
    category: "Telegram Ecosystem",
    title: "Telegram Mini App + CRM Order Pipeline",
    summary:
      "Типовая архитектура для сервисного бизнеса или каталога: клиент оформляет заказ внутри Telegram, получает уведомления о статусах, а менеджеры работают со сделками в CRM.",
    stack: ["Next.js", "TypeScript", "Telegram WebApp SDK", "CRM API"],
    flow: ["Mini App UI", "Server initData auth", "Order API", "CRM & Bot notifications"],
  },
  {
    id: "omnichannel-ai-intake",
    category: "AI & Messaging",
    title: "Omnichannel AI Qualification Layer",
    summary:
      "Единый слой первичной обработки обращений из WhatsApp, Telegram и веб-форм с извлечением структурированных данных и передачей сложных диалогов команде.",
    stack: ["Node.js / TypeScript", "WhatsApp Cloud API", "LLM Structured Output", "Webhooks"],
    flow: ["Message webhook", "Knowledge retrieval", "Intent extraction", "CRM + Human handoff"],
  },
  {
    id: "internal-ops-portal",
    category: "Custom Software",
    title: "Internal Operations & API Middleware",
    summary:
      "Внутренний веб-портал и интеграционный сервис, объединяющий разрозненные таблицы, CRM и уведомления в единую систему с контролем прав доступа.",
    stack: ["Next.js App Router", "PostgreSQL", "REST / Webhooks", "Role-based Auth"],
    flow: ["Admin Portal", "API Gateway", "Background Jobs", "Automated Reporting"],
  },
];

export const WHY_PRODUCTFLOW = [
  {
    title: "Инженерный подход вместо шаблонов",
    description:
      "Проектируем архитектуру под реальные процессы компании, а не пытаемся уместить бизнес в жёсткий конструктор.",
  },
  {
    title: "Сквозная ответственность",
    description:
      "Берём на себя полный цикл: от интерфейса и логики ботов до API-интеграций, безопасности и стабильного деплоя.",
  },
  {
    title: "Честная оценка и прозрачный объём",
    description:
      "Не обещаем невозможного и не продаём лишние модули. Сначала решаем задачу, которая даёт наибольший практический эффект.",
  },
  {
    title: "Готовность к росту",
    description:
      "Чистая компонентная структура, типизация, обработка ошибок и документация позволяют спокойно развивать систему дальше.",
  },
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: "С чего обычно начинается работа над проектом?",
    answer:
      "С короткого обсуждения задачи в Telegram (@Productflowai) или через форму на сайте. Мы уточняем текущие процессы, какие системы уже используются, и предлагаем понятный план первого этапа.",
  },
  {
    question: "Можно ли интегрировать решение с нашей текущей CRM?",
    answer:
      "Да, если у вашей CRM есть API или вебхуки. Мы проектируем интеграционный слой так, чтобы данные передавались надёжно и без дублирования.",
  },
  {
    question: "Обязательно ли использовать AI в каждом проекте?",
    answer:
      "Нет. Если задачу надёжнее и дешевле решить чёткой бизнес-логикой и API-автоматизацией, мы прямо об этом скажем. AI подключаем там, где он действительно усиливает процесс.",
  },
  {
    question: "Кому принадлежат исходный код и инфраструктура?",
    answer:
      "Заказчику. Мы работаем через отдельные репозитории и окружения, не привязываем проект к закрытым платформам и передаём документацию по запуску.",
  },
  {
    question: "Работаете ли вы с доработкой и поддержкой после запуска?",
    answer:
      "Да. После запуска первого релиза можем сопровождать систему, добавлять новые сценарии, каналы и интеграции по мере развития бизнеса.",
  },
];
