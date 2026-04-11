import type { MetadataRoute } from "next";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, absoluteUrl } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_TITLE,
    short_name: SITE_NAME,
    description: SITE_DESCRIPTION,
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#059669",
    categories: ["finance", "productivity", "education", "utilities"],
    icons: [
      {
        src: absoluteUrl("/favicon.ico"),
        sizes: "48x48",
        type: "image/x-icon",
      },
    ],
  };
}
