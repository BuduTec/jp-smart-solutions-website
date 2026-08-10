import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { services } from "@/lib/data";

export const metadata = { title: "Engineering Services" };

export default function Services() {
  return (
    <div>
      <section className="bg-navy py-20 text-white"><div className="container-x"><div className="eyebrow text-cyan">Engineering Services • Port Harcourt</div><h1 className="mt-4 max-w-4xl text-5xl font-black tracking-tight sm:text-6xl">Engineering support built around the system, not just the component.</h1><p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">Power-system studies, electrical and instrumentation work, project development, technical procurement, maintenance and process optimization.</p></div></section>
      <section className="container-x py-20">
        <div className="grid gap-5 md:grid-cols-2">
          {services.map((s, i) => <div key={s.slug} className="rounded-3xl border border-line p-7 shadow-card">
            <div className="text-xs font-black text-electric">0{i+1}</div><h2 className="mt-3 text-2xl font-black text-navy">{s.title}</h2><p className="mt-3 leading-7 text-muted">{s.desc}</p>
            <div className="mt-5 grid gap-2 text-sm font-semibold text-slate-700">
              {["Technical assessment", "Engineering documentation", "Practical implementation support"].map(x => <div key={x} className="flex items-center gap-2"><CheckCircle2 size={16} className="text-electric"/>{x}</div>)}
            </div>
            <Link href="/contact" className="mt-7 inline-flex items-center gap-2 text-sm font-black text-electric">Discuss this service <ArrowRight size={16}/></Link>
          </div>)}
        </div>
      </section>
    </div>
  );
}