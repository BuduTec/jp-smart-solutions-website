import { locations } from "../../../lib/data";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return Object.keys(locations).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const location = locations[slug];

  return {
    title: `Engineering Services in ${location?.name || "Nigeria"}`,
    description: location?.intro,
  };
}

export default async function LocationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const location = locations[slug];

  if (!location) return notFound();

  return (
    <main>
      <section className="section bg-jplight">
        <div className="container-jp max-w-4xl">
          <div className="eyebrow">Service Area</div>

          <h1 className="mt-3 text-4xl font-black md:text-5xl">
            {location.intro}
          </h1>

          <p className="mt-5 text-lg leading-8 text-jpmuted">
            {location.body}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-jp grid gap-5 md:grid-cols-3">
          {[
            "Power System Design & Analysis",
            "Power System Protection",
            "Engineering Training & Certification",
            "Technical Services",
            "Technical Procurement",
            "Electrical/Instrumentation Engineering",
          ].map((service) => (
            <div className="card p-6 font-black" key={service}>
              {service}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
