import { getAcademyCourse, getAcademyCourses, courseImage, formatPrice, formatSalePrice } from "../../../lib/academy";
import { site, whatsappMessage } from "../../../lib/data";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  const courses = await getAcademyCourses();
  return courses.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = await getAcademyCourse(slug);

  return {
    title: course?.title || "Engineering Training",
    description:
      `${course?.title || "Engineering training"} by JP Smart Solutions Ltd. Live online practical engineering training.`,
  };
}

export default async function CoursePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = await getAcademyCourse(slug);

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
      priceCurrency: course.currency,
      price: course.price,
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
            {course.category && <div className="eyebrow">{course.category}</div>}

            <h1 className="mt-3 text-4xl font-black md:text-5xl">
              {course.title}
            </h1>

            <p className="mt-5 text-lg leading-8 text-jpmuted">
              Live online training on Google Meet, with recordings shared
              after class.
            </p>

            {course.short_description && (
              <p className="mt-3 text-base leading-7 text-jpmuted">
                {course.short_description}
              </p>
            )}

            <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold text-slate-600">
              <span className="rounded-full bg-white px-3 py-1">{course.mode || "Online"}</span>
              <span className="rounded-full bg-white px-3 py-1">{course.duration_text || "Online"}</span>
              {course.status === "coming_soon" && (
                <span className="rounded-full bg-amber-100 px-3 py-1 text-amber-800">Coming soon</span>
              )}
            </div>

            <div className="mt-6 flex items-baseline gap-3">
              <span className="text-3xl font-black text-green-700">{formatSalePrice(course.price, course.currency)}</span>
              <span className="text-xl font-bold text-slate-400 line-through">{formatPrice(course.price, course.currency)}</span>
              <span className="rounded-full bg-green-100 px-2 py-1 text-[11px] font-black uppercase tracking-wide text-green-700">Green Friday −50%</span>
            </div>
            <p className="mt-1 text-xs text-slate-500">Sale price valid Fridays in December only.</p>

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
                href={site.academy}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-dark"
              >
                Enrol on the Academy
              </a>
            </div>
          </div>

          <img
            src={courseImage(course)}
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

          {course.description && (
            <p className="mt-8 text-base leading-8 text-jpmuted">
              {course.description}
            </p>
          )}

          <p className="mt-8 text-sm leading-7 text-jpmuted">
            For the most accurate syllabus, schedule and current price, contact
            JP Smart Solutions Ltd directly before enrolling.
          </p>
        </div>
      </section>
    </main>
  );
}
