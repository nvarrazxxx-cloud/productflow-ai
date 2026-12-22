import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/content";

const ROUTES = [
  "",
  "/services",
  "/services/telegram",
  "/services/whatsapp",
  "/services/ai-solutions",
  "/services/automation",
  "/services/custom-software",
  "/solutions",
  "/workflow",
  "/projects",
  "/about",
  "/contact",
  "/privacy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return ROUTES.map((route) => ({
    url: `${SITE_CONFIG.url}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
