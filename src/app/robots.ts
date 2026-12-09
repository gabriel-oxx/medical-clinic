import type { MetadataRoute } from "next";
import { CLINIC } from "@/lib/clinic-config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/obrigado", "/api/"],
      },
    ],
    sitemap: `${CLINIC.siteUrl}/sitemap.xml`,
  };
}
