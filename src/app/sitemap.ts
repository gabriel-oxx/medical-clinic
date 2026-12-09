import type { MetadataRoute } from "next";
import { CLINIC } from "@/lib/clinic-config";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: CLINIC.siteUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
