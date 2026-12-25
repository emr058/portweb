import type { MetadataRoute } from "next";
import { oyunlar } from "@/data/oyunlar";
import { projectsData } from "@/data/projects";
import { siteConfig } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const projectUrls = projectsData.map((project) => ({
    url: `${siteConfig.url}/projects/${project.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [
    {
      url: siteConfig.url,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteConfig.url}/projects`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteConfig.url}/ai-stack`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteConfig.url}/blog`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...["/web-sitesi", "/fiyatlar", "/temalar", "/sistemler", "/sanayi-cozumleri", "/basvuru", "/ezber", "/oyunlar",
      // Kum Atölyesi deneme yayınında, aramaya kapalı.
      ...oyunlar.filter((oyun) => oyun.id !== "kumatolyesi").map((oyun) => `/${oyun.id}`)].map((path) => ({
      url: `${siteConfig.url}${path}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: path === "/basvuru" ? 0.7 : 0.9,
    })),
    ...["telefoncu", "takimtek"].map(id => ({
      url: `${siteConfig.url}/sistemler/${id}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...projectUrls,
  ];
}
