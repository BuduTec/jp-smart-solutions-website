/**
 * Live Academy course catalogue.
 *
 * The Academy (LMS) is the source of truth for courses. This module reads
 * the catalogue straight from the Academy's Supabase project with the
 * public anon key, no course names, prices or durations are hardcoded
 * here. When JP Smart Solutions Ltd changes a course in the Academy admin (name, price,
 * status, image), the main website picks it up within the revalidation
 * window, with no code change and no redeploy.
 *
 * Security: only the anon key is used (NEXT_PUBLIC_SUPABASE_ANON_KEY),
 * never the service role key. The Supabase RLS policy
 * `courses_public_catalogue` allows anon SELECT only where
 * status IN ('published', 'coming_soon'), and this query selects only
 * the catalogue fields listed below, nothing sensitive is exposed.
 */

export interface AcademyCourse {
  id: string;
  slug: string;
  title: string;
  short_description: string | null;
  description: string | null;
  price: number;
  currency: string;
  duration_text: string | null;
  mode: string | null;
  image_url: string | null;
  status: string;
  category: string | null;
  sort_order: number;
}

const SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL ??
  "https://wloxgtyqwktyksgqiitu.supabase.co";

const CATALOGUE_FIELDS =
  "id,slug,title,short_description,description,price,currency,duration_text,mode,image_url,status,category,sort_order";

/** Fallback image while a course has no image uploaded in the Academy. */
export const COURSE_IMAGE_FALLBACK =
  "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=85";

export function courseImage(course: AcademyCourse): string {
  return course.image_url || COURSE_IMAGE_FALLBACK;
}

export function formatPrice(price: number, currency: string): string {
  if (currency === "USD") {
    return `$${price % 1 === 0 ? price : price.toFixed(2)}`;
  }
  return `${currency} ${price % 1 === 0 ? price : price.toFixed(2)}`;
}

/** Green Friday sale price: 50% off the live catalogue price. */
export function salePrice(price: number): number {
  return Math.round(price * 0.5 * 100) / 100;
}

export function formatSalePrice(price: number, currency: string): string {
  return formatPrice(salePrice(price), currency);
}

async function fetchCatalogue(): Promise<AcademyCourse[]> {
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";
  if (!anonKey) return [];

  const url =
    `${SUPABASE_URL}/rest/v1/courses` +
    `?select=${encodeURIComponent(CATALOGUE_FIELDS)}` +
    `&status=in.(published,coming_soon)` +
    `&order=sort_order.asc,created_at.asc`;

  try {
    const res = await fetch(url, {
      headers: {
        apikey: anonKey,
        Authorization: `Bearer ${anonKey}`,
      },
      // Revalidate the catalogue every 60 seconds, so an Academy change
      // (price, name, status, image) shows on the main site shortly
      // after JP Smart Solutions Ltd saves it, no redeploy needed.
      next: { revalidate: 60 },
    });
    if (!res.ok) return [];
    const data = (await res.json()) as AcademyCourse[];
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

/** Live catalogue: published + coming_soon courses from the Academy. */
export async function getAcademyCourses(): Promise<AcademyCourse[]> {
  return fetchCatalogue();
}

/** One live course by slug, or null when it is not in the catalogue. */
export async function getAcademyCourse(
  slug: string
): Promise<AcademyCourse | null> {
  const courses = await fetchCatalogue();
  return courses.find((c) => c.slug === slug) ?? null;
}
