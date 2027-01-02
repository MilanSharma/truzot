import { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";
import { STORE_PRODUCTS } from "@/lib/store/catalog";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://truzot.com";
export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    {
      url: siteUrl,
      changeFrequency: "weekly" as const,
      priority: 1.0,
      lastModified: new Date(),
    },
    {
      url: `${siteUrl}/blog`,
      changeFrequency: "weekly" as const,
      priority: 0.7,
      lastModified: new Date(),
    },
    {
      url: `${siteUrl}/store`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
      lastModified: new Date(),
    },
    {
      url: `${siteUrl}/compare/accessibility-widgets`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
      lastModified: new Date(),
    },
    {
      url: `${siteUrl}/ada-request`,
      changeFrequency: "monthly" as const,
      priority: 0.5,
      lastModified: new Date(),
    },
  ];
  const blogPosts = getAllPosts().map((post) => ({
    url: `${siteUrl}/blog/${post.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
    lastModified: post.date ? new Date(post.date) : new Date(),
  }));
  const storeProducts = STORE_PRODUCTS.map((p) => ({
    url: `${siteUrl}/store/${p.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.7,
    lastModified: new Date(),
  }));
  return [...staticPages, ...blogPosts, ...storeProducts];
}
