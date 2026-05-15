export const routes = {
  siteUrl: "https://2markdown.io",
  defaultLastModified: "2026-05-12",
  items: [
    {
      path: "/",
      priority: 1,
      changeFrequency: "weekly",
    },
    {
      path: "/about",
      priority: 0.4,
      changeFrequency: "monthly",
    },
    {
      path: "/privacy",
      priority: 0.3,
      changeFrequency: "yearly",
    },
    {
      path: "/terms",
      priority: 0.3,
      changeFrequency: "yearly",
    },
    {
      path: "/contact",
      priority: 0.3,
      changeFrequency: "monthly",
    },
  ],
} as const;
