import type { MetadataRoute } from "next";
import { routes } from "@/content/routes";

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.items.map((route) => ({
    url: `${routes.siteUrl}${route.path}`,
    lastModified: new Date(`${routes.defaultLastModified}T00:00:00.000Z`),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
