import Link from "next/link";
import { ArrowRight } from "lucide-react";

const posts = [
  ["Load Flow Analysis", "Why a power-system model is only as useful as the assumptions behind it."],
  ["Power System Protection", "Understanding relay coordination, protection zones and practical settings."],
  ["ETAP Training", "What engineers should actually learn before relying on ETAP study results."],
  ["Solar PV Design", "The engineering decisions behind sizing, inverter selection and system modelling."]
];

export const metadata = { title: "Engineering Resources" };

export default function Resources() {
  return (
    <section className="container-x py-20">
      <div className="eyebrow">Engineering Resources</div><h1 className="mt-4 max-w-4xl text-5xl font-black tracking-tight text-navy sm:text-6xl">Technical content designed to earn attention before asking for the sale.</h1><p className="mt-6 max-w-2xl text-lg leading-8 text-muted">A future SEO content hub for power-system engineering, ETAP, protection, instrumentation and technical training.</p>
      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {posts.map(([title, desc]) => <article key={title} className="rounded-3xl border border-line p-7 shadow-card"><div className="text-xs font-black uppercase tracking-widest text-electric">Engineering insight</div><h2 className="mt-3 text-2xl font-black text-navy">{title}</h2><p className="mt-3 leading-7 text-muted">{desc}</p><Link href="/contact" className="mt-6 inline-flex items-center gap-2 text-sm font-black text-electric">Discuss this topic <ArrowRight size={16}/></Link></article>)}
      </div>
    </section>
  );
}