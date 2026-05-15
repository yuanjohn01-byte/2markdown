import type { MetadataRoute } from "next";
import { routes } from "@/content/routes";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${routes.siteUrl}/sitemap.xml`,
  };
}
