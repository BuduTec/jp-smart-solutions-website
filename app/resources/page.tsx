import { site } from "../../lib/data";

export const metadata = { title: "Engineering Resources" };

export default function Resources() {
  return (
    <main>
      <section className="section bg-jplight">
        <div className="container-jp">
          <div className="eyebrow">Engineering Resources</div>
          <h1 className="mt-4 max-w-4xl text-4xl font-black md:text-5xl">
            Technical content designed to earn attention before asking for the sale.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-jpmuted">
            Our engineering articles live on the JP Smart Solutions Knowledge
            Hub — power-system engineering, ETAP, protection, instrumentation
            and technical training, written for engineers who do the work.
          </p>
          <div className="mt-8">
            <a href={site.blog} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Visit the Knowledge Hub
            </a>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container-jp max-w-4xl">
          <h2 className="text-2xl font-black">What the Knowledge Hub covers</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {[
              "Load flow analysis — why a power-system model is only as useful as the assumptions behind it.",
              "Power system protection — relay coordination, protection zones and practical settings.",
              "ETAP training — what engineers should actually learn before relying on ETAP study results.",
              "Solar PV design — the engineering decisions behind sizing, inverter selection and system modelling.",
            ].map((item) => (
              <div className="card p-6" key={item}>
                {item}
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm leading-7 text-jpmuted">
            Read the articles on the Knowledge Hub at{" "}
            <a href={site.blog} target="_blank" rel="noopener noreferrer" className="font-bold text-jpblue">
              blog.jpsmartsolutions.com
            </a>
            .
          </p>
        </div>
      </section>
    </main>
  );
}
