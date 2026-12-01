import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/portfolio";
import { seo } from "@/lib/seo";

export const dynamic = "force-static";
export const revalidate = false;

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: "Adarsh",
    description: seo.description,
    start_url: "/",
    display: "standalone",
    background_color: "#03050a",
    theme_color: "#0c9a72",
    lang: "en-IN",
    categories: ["business", "productivity", "developer"],
    icons: [
      {
        src: "/favicon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
