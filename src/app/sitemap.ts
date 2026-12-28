import type { MetadataRoute } from "next";
import { locales, type Locale } from "@/i18n/locales";
import { absoluteUrl, alternatesFor, localizedPath } from "@/lib/seo";

// Sajt je jednostraničan: po jedna adresa za svaki jezik.
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return locales.map((locale: Locale) => ({
    url: absoluteUrl(localizedPath(locale, "")),
    lastModified,
    changeFrequency: "weekly",
    priority: 1,
    alternates: { languages: alternatesFor("") }
  }));
}
