import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/lib/content";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "cyrillic"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE_CONFIG.name} — Technology partner for business`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description:
    "ProductFlow.ai — технологический партнёр бизнеса. AI-решения, автоматизация процессов, Telegram Bots & Mini Apps, WhatsApp Business API, кастомная разработка и CRM-интеграции.",
  keywords: [
    "ProductFlow.ai",
    "Telegram Bots",
    "Telegram Mini Apps",
    "WhatsApp Automation",
    "AI Solutions",
    "Business Process Automation",
    "Custom Software",
    "CRM Integrations",
  ],
  openGraph: {
    title: `${SITE_CONFIG.name} — Technology partner for business`,
    description: SITE_CONFIG.positioning,
    type: "website",
    locale: "ru_RU",
    siteName: SITE_CONFIG.name,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen bg-black text-[#f5f5f7] antialiased">
        {children}
      </body>
    </html>
  );
}
