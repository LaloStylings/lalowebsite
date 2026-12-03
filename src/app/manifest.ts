import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Lalo Stylings",
    short_name: "Lalo Stylings",
    description: "Fine jewelry, handcrafted in Los Angeles.",
    start_url: "/",
    display: "standalone",
    background_color: "#faf7f2",
    theme_color: "#10271e",
    icons: [
      { src: "/images/brand/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/images/brand/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
