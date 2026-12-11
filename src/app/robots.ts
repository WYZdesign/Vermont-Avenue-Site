import type { MetadataRoute } from "next";
import { site } from "@/lib/content";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/api", "/account", "/login", "/signup"],
      },
    ],
    sitemap: site.url + "/sitemap.xml",
    host: site.url,
  };
}
