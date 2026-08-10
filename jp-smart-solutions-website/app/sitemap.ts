import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://jpsmartsolutions.example";
  return [
    "", "/services", "/academy", "/about", "/contact", "/resources",
    "/academy/etap-training", "/academy/power-system-analysis",
    "/academy/power-system-optimization", "/academy/power-system-protection",
    "/academy/solar-pv-system-design", "/academy/power-system-design"
  ].map(path => ({ url: base + path, lastModified: new Date() }));
}