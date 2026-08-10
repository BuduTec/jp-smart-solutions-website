import Link from "next/link";
import { ArrowRight, CheckCircle2, ChevronRight, Factory, GraduationCap, ShieldCheck, Zap } from "lucide-react";
import { courses, services } from "@/lib/data";

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-electric/30 blur-3xl" />
        <div className="container-x relative grid min-h-[680px] items-center gap-14 py-20 lg:grid-cols-[1.05fr_.95fr]">
          <div>
            <div className="eyebrow text-cyan">Engineering • Power Systems • Technical Training</div>
            <h1 className="mt-5 max-w-4xl text-5xl font-black leading-[.98] tracking-[-.04em] sm:text-6xl lg:text-7xl">
              Engineering intelligence for systems that have to work.
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300">
              JP Smart Solutions Ltd provides power-system engineering, electrical and instrumentation services, technical procurement and practical professional training from Port Harcourt, Nigeria.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/services" className="btn-primary">Explore Engineering Services <ArrowRight size={17}/></Link>
              <Link href="/academy" className="btn-secondary">Explore the Academy</Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-7 gap-y-3 text-sm text-slate-300">
              <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-cyan"/> Practical engineering</span>
              <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-cyan"/> ETAP-focused training</span>
              <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-cyan"/> Nigeria + online</span>
            </div>
          </div>
          <div className="relative">
            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-4 shadow-2xl backdrop-blur">
              <div className="rounded-[1.5rem] bg-white p-6 text-navy">
                <div className="flex items-center justify-between border-b border-line pb-5">
                  <div><div className="text-xs font-bold uppercase tracking-widest text-electric">Power System Intelligence</div><div className="mt-1 font-black">From model → study → decision</div></div>
                  <Zap className="text-electric" />
                </div>
                <div className="mt-6 grid gap-3">
                  {["Load Flow Analysis", "Short-Circuit Analysis", "Protection Coordination", "Motor Starting", "Stability & Optimization"].map((x, i) => (
                    <div key={x} className="flex items-center justify-between rounded-xl bg-soft p-4">
                      <span className="text-sm font-bold">{x}</span><span className="text-xs font-semibold text-muted">0{i+1}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 rounded-2xl bg-navy p-5 text-white">
                  <div className="text-xs uppercase tracking-widest text-cyan">Engineering Academy</div>
                  <div className="mt-2 text-xl font-black">Learn the tools. Understand the system.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-white">
        <div className="container-x grid gap-6 py-8 sm:grid-cols-3">
          <div className="flex gap-4"><div className="rounded-xl bg-blue-50 p-3 text-electric"><Factory/></div><div><div className="font-black">Engineering Services</div><p className="mt-1 text-sm text-muted">Project, power-system and technical solutions.</p></div></div>
          <div className="flex gap-4"><div className="rounded-xl bg-blue-50 p-3 text-electric"><GraduationCap/></div><div><div className="font-black">Professional Training</div><p className="mt-1 text-sm text-muted">Practical online engineering courses.</p></div></div>
          <div className="flex gap-4"><div className="rounded-xl bg-blue-50 p-3 text-electric"><ShieldCheck/></div><div><div className="font-black">Technical Confidence</div><p className="mt-1 text-sm text-muted">Built around applied engineering problems.</p></div></div>
        </div>
      </section>

      <section className="container-x py-24">
        <div className="eyebrow">What we do</div>
        <h2 className="section-title">Two ways JP Smart Solutions creates value.</h2>
        <p className="section-copy">Engineering solutions for organizations and practical technical training for people who need to understand how the work is actually done.</p>
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <Link href="/services" className="group rounded-3xl bg-soft p-8 transition hover:-translate-y-1 hover:shadow-soft sm:p-10">
            <div className="text-sm font-bold text-electric">01 / ENGINEERING</div>
            <h3 className="mt-4 text-3xl font-black text-navy">Solve the engineering problem.</h3>
            <p className="mt-4 leading-7 text-muted">From power-system studies and protection to electrical/instrumentation work, procurement, maintenance and project execution.</p>
            <div className="mt-7 flex items-center gap-2 text-sm font-black text-electric">View engineering services <ArrowRight size={16}/></div>
          </Link>
          <Link href="/academy" className="group rounded-3xl bg-navy p-8 text-white transition hover:-translate-y-1 hover:shadow-soft sm:p-10">
            <div className="text-sm font-bold text-cyan">02 / ACADEMY</div>
            <h3 className="mt-4 text-3xl font-black">Build the engineering capability.</h3>
            <p className="mt-4 leading-7 text-slate-300">Learn ETAP, power-system analysis, protection, optimization and solar PV system design through practical online training.</p>
            <div className="mt-7 flex items-center gap-2 text-sm font-black text-cyan">Explore training <ArrowRight size={16}/></div>
          </Link>
        </div>
      </section>

      <section className="bg-soft py-24">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div><div className="eyebrow">Featured training</div><h2 className="section-title">Learn the tools engineers actually use.</h2></div>
            <Link href="/academy" className="text-sm font-black text-electric">View all courses →</Link>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {courses.slice(0, 6).map((course) => (
              <Link href={`/academy/${course.slug}`} key={course.slug} className="rounded-2xl border border-line bg-white p-6 shadow-card transition hover:-translate-y-1">
                <div className="flex items-center justify-between"><span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-electric">{course.tag}</span><ChevronRight size={18} className="text-muted"/></div>
                <h3 className="mt-5 text-xl font-black text-navy">{course.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">{course.desc}</p>
                <div className="mt-5 text-sm font-black text-electric">View course →</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-24">
        <div className="rounded-[2rem] bg-electric p-8 text-white sm:p-12 lg:flex lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="text-xs font-bold uppercase tracking-[.18em] text-blue-100">Have a technical requirement?</div>
            <h2 className="mt-3 text-3xl font-black sm:text-4xl">Let's talk about the engineering problem before we talk about the solution.</h2>
            <p className="mt-4 leading-7 text-blue-100">Tell JP Smart Solutions what you need. The team can assess the requirement and discuss the appropriate next step.</p>
          </div>
          <Link href="/contact" className="mt-7 shrink-0 rounded-full bg-white px-6 py-3 text-sm font-black text-electric lg:mt-0">Start a conversation</Link>
        </div>
      </section>
    </>
  );
}