import type { MetadataRoute } from "next";

const SITE = "https://www.afraapply.com"; // ← فردا با دامنه‌ی واقعی عوض می‌کنیم

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE}/sitemap.xml`,
  };
}
