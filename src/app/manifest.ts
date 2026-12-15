import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Marcus Natrielli | Software Engineer",
    short_name: "Marcus Natrielli",
    description:
      "Portfolio of Marcus Vinícius Natrielli Garcia — Fullstack & Backend Software Engineer.",
    start_url: "/pt",
    display: "standalone",
    background_color: "#0c0c0e",
    theme_color: "#dc2626",
    icons: [
      {
        src: "/images/icon.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/images/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
