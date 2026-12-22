import type { Metadata } from "next";
import { ServicePageTemplate } from "@/components/sections/ServicePageTemplate";
import { SERVICES } from "@/lib/content";

const service = SERVICES.find((s) => s.slug === "telegram")!;

export const metadata: Metadata = {
  title: service.title,
  description: service.summary,
};

export default function TelegramServicePage() {
  return <ServicePageTemplate service={service} />;
}
