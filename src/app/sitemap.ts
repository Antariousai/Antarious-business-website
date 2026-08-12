import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const routes: { path: string; changeFrequency: MetadataRoute.Sitemap[0]["changeFrequency"]; priority: number }[] = [
    { path: "/", changeFrequency: "weekly", priority: 1 },
    { path: "/funding", changeFrequency: "weekly", priority: 0.9 },
    { path: "/about", changeFrequency: "monthly", priority: 0.8 },
    { path: "/resources/help-center", changeFrequency: "weekly", priority: 0.85 },
    { path: "/resources/documentation", changeFrequency: "monthly", priority: 0.8 },
    { path: "/faq/comprehensive", changeFrequency: "monthly", priority: 0.85 },
    { path: "/company/contact", changeFrequency: "monthly", priority: 0.7 },
    { path: "/company/partnerships", changeFrequency: "monthly", priority: 0.7 },
    { path: "/company/legal", changeFrequency: "yearly", priority: 0.4 },
    { path: "/trust/human-approval", changeFrequency: "monthly", priority: 0.75 },
    { path: "/trust/audit-trail", changeFrequency: "monthly", priority: 0.75 },
    { path: "/trust/role-based-control", changeFrequency: "monthly", priority: 0.75 },
    { path: "/trust/security", changeFrequency: "monthly", priority: 0.75 },
  ];

  return routes.map((route) => ({
    url: `${SITE_URL}${route.path === "/" ? "" : route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
