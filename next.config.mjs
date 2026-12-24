/** @type {import('next').NextConfig} */

// Legacy URLs reported as 404s in Google Search Console. Each old slug is
// covered at the root and under the former /services and /academy prefixes,
// and sent permanently to the closest live course page.
const legacyRedirects = [
  {
    slug: "etap-sld-modelling",
    destination: "/academy/power-system-analysis-using-etap-software",
  },
  {
    slug: "power-system-analysis",
    destination: "/academy/power-system-analysis-using-etap-software",
  },
  {
    slug: "solar-pv-systems",
    destination: "/academy/solar-pv-system-design-using-etap-software",
  },
];

const nextConfig = {
  images: { unoptimized: true },
  reactStrictMode: true,
  async redirects() {
    return legacyRedirects.flatMap(({ slug, destination }) =>
      ["", "/services", "/academy"].map((prefix) => ({
        source: `${prefix}/${slug}`,
        destination,
        permanent: true,
      }))
    );
  },
};
export default nextConfig;
