export interface ContactPayload {
  name: string;
  contact: string;
  company?: string;
  topic: string;
  message: string;
  website?: string; // honeypot
  startedAt?: number;
}

export interface ValidationResult {
  ok: boolean;
  errors: Record<string, string>;
  data?: {
    name: string;
    contact: string;
    company: string;
    topic: string;
    message: string;
  };
}

const ALLOWED_TOPICS = new Set([
  "Telegram Bots & Mini Apps",
  "WhatsApp Automation",
  "AI Solutions",
  "Business Process Automation",
  "Custom Software",
  "API & CRM Integrations",
  "General Inquiry",
]);

export function validateContactPayload(input: unknown): ValidationResult {
  if (!input || typeof input !== "object") {
    return { ok: false, errors: { form: "Некорректный формат запроса." } };
  }

  const raw = input as Record<string, unknown>;
  const errors: Record<string, string> = {};

  const name = typeof raw.name === "string" ? raw.name.trim() : "";
  const contact = typeof raw.contact === "string" ? raw.contact.trim() : "";
  const company = typeof raw.company === "string" ? raw.company.trim() : "";
  const topic = typeof raw.topic === "string" ? raw.topic.trim() : "General Inquiry";
  const message = typeof raw.message === "string" ? raw.message.trim() : "";

  if (name.length < 2 || name.length > 100) {
    errors.name = "Укажите имя (от 2 до 100 символов).";
  }

  if (contact.length < 3 || contact.length > 120) {
    errors.contact = "Укажите Telegram, email или телефон для связи.";
  }

  if (company.length > 120) {
    errors.company = "Название компании не должно превышать 120 символов.";
  }

  if (!ALLOWED_TOPICS.has(topic)) {
    errors.topic = "Выберите корректное направление.";
  }

  if (message.length < 10 || message.length > 2500) {
    errors.message = "Опишите задачу (от 10 до 2500 символов).";
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    errors: {},
    data: {
      name,
      contact,
      company,
      topic,
      message,
    },
  };
}
