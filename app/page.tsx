import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin, Phone, GraduationCap, ShieldCheck, Factory } from "lucide-react";
import { services, site, whatsappMessage } from "../lib/data";
import { getAcademyCourses } from "../lib/academy";
import { CourseCard } from "../components/course-card";
import { SaleBanner } from "../components/sale-banner";
import { ProjectsSection } from "../components/projects-section";
import { TeamSection } from "../components/team-section";
import { TestimonialsSection } from "../components/testimonials-section";

export default async function Home() {
  const courses = await getAcademyCourses();
  const featured = courses.slice(0, 6);
  const jsonLd = {
    "@context":"https://schema.org",
    "@type":"ProfessionalService",
    name:site.name,
    url:site.domain,
    telephone:site.phone,
    email:site.email,
    address:{"@type":"PostalAddress","streetAddress":"Rumuruji Street, Rumuodara","addressLocality":"Port Harcourt","addressRegion":"Rivers State","addressCountry":"NG"},
    areaServed: site.areas,
    openingHours:"Mo-Fr 08:00-17:00",
    description:"Power system engineering, technical services, procurement and engineering training."
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(jsonLd)}} />
      <main>
        <section className="hero-grid text-white">
          <div className="container-jp grid min-h-[650px] items-center gap-10 py-20 lg:grid-cols-[1.15fr_.85fr]">
            <div>
              <div className="eyebrow text-cyan-200">Power Systems • Engineering • Training</div>
              <h1 className="mt-5 max-w-4xl text-4xl font-black leading-tight md:text-6xl">Engineering decisions should be based on analysis, not assumptions.</h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200">JP Smart Solutions Ltd delivers power system design, analysis, protection, technical services, project development and practical engineering training for industrial, commercial and professional applications.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/services" className="btn bg-white text-jpdark">Explore Engineering Services <ArrowRight size={17}/></Link>
                <a href={site.academy} target="_blank" className="btn border border-white/30 bg-white/10 text-white">Explore Engineering Academy</a>
              </div>
              <div className="mt-8 flex flex-wrap gap-5 text-sm text-slate-200">
                <span className="flex items-center gap-2"><MapPin size={16}/> Rumuodara, Port Harcourt</span>
                <span className="flex items-center gap-2"><Phone size={16}/> {site.phone}</span>
              </div>
            </div>
            <div className="rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur">
              <img src="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1200&q=85" alt="Electrical power infrastructure" className="h-[360px] w-full rounded-2xl object-cover"/>
              <div className="grid grid-cols-3 gap-3 pt-4 text-center text-xs">
                <div><div className="text-2xl font-black">5+</div><div className="text-slate-300">Core areas</div></div>
                <div><div className="text-2xl font-black">ETAP</div><div className="text-slate-300">Practical training</div></div>
                <div><div className="text-2xl font-black">NG</div><div className="text-slate-300">Nigeria-based</div></div>
              </div>
            </div>
          </div>
        </section>

        <SaleBanner />

        <section className="section">
          <div className="container-jp">
            <div className="max-w-3xl">
              <div className="eyebrow">What we do</div>
              <h2 className="mt-3 text-3xl font-black md:text-4xl">From power system studies to field-ready engineering skills.</h2>
            </div>
            <div className="grid-auto mt-10">
              {services.map((s) => <article className="card p-6" key={s.slug}><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-jplight text-jpblue"><Factory size={21}/></div><h3 className="mt-5 text-xl font-extrabold">{s.title}</h3><p className="mt-3 text-sm leading-7 text-jpmuted">{s.summary}</p><Link href={`/services/${s.slug}`} className="mt-5 inline-flex items-center gap-2 font-bold text-jpblue">Explore <ArrowRight size={15}/></Link></article>)}
            </div>
          </div>
        </section>

        <section className="section bg-jplight">
          <div className="container-jp">
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div><div className="eyebrow">Engineering Academy</div><h2 className="mt-3 text-3xl font-black md:text-4xl">Learn the engineering skills employers actually use.</h2><p className="mt-3 max-w-2xl text-slate-600">Online training in ETAP, power systems, protection and solar PV design, built around practical engineering applications.</p></div>
              <Link href="/academy" className="btn btn-dark">View all trainings</Link>
            </div>
            <div className="grid-auto mt-10">{featured.length > 0 ? featured.map(c => <CourseCard key={c.slug} course={c}/>) : <p className="text-sm leading-7 text-slate-600">Courses are being prepared — new trainings appear here automatically as soon as they are added in the Academy.</p>}</div>
          </div>
        </section>

        <ProjectsSection />

        <TeamSection />

        <TestimonialsSection />

        <section className="section">
          <div className="container-jp grid gap-8 md:grid-cols-3">
            <div className="card p-7"><ShieldCheck className="text-jpblue"/><h3 className="mt-4 text-xl font-black">Engineering-led</h3><p className="mt-2 text-sm leading-7 text-jpmuted">Positioned around power systems, electrical/instrumentation engineering and technical problem solving.</p></div>
            <div className="card p-7"><GraduationCap className="text-jpblue"/><h3 className="mt-4 text-xl font-black">Practical training</h3><p className="mt-2 text-sm leading-7 text-jpmuted">Public training material shows practical work with ETAP, relay configuration and solar PV system design.</p></div>
            <div className="card p-7"><CheckCircle2 className="text-jpblue"/><h3 className="mt-4 text-xl font-black">Direct access</h3><p className="mt-2 text-sm leading-7 text-jpmuted">Call, email or start a WhatsApp enquiry directly from any service or training page.</p></div>
          </div>
        </section>

        <section className="section bg-jpdark text-white">
          <div className="container-jp flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div><div className="eyebrow text-cyan-300">Need an engineering solution?</div><h2 className="mt-3 text-3xl font-black">Tell us what you're trying to design, analyse, install or improve.</h2><p className="mt-3 max-w-2xl text-slate-300">Speak with JP Smart Solutions Ltd about your engineering requirement.</p></div>
            <a href={whatsappMessage()} target="_blank" className="btn bg-white text-jpdark">Start WhatsApp Enquiry <ArrowRight size={17}/></a>
          </div>
        </section>
      </main>
    </>
  );
}
