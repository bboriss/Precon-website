import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

export default withNextIntl({
  devIndicators: false,
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30
  },
  // Stare podstranice sada su sekcije jednostraničnog sajta.
  async redirects() {
    return [
      { source: "/:locale(sr|en|de|nl)/about", destination: "/:locale#about", permanent: true },
      { source: "/:locale(sr|en|de|nl)/services", destination: "/:locale#services", permanent: true },
      { source: "/:locale(sr|en|de|nl)/contact", destination: "/:locale#contact", permanent: true }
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
