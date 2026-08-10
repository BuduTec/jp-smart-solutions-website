import { courses, whatsappMessage } from "../../../lib/data";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return courses.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = courses.find((item) => item.slug === slug);

  return {
    title: course?.title || "Engineering Training",
    description:
      `${course?.title || "Engineering training"} by JP Smart Solutions Ltd. Online practical engineering training.`,
  };
}

export default async function CoursePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = courses.find((item) => item.slug === slug);

  if (!course) return notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.title,
    provider: {
      "@type": "Organization",
      name: "JP Smart Solutions Ltd",
      url: "https://jpsmartsolutions.com",
    },
    courseMode: "online",
    offers: {
      "@type": "Offer",
      priceCurrency: "UGX",
      price: course.price.replace(/[^0-9.]/g, ""),
    },
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="section bg-jplight">
        <div className="container-jp grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <div className="eyebrow">{course.category}</div>

            <h1 className="mt-3 text-4xl font-black md:text-5xl">
              {course.title}
            </h1>

            <p className="mt-5 text-lg leading-8 text-jpmuted">
              Online, practical engineering training from JP Smart Solutions
              Ltd.
            </p>

            <div className="mt-6 text-3xl font-black">{course.price}</div>

            <p className="mt-1 text-xs text-slate-500">
              Displayed price from the Selar storefront supplied for this MVP.
              Confirm the current price before payment.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={whatsappMessage(course.title)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Ask on WhatsApp
              </a>

              <a
                href={course.selar}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-dark"
              >
                Open Selar
              </a>
            </div>
          </div>

          <img
            src={course.image}
            alt={course.title}
            className="h-[380px] w-full rounded-3xl object-cover shadow-soft"
          />
        </div>
      </section>

      <section className="section">
        <div className="container-jp max-w-4xl">
          <h2 className="text-3xl font-black">
            What this training is designed to help you do
          </h2>

          <div className="mt-7 grid gap-4 md:grid-cols-2">
            {[
              "Understand the engineering concepts behind the software and studies",
              "Work through practical engineering cases",
              "Interpret results instead of blindly accepting simulation outputs",
              "Build skills that can be applied to industrial and commercial power systems",
            ].map((item) => (
              <div className="card p-6" key={item}>
                {item}
              </div>
            ))}
          </div>

          <p className="mt-8 text-sm leading-7 text-jpmuted">
            For the most accurate syllabus, schedule and current price, contact
            JP Smart Solutions Ltd directly before enrolling.
          </p>
        </div>
      </section>
    </main>
  );
}
