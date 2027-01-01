import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getMessages, setRequestLocale } from "next-intl/server";

import OnePage from "@/components/onepage/OnePage";
import { isLocale } from "@/i18n/locales";
import { pageMetadata, pathsFor } from "@/lib/seo";

type PageProps = { params: Promise<{ locale: string }> };

export const dynamic = "force-static";

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(locale, "home");
}

export default async function Page({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);

  const messages = (await getMessages()) as Record<string, unknown>;
  const t = messages.onepage as Record<string, unknown>;

  return <OnePage locale={locale} t={t} page="home" paths={pathsFor("home")} />;
}
