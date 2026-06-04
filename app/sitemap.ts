import type { MetadataRoute } from "next";
import { getAllUniversitySlugs } from "@/data/universities";

const SITE = "https://www.afraapply.com"; // ← فردا با دامنه‌ی واقعی عوض می‌کنیم

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = ["", "/turkey", "/uk", "/universities", "/about", "/contact"].map(
    (p) => ({
      url: `${SITE}${p}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: p === "" ? 1 : 0.8,
    })
  );

  const uniPages = getAllUniversitySlugs().map((slug) => ({
    url: `${SITE}/universities/${slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  return [...staticPages, ...uniPages];
}
