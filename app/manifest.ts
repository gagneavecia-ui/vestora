import type { MetadataRoute } from "next";

/**
 * Web App Manifest — installation PWA sur Android (et Chrome desktop).
 * Thème cohérent avec l'identité visuelle : noir profond, doré discret.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "VESTORA — Opportunités commerciales premium",
    short_name: "VESTORA",
    description:
      "Découvrez des opportunités commerciales vérifiées et suivez vos commissions liées à des activités réelles.",
    id: "/",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    lang: "fr",
    dir: "ltr",
    theme_color: "#0a0a0b",
    background_color: "#0a0a0b",
    categories: ["business", "finance"],
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/icons/maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
