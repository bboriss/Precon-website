import { ReactNode } from "react";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
// Fontovi su u samom projektu (bez poziva ka Google Fonts): Inter Tight i Geist Mono.
import "@fontsource-variable/inter-tight";
import "@fontsource-variable/geist-mono";

import { isLocale, locales } from "@/i18n/locales";
import { organizationJsonLd, safeJsonLd } from "@/lib/seo";


// Uključene funkcije dizajna (odobreni izbor). Klase su tu već u HTML-u sa servera.
const FEATURES =
  "p-sheet p-words p-explode p-follow p-glow p-intro p-odo p-plot p-smooth";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);

  return (
    <html
      lang={locale}
      className={FEATURES}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(organizationJsonLd(locale)) }}
        />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
