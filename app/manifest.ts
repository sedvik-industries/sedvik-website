import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Sedvik Industries - Precision Roll Forming Machines",
    short_name: "Sedvik",
    description:
      "Custom rollforming machines and cold-formed metal profiles manufactured in Peenya, Bangalore since 1986 using COPRA Germany roll tooling software.",
    start_url: "/",
    display: "standalone",
    background_color: "#0A0A0A",
    theme_color: "#1D6BE5",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
