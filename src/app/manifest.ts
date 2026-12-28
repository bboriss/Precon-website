import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "PRECON Design",
    short_name: "PRECON",
    description:
      "Structural engineering, reinforcement detailing and BIM support for precast concrete, reinforced concrete and steel structures.",
    start_url: "/en",
    display: "standalone",
    background_color: "#22252b",
    theme_color: "#22252b",
    icons: [{ src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" }]
  };
}
