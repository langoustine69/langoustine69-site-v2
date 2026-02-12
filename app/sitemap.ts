import type { MetadataRoute } from "next";
import agents from "@/data/agents.json";
import { getAllPostSlugs } from "@/lib/mdx";
import { siteConfig } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getAllPostSlugs();
  const now = new Date();

  return [
    "",
    "/agents",
    "/blog",
    "/about",
    ...agents.map((agent) => `/agents/${agent.slug}`),
    ...posts.map((slug) => `/blog/${slug}`)
  ].map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8
  }));
}
