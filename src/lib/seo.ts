import type { Metadata } from "next";
import { defaultLocale, locales, type Locale } from "@/i18n/locales";

export const SITE_NAME = "PRECON Design";
/**
 * Kanonski domen sajta.
 * Live sajt preusmerava precondesign.rs -> www.precondesign.rs, pa canonical,
 * hreflang i sitemap MORAJU da pokazuju na www verziju. Ranije su pokazivali na
 * domen bez www (koji radi redirect), pa Google nije imao nijednu "čistu" stranu
 * za indeksiranje. Ako se ikad promeni primarni domen na hostingu, promeni samo
 * NEXT_PUBLIC_SITE_URL.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.precondesign.rs"
).replace(/\/$/, "");

export const OG_IMAGE = "/og-image.jpg";
export const BRAND_ALIASES = [
  "PRECON",
  "Precon Design",
  "PRECON Design d.o.o.",
  "Precon Design Niš",
  "precondesign"
];

export const LINKEDIN_URL =
  "https://www.linkedin.com/company/precondesign/";

export type SeoPage = "home" | "about" | "services" | "contact";

type PageSeo = {
  title: string;
  description: string;
  keywords: string[];
};

type LocaleSeo = {
  localeName: string;
  ogLocale: string;
  pages: Record<SeoPage, PageSeo>;
};

export const seoByLocale: Record<Locale, LocaleSeo> = {
  en: {
    localeName: "English",
    ogLocale: "en_US",
    pages: {
      home: {
        title: "PRECON Design | Structural Engineering, BIM & Precast Detailing",
        description:
          "PRECON Design provides structural engineering, reinforcement detailing and BIM support for precast concrete, reinforced concrete and steel structures.",
        keywords: [
          "structural engineering",
          "BIM support",
          "precast concrete detailing",
          "reinforcement detailing",
          "steel structures",
          "PRECON Design"
        ]
      },
      about: {
        title: "About us | PRECON Design",
        description:
          "Learn more about PRECON Design, an engineering office based in Niš, Serbia, supporting international partners with structural design, detailing and BIM coordination.",
        keywords: [
          "engineering office Serbia",
          "structural design team",
          "BIM coordination",
          "Niš engineering",
          "PRECON Design"
        ]
      },
      services: {
        title: "Services | PRECON Design",
        description:
          "Explore PRECON Design services for precast concrete, reinforced concrete and steel structures, including modeling, calculations, detailing and production-ready documentation.",
        keywords: [
          "precast concrete services",
          "reinforced concrete design",
          "steel structure detailing",
          "BIM modeling",
          "production-ready documentation"
        ]
      },
      contact: {
        title: "Contact | PRECON Design",
        description:
          "Contact PRECON Design for structural engineering, BIM support, reinforcement detailing and production-ready technical documentation.",
        keywords: ["contact PRECON Design", "engineering Serbia", "BIM support"]
      }
    }
  },
  sr: {
    localeName: "Srpski",
    ogLocale: "sr_RS",
    pages: {
      home: {
        title: "PRECON Design | Projektovanje konstrukcija i BIM",
        description:
          "PRECON Design pruža usluge projektovanja konstrukcija, detaljisanja armature i BIM podrške za prefabrikovane betonske, armiranobetonske i čelične konstrukcije.",
        keywords: [
          "projektovanje konstrukcija",
          "BIM podrška",
          "prefabrikovane betonske konstrukcije",
          "detaljisanje armature",
          "čelične konstrukcije",
          "PRECON Design"
        ]
      },
      about: {
        title: "O nama | PRECON Design",
        description:
          "Saznajte više o PRECON Design timu iz Niša, koji međunarodnim partnerima pruža podršku u projektovanju konstrukcija, detaljisanju i BIM koordinaciji.",
        keywords: [
          "inženjerski biro Srbija",
          "projektantski tim",
          "BIM koordinacija",
          "Niš inženjering",
          "PRECON Design"
        ]
      },
      services: {
        title: "Usluge | PRECON Design",
        description:
          "Pogledajte usluge PRECON Design tima za prefabrikovane betonske, armiranobetonske i čelične konstrukcije: modelovanje, proračuni, detaljisanje i dokumentacija za proizvodnju.",
        keywords: [
          "usluge projektovanja",
          "prefabrikovani beton",
          "armiranobetonske konstrukcije",
          "čelične konstrukcije",
          "BIM modelovanje"
        ]
      },
      contact: {
        title: "Kontakt | PRECON Design",
        description:
          "Kontaktirajte PRECON Design za projektovanje konstrukcija, BIM podršku, detaljisanje armature i tehničku dokumentaciju spremnu za proizvodnju.",
        keywords: ["kontakt PRECON Design", "inženjering Srbija", "BIM podrška"]
      }
    }
  },
  de: {
    localeName: "Deutsch",
    ogLocale: "de_DE",
    pages: {
      home: {
        title: "PRECON Design | Tragwerksplanung, BIM & Fertigteilplanung",
        description:
          "PRECON Design bietet Tragwerksplanung, Bewehrungsdetaillierung und BIM-Unterstützung für Fertigteilbeton-, Stahlbeton- und Stahlkonstruktionen.",
        keywords: [
          "Tragwerksplanung",
          "BIM-Unterstützung",
          "Fertigteilbeton",
          "Bewehrungsdetaillierung",
          "Stahlkonstruktionen",
          "PRECON Design"
        ]
      },
      about: {
        title: "Über uns | PRECON Design",
        description:
          "Erfahren Sie mehr über PRECON Design, ein Ingenieurbüro aus Niš, Serbien, das internationale Partner bei Tragwerksplanung, Detaillierung und BIM-Koordination unterstützt.",
        keywords: [
          "Ingenieurbüro Serbien",
          "Tragwerksplanung Team",
          "BIM-Koordination",
          "Niš Ingenieurwesen",
          "PRECON Design"
        ]
      },
      services: {
        title: "Leistungen | PRECON Design",
        description:
          "Entdecken Sie die Leistungen von PRECON Design für Fertigteilbeton-, Stahlbeton- und Stahlkonstruktionen: Modellierung, Berechnung, Detaillierung und produktionsgerechte Dokumentation.",
        keywords: [
          "Fertigteilbeton Leistungen",
          "Stahlbetonplanung",
          "Stahlbau Detaillierung",
          "BIM-Modellierung",
          "Produktionsdokumentation"
        ]
      },
      contact: {
        title: "Kontakt | PRECON Design",
        description:
          "Kontaktieren Sie PRECON Design für Tragwerksplanung, BIM-Unterstützung, Bewehrungsdetaillierung und produktionsgerechte technische Dokumentation.",
        keywords: ["Kontakt PRECON Design", "Ingenieurbüro Serbien", "BIM-Unterstützung"]
      }
    }
  },
  nl: {
    localeName: "Nederlands",
    ogLocale: "nl_NL",
    pages: {
      home: {
        title: "PRECON Design | Constructief ontwerp, BIM & prefab detaillering",
        description:
          "PRECON Design levert constructief ontwerp, wapeningsdetaillering en BIM-ondersteuning voor prefab beton-, gewapendbeton- en staalconstructies.",
        keywords: [
          "constructief ontwerp",
          "BIM-ondersteuning",
          "prefab beton detaillering",
          "wapeningsdetaillering",
          "staalconstructies",
          "PRECON Design"
        ]
      },
      about: {
        title: "Over ons | PRECON Design",
        description:
          "Lees meer over PRECON Design, een ingenieursbureau uit Niš, Servië, dat internationale partners ondersteunt met constructief ontwerp, detaillering en BIM-coördinatie.",
        keywords: [
          "ingenieursbureau Servië",
          "constructief ontwerp team",
          "BIM-coördinatie",
          "Niš engineering",
          "PRECON Design"
        ]
      },
      services: {
        title: "Diensten | PRECON Design",
        description:
          "Bekijk de diensten van PRECON Design voor prefab beton-, gewapendbeton- en staalconstructies: modellering, berekeningen, detaillering en productierijpe documentatie.",
        keywords: [
          "prefab beton diensten",
          "gewapend beton ontwerp",
          "staalconstructies detaillering",
          "BIM-modellering",
          "productierijpe documentatie"
        ]
      },
      contact: {
        title: "Contact | PRECON Design",
        description:
          "Neem contact op met PRECON Design voor constructief ontwerp, BIM-ondersteuning, wapeningsdetaillering en productierijpe technische documentatie.",
        keywords: ["contact PRECON Design", "engineering Servië", "BIM-ondersteuning"]
      }
    }
  }
};

export function absoluteUrl(path = "/") {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalizedPath}`;
}

/** Slug podstranice na svakom jeziku (početna je prazan string). */
export const PAGE_SLUGS: Record<Exclude<SeoPage, "home">, Record<Locale, string>> = {
  about: { sr: "o-nama", en: "about", de: "ueber-uns", nl: "over-ons" },
  services: { sr: "usluge", en: "services", de: "leistungen", nl: "diensten" },
  contact: { sr: "kontakt", en: "contact", de: "kontakt", nl: "contact" }
};

export function pageFromSlug(locale: Locale, slug: string): SeoPage | null {
  for (const [page, slugs] of Object.entries(PAGE_SLUGS)) {
    if (slugs[locale] === slug) return page as SeoPage;
  }
  return null;
}

/**
 * Putanja stranice. Engleski (podrazumevani jezik) nema prefiks, pa je
 * početna baš https://www.precondesign.rs/ — tu Google čita naziv sajta.
 */
export function localizedPath(locale: Locale, page: SeoPage = "home") {
  const slug = page === "home" ? "" : PAGE_SLUGS[page][locale];
  const prefix = locale === defaultLocale ? "" : `/${locale}`;
  const path = `${prefix}${slug ? `/${slug}` : ""}`;
  return path || "/";
}

export function alternatesFor(page: SeoPage = "home") {
  const languages: Record<string, string> = {};

  for (const locale of locales) {
    languages[locale] = absoluteUrl(localizedPath(locale, page));
  }

  languages["x-default"] = absoluteUrl(localizedPath(defaultLocale, page));

  return languages;
}

/** Adrese iste stranice na svim jezicima, za jezički meni. */
export function pathsFor(page: SeoPage = "home") {
  return Object.fromEntries(locales.map((l) => [l, localizedPath(l, page)])) as Record<Locale, string>;
}

export function pageMetadata(locale: Locale, page: SeoPage): Metadata {
  const current = seoByLocale[locale];
  const seo = current.pages[page];
  const path = localizedPath(locale, page);
  const url = absoluteUrl(path);

  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    alternates: {
      canonical: url,
      languages: alternatesFor(page)
    },
    openGraph: {
      title: seo.title,
      description: seo.description,
      url,
      siteName: SITE_NAME,
      locale: current.ogLocale,
      alternateLocale: locales
        .filter((l) => l !== locale)
        .map((l) => seoByLocale[l].ogLocale),
      type: "website",
      images: [
        {
          url: absoluteUrl(OG_IMAGE),
          width: 1200,
          height: 630,
          alt: `${SITE_NAME} — structural engineering and BIM support`
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
      images: [absoluteUrl(OG_IMAGE)]
    }
  };
}

const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

/**
 * Jedan @graph sa Organization + WebSite + LocalBusiness podacima.
 * WebSite.name + alternateName pomažu Google-u da prikaže "PRECON Design"
 * kao ime sajta u rezultatima i da poveže pretragu "precon design" sa domenom.
 */
export function organizationJsonLd(locale: Locale) {
  const homeSeo = seoByLocale[locale].pages.home;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "EngineeringService"],
        "@id": ORG_ID,
        name: SITE_NAME,
        alternateName: BRAND_ALIASES,
        legalName: "PRECON Design d.o.o.",
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: absoluteUrl("/Logo2.png")
        },
        image: absoluteUrl(OG_IMAGE),
        description: homeSeo.description,
        email: "info@precondesign.rs",
        telephone: "+381 63 469 538",
        priceRange: "€€",
        areaServed: [
          { "@type": "Country", name: "Serbia" },
          { "@type": "Country", name: "Netherlands" },
          { "@type": "Country", name: "Germany" },
          { "@type": "Continent", name: "Europe" }
        ],
        knowsAbout: [
          "Structural engineering",
          "Precast concrete",
          "Reinforced concrete",
          "Steel structures",
          "Reinforcement detailing",
          "BIM"
        ],
        knowsLanguage: ["sr", "en", "de", "nl"],
        address: {
          "@type": "PostalAddress",
          streetAddress: "Blagoja Parovića 1b",
          addressLocality: "Niš",
          addressCountry: "RS"
        },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "sales",
          email: "info@precondesign.rs",
          telephone: "+381 63 469 538",
          availableLanguage: ["Serbian", "English", "German", "Dutch"]
        },
        sameAs: [LINKEDIN_URL]
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        name: SITE_NAME,
        alternateName: BRAND_ALIASES,
        url: `${SITE_URL}/`,
        inLanguage: locale,
        publisher: { "@id": ORG_ID }
      }
    ]
  };
}

export function breadcrumbJsonLd(
  locale: Locale,
  items: Array<{ name: string; page: SeoPage }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: it.name,
      item: absoluteUrl(localizedPath(locale, it.page))
    }))
  };
}

export function servicesJsonLd(locale: Locale) {
  const services = seoByLocale[locale].pages.services;

  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: services.title,
    description: services.description,
    itemListElement: [
      "Precast concrete structures",
      "Reinforced concrete structures",
      "Steel structures",
      "BIM support",
      "Reinforcement detailing"
    ].map((name, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        name,
        provider: { "@id": ORG_ID },
        areaServed: "Europe"
      }
    }))
  };
}

export function safeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
