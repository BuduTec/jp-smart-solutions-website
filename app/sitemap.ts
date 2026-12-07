import { MetadataRoute } from "next";
import { services } from "../lib/data";
import { getAcademyCourses } from "../lib/academy";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
 const base="https://jpsmartsolutions.com";
 const courses = await getAcademyCourses();
 return [
  "", "/services", "/academy", "/about", "/contact", "/projects", "/testimonials",
  ...services.map(s=>`/services/${s.slug}`),
  ...courses.map(c=>`/academy/${c.slug}`),
  ...["port-harcourt","lagos","abuja","owerri","imo-state","akwa-ibom"].map(x=>`/locations/${x}`)
 ].map(path=>({url:base+path, lastModified:new Date(), changeFrequency:"weekly", priority:path===""?1:.8}));
}
