import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/work", "/services", "/about", "/contact", ...projects.map((p) => `/work/${p.slug}`)];
  return routes.map((r) => ({
    url: `${site.url}${r}`,
    changeFrequency: r === "" ? "weekly" : "monthly",
    priority: r === "" ? 1 : r.startsWith("/work/") ? 0.7 : 0.8,
  }));
}
