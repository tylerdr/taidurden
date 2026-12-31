import type { MetadataRoute } from "next";
import { siteConfig, ventures } from "@/lib/site";
import { theses } from "@/lib/taxonomy";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/ventures/",
    "/theses/",
    "/story/",
    "/process/",
    "/journal/",
    "/services/",
    "/newsletter/",
    ...ventures.map(venture => `/ventures/${venture.slug}/`),
    ...theses.map(thesis => `/theses/${thesis.slug}/`),
  ];

  return paths.map(path => ({
    url: `${siteConfig.url}${path}`,
    changeFrequency: "weekly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
