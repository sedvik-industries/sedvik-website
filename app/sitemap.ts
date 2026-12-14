import { MetadataRoute } from "next";
import { products } from "@/lib/products";
import { machines } from "@/lib/machines";
import { blogPosts } from "@/lib/blog";
import { industries } from "@/lib/industries";
import { SITE_URL } from "@/lib/site";

const SITE_LAST_MOD = new Date("2026-12-05T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: SITE_LAST_MOD,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/machines`,
      lastModified: SITE_LAST_MOD,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/products`,
      lastModified: SITE_LAST_MOD,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/industries`,
      lastModified: SITE_LAST_MOD,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: SITE_LAST_MOD,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/tools/roll-forming-estimator`,
      lastModified: SITE_LAST_MOD,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/glossary`,
      lastModified: SITE_LAST_MOD,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: SITE_LAST_MOD,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/exports`,
      lastModified: SITE_LAST_MOD,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/faq`,
      lastModified: SITE_LAST_MOD,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/quality-policy`,
      lastModified: SITE_LAST_MOD,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${SITE_URL}/privacy-policy`,
      lastModified: SITE_LAST_MOD,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/terms-of-service`,
      lastModified: SITE_LAST_MOD,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const machineUrls: MetadataRoute.Sitemap = machines.map((m) => ({
    url: `${SITE_URL}/machines/${m.slug}`,
    lastModified: SITE_LAST_MOD,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const productUrls: MetadataRoute.Sitemap = products.map((p) => ({
    url: `${SITE_URL}/products/${p.slug}`,
    lastModified: SITE_LAST_MOD,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const industryUrls: MetadataRoute.Sitemap = industries.map((ind) => ({
    url: `${SITE_URL}/industries/${ind.slug}`,
    lastModified: SITE_LAST_MOD,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const blogUrls: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt),
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [
    ...staticPages,
    ...machineUrls,
    ...productUrls,
    ...industryUrls,
    ...blogUrls,
  ];
}
