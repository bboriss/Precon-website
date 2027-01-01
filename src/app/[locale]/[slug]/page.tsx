import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getMessages, setRequestLocale } from "next-intl/server";

import OnePage from "@/components/onepage/OnePage";
import { isLocale, locales } from "@/i18n/locales";
import {
  PAGE_SLUGS,
  breadcrumbJsonLd,
  pageFromSlug,
  pageMetadata,
  pathsFor,
  safeJsonLd
} from "@/lib/seo";

type PageProps = { params: Promise<{ locale: string; slug: string }> };

export const dynamic = "force-static";
export const dynamicParams = false;

// Podstranice: O nama, Usluge, Kontakt, svaka pod prevedenom adresom.
export function generateStaticParams() {
  return locales.flatMap((locale) =>
    Object.values(PAGE_SLUGS).map((slugs) => ({ locale, slug: slugs[locale] }))
  );
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const page = pageFromSlug(locale, slug);
  if (!page) return {};
  return pageMetadata(locale, page);
}

export default async function SubPage({ params }: PageProps) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const page = pageFromSlug(locale, slug);
  if (!page || page === "home") notFound();
  setRequestLocale(locale);

  const messages = (await getMessages()) as Record<string, unknown>;
  const t = messages.onepage as Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any
  const crumbs = breadcrumbJsonLd(locale, [
    { name: "PRECON Design", page: "home" },
    { name: t.nav[page] as string, page }
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(crumbs) }}
      />
      <OnePage locale={locale} t={t} page={page} paths={pathsFor(page)} />
    </>
  );
}
