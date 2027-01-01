import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

export default withNextIntl({
  devIndicators: false,
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30
  },
  // Engleski je na korenu domena (/), a stare engleske adrese podstranica
  // (iz prethodne verzije sajta) vode na nove, prevedene adrese.
  async redirects() {
    return [
      { source: "/en", destination: "/", permanent: true },
      { source: "/en/:path*", destination: "/:path*", permanent: true },
      { source: "/sr/about", destination: "/sr/o-nama", permanent: true },
      { source: "/sr/services", destination: "/sr/usluge", permanent: true },
      { source: "/sr/contact", destination: "/sr/kontakt", permanent: true },
      { source: "/de/about", destination: "/de/ueber-uns", permanent: true },
      { source: "/de/services", destination: "/de/leistungen", permanent: true },
      { source: "/de/contact", destination: "/de/kontakt", permanent: true },
      { source: "/nl/about", destination: "/nl/over-ons", permanent: true },
      { source: "/nl/services", destination: "/nl/diensten", permanent: true }
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-DNS-Prefetch-Control", value: "on" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "origin-when-cross-origin" }
        ]
      }
    ];
  }
});
