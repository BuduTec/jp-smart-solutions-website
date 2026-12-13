import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Facebook, Mail, PenLine } from "lucide-react";
import { TestimonialsSection } from "../../components/testimonials-section";
import { site } from "../../lib/data";

export const metadata: Metadata = {
  title: "Testimonials | JP Smart Solutions Ltd",
  description:
    "Reviews from training participants and clients of JP Smart Solutions Ltd. JP Smart Solutions Ltd is collecting reviews. If you have worked with JP Smart Solutions Ltd, share your experience.",
  alternates: { canonical: "https://jpsmartsolutions.com/testimonials" },
};

const steps = [
  {
    icon: PenLine,
    title: "1. Work with JP Smart Solutions Ltd",
    text: "Join a training, commission a power system study, or meet JP Smart Solutions Ltd at a conference.",
  },
  {
    icon: Facebook,
    title: "2. Share your experience",
    text: "Tell JP Smart Solutions Ltd on Facebook or by email what the work changed for you.",
  },
  {
    icon: Mail,
    title: "3. See it here",
    text: "With your permission, your review is published on this page.",
  },
];

export default function TestimonialsPage() {
  return (
    <main>
      <section className="section bg-jplight">
        <div className="container-jp max-w-4xl">
          <div className="eyebrow">Testimonials</div>
          <h1 className="mt-3 text-4xl font-black md:text-5xl">
            Your experience with JP Smart Solutions Ltd belongs here.
          </h1>
          <p className="mt-6 text-lg leading-8 text-jpmuted">
            JP Smart Solutions Ltd is collecting reviews from training participants and clients.
            No reviews have been published yet. The cards below are open spaces for real
            reviews: nothing there was written by a client. When the first real reviews
            arrive, they will appear here.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={site.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-dark text-sm"
            >
              <Facebook size={16} /> Share your experience <ArrowRight size={15} />
            </a>
            <Link href="/contact" className="btn btn-outline text-sm">
              Contact JP Smart Solutions Ltd
            </Link>
          </div>
        </div>
      </section>

      <TestimonialsSection onTestimonialsPage />

      <section className="section bg-jplight">
        <div className="container-jp">
          <div className="max-w-3xl">
            <div className="eyebrow">How it works</div>
            <h2 className="mt-3 text-3xl font-black md:text-4xl">
              How your review gets here.
            </h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {steps.map((s) => (
              <article key={s.title} className="card p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-jplight text-jpblue">
                  <s.icon size={21} />
                </span>
                <h3 className="mt-4 text-lg font-black">{s.title}</h3>
                <p className="mt-2 text-sm leading-7 text-jpmuted">{s.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
