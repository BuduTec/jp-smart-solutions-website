import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProjectsSection } from "../../components/projects-section";
import { site } from "../../lib/data";

export const metadata: Metadata = {
  title: "Projects | JP Smart Solutions Ltd",
  description:
    "Real engineering work by JP Smart Solutions Ltd: power system studies for a cement plant, solar PV design, conference papers and hands-on ETAP training — documented from the company's own published work.",
  alternates: { canonical: "https://jpsmartsolutions.com/projects" },
};

export default function ProjectsPage() {
  return (
    <main>
      <section className="section bg-jplight">
        <div className="container-jp max-w-4xl">
          <div className="eyebrow">Projects</div>
          <h1 className="mt-3 text-4xl font-black md:text-5xl">
            Work we have done — and the numbers behind it.
          </h1>
          <p className="mt-6 text-lg leading-8 text-jpmuted">
            Every project here is drawn from JP Smart Solutions Ltd&apos;s own published work on
            Facebook: power system studies, solar PV design, conference presentations and
            practical training. Filter by category, then tap a project to see the findings and the
            original post.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="btn btn-dark text-sm">
              Follow us on Facebook <ArrowRight size={15} />
            </a>
            <Link href="/contact" className="btn btn-outline text-sm">
              Discuss your project
            </Link>
          </div>
        </div>
      </section>
      <ProjectsSection />
    </main>
  );
}
