import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Bates",
    short_name: "Bates",
    description: "Buy and sell gift cards. Trade USDT.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#033823",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
