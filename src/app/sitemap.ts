import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/site";

const routes = ["", "/learn", "/club", "/events", "/club-life", "/about", "/join", "/resources"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date("2026-06-18"),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.8
  }));
}
