import type { MetadataRoute } from "next";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/_next/", "/node_modules/", "/*.log", "/*.tmp"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_DOMAIN,
  };
}
