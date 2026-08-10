import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { courses } from "@/lib/data";

export function generateStaticParams() { return courses.map(c => ({ slug: c.slug })); }

export default function CoursePage({ params }: { params: { slug: string } }) {
  const course = courses.find(c => c.slug === params.slug);
  if (!course) notFound();
  return (
    <>
      <section className="bg-navy py-20 text-white"><div className="container-x"><div className="eyebrow text-cyan">{course.tag} • Online Training</div><h1 className="mt-4 max-w-4xl text-5xl font-black tracking-tight sm:text-6xl">{course.title}</h1><p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">{course.desc}</p><div className="mt-8 flex flex-col gap-3 sm:flex-row"><Link href="/contact" className="btn-primary">Enquire / Enroll <ArrowRight size={17}/></Link><Link href="/academy" className="btn-secondary">Back to Academy</Link></div></div></section>
      <section className="container-x grid gap-10 py-20 lg:grid-cols-[1fr_360px]">
        <div><div className="eyebrow">What you'll learn</div><h2 className="section-title">Applied skills, not just software buttons.</h2><div className="mt-8 grid gap-3">{course.topics.map(t => <div key={t} className="flex items-center gap-3 rounded-2xl border border-line p-4"><CheckCircle2 size={18} className="text-electric"/><span className="font-semibold">{t}</span></div>)}</div><div className="mt-12 rounded-3xl bg-soft p-7"><h3 className="text-xl font-black text-navy">A better training experience</h3><p className="mt-3 leading-7 text-muted">The course pages are structured to explain the outcome, curriculum and next step clearly. For the demo, enrollment can be routed to the existing checkout flow; the production version can replace that dependency with a first-party learning and payment system.</p></div></div>
        <aside className="h-fit rounded-3xl border border-line bg-white p-7 shadow-card"><div className="text-xs font-black uppercase tracking-widest text-electric">Course enquiry</div><h3 className="mt-3 text-2xl font-black text-navy">Ready to learn?</h3><p className="mt-3 text-sm leading-6 text-muted">Ask about the next cohort, delivery format, pricing and access to recordings where applicable.</p><Link href="/contact" className="btn-primary mt-6 w-full">Contact the Academy</Link></aside>
      </section>
    </>
  );
}