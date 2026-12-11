import type { MetadataRoute } from "next";

const ROUTES = [
  "",
  "/products",
  "/products/deducia-ai",
  "/products/ded-studio",
  "/products/agent-ded",
  "/builder",
  "/download",
  "/pricing",
  "/privacy",
  "/terms",
  "/solutions/developers",
  "/solutions/enterprise",
  "/solutions/creators",
  "/solutions/founders",
  "/solutions/teams",
  "/solutions/ai-builder",
  "/solutions/local-ai",
  "/solutions/screen-studio",
  "/solutions/white-label",
  "/templates",
  "/docs",
  "/architecture",
  "/connectors",
  "/changelog",
  "/status",
  "/security",
  "/support",
  "/videos",
  "/about",
  "/enterprise",
  "/partners",
  "/community",
  "/contact",
  "/cookies",
  "/signin",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return ROUTES.map((route) => ({
    url: `https://deducia.com${route}`,
    lastModified: now,
    changeFrequency: route === "" || route === "/changelog" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route.startsWith("/products") || route === "/privacy" ? 0.9 : 0.7,
  }));
}
