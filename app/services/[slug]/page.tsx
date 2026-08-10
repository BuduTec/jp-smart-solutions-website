import { services, site, whatsappMessage } from "../../../lib/data";
import { notFound } from "next/navigation";
import Link from "next/link";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);

  return {
    title: service?.title || "Engineering Service",
    description: service?.summary,
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);

  if (!service) return notFound();

  return (
    <main>
      <section className="section bg-jplight">
        <div className="container-jp max-w-4xl">
          <div className="eyebrow">JP Smart Solutions Ltd</div>

          <h1 className="mt-3 text-4xl font-black md:text-5xl">
            {service.title}
          </h1>

          <p className="mt-5 text-lg leading-8 text-jpmuted">
            {service.summary}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              className="btn btn-primary"
              href={whatsappMessage(service.title)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Discuss your requirement
            </a>

            <a
              className="btn btn-outline"
              href={`tel:${site.phone.replace(/\s/g, "")}`}
            >
              Call {site.phone}
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-jp grid gap-10 md:grid-cols-[1fr_.8fr]">
          <div>
            <h2 className="text-2xl font-black">Scope of service</h2>

            <ul className="mt-6 grid gap-4">
              {service.bullets.map((bullet) => (
                <li className="card p-5 font-bold" key={bullet}>
                  {bullet}
                </li>
              ))}
            </ul>
          </div>

          <aside className="card h-fit p-7">
            <div className="eyebrow">Service area</div>

            <h3 className="mt-2 text-xl font-black">
              Port Harcourt & Nigeria
            </h3>

            <p className="mt-3 text-sm leading-7 text-jpmuted">
              Based in Rumuodara, Port Harcourt, with service reach across
              selected Nigerian markets including Lagos, Abuja, Owerri and
              Akwa Ibom.
            </p>

            <Link href="/contact" className="mt-5 btn btn-dark w-full">
              Send an enquiry
            </Link>
          </aside>
        </div>
      </section>
    </main>
  );
}
