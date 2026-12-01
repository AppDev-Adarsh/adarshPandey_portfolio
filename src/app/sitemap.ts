import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/portfolio";
import { cityPath, serviceCities } from "@/data/locations";

export const dynamic = "force-static";
export const revalidate = false;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const cityEntries = serviceCities.map((city) => ({
    url: `${siteConfig.url}${cityPath(city.slug)}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: city.slug === "ghaziabad" || city.slug === "delhi-ncr" ? 0.9 : 0.8,
  }));

  return [
    {
      url: siteConfig.url,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteConfig.url}/hire-react-native-developer`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${siteConfig.url}/locations`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...cityEntries,
  ];
}
