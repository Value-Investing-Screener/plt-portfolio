import type { MetadataRoute } from "next";

const SITE = "https://www.parlons-long-terme.com";

/** Pages publiques du site vitrine (l'espace client /insider n'est pas indexé). */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE}/mass-extract-simulator`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/mentions-legales`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE}/confidentialite`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE}/conditions-utilisation`, changeFrequency: "yearly", priority: 0.2 },
  ];
}
