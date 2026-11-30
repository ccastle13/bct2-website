import type { MetadataRoute } from "next";
import { services, serviceUrl, siteUrl } from "./services/service-data";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${siteUrl}/`,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...services.map(({ slug }) => ({ url: serviceUrl(slug) })),
  ];
}
