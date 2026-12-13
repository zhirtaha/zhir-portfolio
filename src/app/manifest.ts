import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Zhir Taha — Mobile App Developer",
    short_name: "Zhir Taha",
    description: "Portfolio of Zhir Taha, mobile app developer.",
    start_url: "/",
    display: "standalone",
    background_color: "#0f1720",
    theme_color: "#13b9fd",
    icons: [
      { src: "/icon.png", sizes: "any", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
