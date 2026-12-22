import type { Metadata } from "next";
import { ServicePageTemplate } from "@/components/sections/ServicePageTemplate";
import { SERVICES } from "@/lib/content";

const service = SERVICES.find((s) => s.slug === "ai-solutions")!;

export const metadata: Metadata = {
  title: service.title,
  description: service.summary,
};

export default function AiSolutionsServicePage() {
  return <ServicePageTemplate service={service} />;
}
