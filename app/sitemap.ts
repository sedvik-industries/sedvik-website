import { MetadataRoute } from "next";
import { products } from "@/lib/products";
import { machines } from "@/lib/machines";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://sedvik.com";

  const productUrls = products.map((p) => ({
    url: `${base}/products/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const machineUrls = machines.map((m) => ({
    url: `${base}/machines/${m.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [
    { url: base, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${base}/about`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/contact`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    ...productUrls,
    ...machineUrls,
  ];
}
