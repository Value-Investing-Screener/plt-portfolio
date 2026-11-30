import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/insider", "/api"] },
    sitemap: "https://www.parlons-long-terme.com/sitemap.xml",
  };
}
