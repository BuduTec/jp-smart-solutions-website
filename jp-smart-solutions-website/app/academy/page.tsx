import Link from "next/link";
import { ArrowRight, Clock3, MonitorPlay } from "lucide-react";
import { courses } from "@/lib/data";

export const metadata = { title: "Engineering Academy" };

export default function Academy() {
  return (
    <>
      <section className="bg-navy py-20 text-white"><div className="container-x"><div className="eyebrow text-cyan">JP Smart Engineering Academy</div><h1 className="mt-4 max-w-4xl text-5xl font-black tracking-tight sm:text-6xl">Practical engineering training for people who want to understand the work.</h1><p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">Online programs covering ETAP, power-system analysis, protection, optimization and solar PV system design.</p></div></section>
      <section className="container-x py-20">
        <div className="flex items-end justify-between gap-6"><div><div className="eyebrow">Course catalogue</div><h2 className="section-title">Choose your next technical skill.</h2></div></div>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {courses.map(c => <Link key={c.slug} href={`/academy/${c.slug}`} className="group rounded-3xl border border-line bg-white p-7 shadow-card transition hover:-translate-y-1">
            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-electric">{c.tag}</span>
            <h3 className="mt-5 text-2xl font-black text-navy">{c.title}</h3>
            <p className="mt-3 text-sm leading-6 text-muted">{c.desc}</p>
            <div className="mt-6 flex flex-wrap gap-3 text-xs font-bold text-slate-600"><span className="flex items-center gap-1"><MonitorPlay size={14}/> Online</span><span className="flex items-center gap-1"><Clock3 size={14}/> Cohort-based</span></div>
            <div className="mt-7 flex items-center gap-2 text-sm font-black text-electric">View details <ArrowRight size={16}/></div>
          </Link>)}
        </div>
      </section>
    </>
  );
}