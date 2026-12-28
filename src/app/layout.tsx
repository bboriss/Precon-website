import type { Metadata, Viewport } from "next";
import { OG_IMAGE, SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/seo";

/**
 * <html> i <body> se renderuju u app/[locale]/layout.tsx, kako bi atribut
 * lang (sr / en / de / nl) bio tačan već u HTML-u koji server šalje.
 */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: { default: SITE_NAME, template: "%s" },
  description:
    "Structural engineering, reinforcement detailing and BIM support for precast concrete, reinforced concrete and steel structures.",
  referrer: "origin-when-cross-origin",
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "Engineering",
  formatDetection: { telephone: false, address: false, email: false },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1
    }
  },
  // Google Search Console: kod iz GSC upisati u NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
  icons: {
    icon: "/icon.png?v=6",
    shortcut: "/icon.png?v=6",
    apple: "/apple-icon.png?v=6"
  },
  openGraph: {
    siteName: SITE_NAME,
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
    images: [absoluteUrl(OG_IMAGE)]
  }
};

export const viewport: Viewport = {
  themeColor: "#22252b",
  colorScheme: "dark"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
