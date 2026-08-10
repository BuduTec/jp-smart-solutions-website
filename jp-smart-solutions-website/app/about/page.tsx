export const metadata = { title: "About JP Smart Solutions Ltd" };

export default function About() {
  return (
    <>
      <section className="bg-soft py-20"><div className="container-x"><div className="eyebrow">About JP Smart Solutions</div><h1 className="mt-4 max-w-4xl text-5xl font-black tracking-tight text-navy sm:text-6xl">Engineering expertise with a practical mindset.</h1><p className="mt-6 max-w-2xl text-lg leading-8 text-muted">JP Smart Solutions Ltd is an indigenous engineering company focused on electrical/instrumentation and mechanical engineering solutions, power systems, project development, procurement and technical training.</p></div></section>
      <section className="container-x grid gap-12 py-20 lg:grid-cols-2">
        <div><div className="eyebrow">Positioning</div><h2 className="section-title">Bridge technology gaps. Build better systems. Build better engineers.</h2><p className="section-copy">The company’s public professional presence emphasizes tailored engineering solutions and practical training across industrial, commercial and academic applications.</p></div>
        <div className="rounded-3xl bg-navy p-8 text-white"><div className="text-xs font-bold uppercase tracking-widest text-cyan">Core capabilities</div><div className="mt-6 grid gap-3">{["Power systems", "Electrical engineering", "Instrumentation", "ETAP", "AutoCAD", "MATLAB", "Procurement", "Project development", "Training & certification", "Technical services"].map(x => <div key={x} className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold">{x}</div>)}</div></div>
      </section>
    </>
  );
}