import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/api/",
        "/settings",
        "/notifications",
        "/onboarding",
        "/claim-profile",
        "/search",
        "/login",
        "/signup",
        "/phone-number",
      ],
    },
    sitemap: "https://www.rize.so/sitemap.xml",
  };
}
