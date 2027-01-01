import type { MetadataRoute } from "next";
import { locales, type Locale } from "@/i18n/locales";
import { absoluteUrl, alternatesFor, localizedPath, type SeoPage } from "@/lib/seo";

// Početna i tri podstranice (O nama, Usluge, Kontakt) na svakom jeziku.
const PAGES: Array<{ page: SeoPage; priority: number }> = [
  { page: "home", priority: 1 },
  { page: "services", priority: 0.9 },
  { page: "about", priority: 0.8 },
  { page: "contact", priority: 0.7 }
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return PAGES.flatMap(({ page, priority }) =>
    locales.map((locale: Locale) => ({
      url: absoluteUrl(localizedPath(locale, page)),
      lastModified,
      changeFrequency: "monthly" as const,
      priority,
      alternates: { languages: alternatesFor(page) }
    }))
  );
}
