import { MetadataRoute } from "next";
import { courses, services } from "../lib/data";
export default function sitemap(): MetadataRoute.Sitemap {
 const base="https://jpsmartsolutions.com";
 return [
  "", "/services", "/academy", "/about", "/contact",
  ...services.map(s=>`/services/${s.slug}`),
  ...courses.map(c=>`/academy/${c.slug}`),
  ...["port-harcourt","lagos","abuja","owerri","imo-state","akwa-ibom"].map(x=>`/locations/${x}`)
 ].map(path=>({url:base+path, lastModified:new Date(), changeFrequency:"weekly", priority:path===""?1:.8}));
}
