import { NextRequest, NextResponse } from "next/server";
import { validateContactPayload } from "@/lib/validation";

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const MIN_FORM_FILL_MS = 1500;

const ipBuckets = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipBuckets.get(ip) ?? []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    ipBuckets.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipBuckets.set(ip, timestamps);
  return false;
}

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return req.headers.get("x-real-ip") || "unknown";
}

async function forwardToExternalChannels(payload: {
  name: string;
  contact: string;
  company: string;
  topic: string;
  message: string;
  referenceId: string;
}): Promise<{ delivered: boolean; channel: string }> {
  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;

  if (botToken && chatId) {
    const text = [
      `New ProductFlow.ai inquiry [${payload.referenceId}]`,
      `Name: ${payload.name}`,
      `Contact: ${payload.contact}`,
      payload.company ? `Company: ${payload.company}` : null,
      `Topic: ${payload.topic}`,
      `Message: ${payload.message}`,
    ]
      .filter(Boolean)
      .join("\n");

    const res = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text }),
    });

    if (res.ok) {
      return { delivered: true, channel: "telegram" };
    }
  }

  if (webhookUrl) {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      return { delivered: true, channel: "webhook" };
    }
  }

  return { delivered: false, channel: "server-log" };
}

export async function POST(request: NextRequest) {
  try {
    const ip = getClientIp(request);

    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          ok: false,
          error: "Слишком много запросов. Повторите попытку через несколько минут или напишите напрямую в @Productflowai.",
        },
        { status: 429 }
      );
    }

    const body = (await request.json()) as Record<string, unknown>;

    // Anti-spam: honeypot check
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({
        ok: true,
        referenceId: `PF-${Date.now().toString(36).toUpperCase()}`,
        message: "Запрос принят.",
      });
    }

    // Anti-spam: minimum interaction time check
    if (typeof body.startedAt === "number" && Date.now() - body.startedAt < MIN_FORM_FILL_MS) {
      return NextResponse.json(
        {
          ok: false,
          error: "Форма отправлена слишком быстро. Пожалуйста, проверьте данные и повторите отправку.",
        },
        { status: 400 }
      );
    }

    const validation = validateContactPayload(body);
    if (!validation.ok || !validation.data) {
      return NextResponse.json(
        {
          ok: false,
          error: "Проверьте корректность заполнения полей.",
          fieldErrors: validation.errors,
        },
        { status: 400 }
      );
    }

    const referenceId = `PF-${Date.now().toString(36).toUpperCase()}`;

    let delivery = { delivered: false, channel: "server-log" };
    try {
      delivery = await forwardToExternalChannels({
        ...validation.data,
        referenceId,
      });
    } catch {
      // Do not fail the user request if optional forwarding is unreachable
    }

    console.info("[ProductFlow Contact]", {
      referenceId,
      topic: validation.data.topic,
      channel: delivery.channel,
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        deliveryChannel: delivery.channel,
        message: delivery.delivered
          ? "Заявка отправлена. Мы свяжемся с вами по указанному контакту."
          : "Заявка принята сервером. Для максимально быстрого ответа продублируйте номер заявки в Telegram @Productflowai.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Не удалось обработать запрос. Попробуйте ещё раз или напишите в Telegram @Productflowai.",
      },
      { status: 500 }
    );
  }
}
