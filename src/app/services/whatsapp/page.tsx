import type { Metadata } from "next";
import { ServicePageTemplate } from "@/components/sections/ServicePageTemplate";
import { SERVICES } from "@/lib/content";

const service = SERVICES.find((s) => s.slug === "whatsapp")!;

export const metadata: Metadata = {
  title: service.title,
  description: service.summary,
};

export default function WhatsAppServicePage() {
  return <ServicePageTemplate service={service} />;
}
