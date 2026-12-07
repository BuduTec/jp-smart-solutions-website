export const metadata = {
  title: "About JP Smart Solutions Ltd",
  description:
    "About JP Smart Solutions Ltd, an indigenous engineering company focused on power systems, electrical/instrumentation engineering, procurement and training.",
};
import { TeamSection } from "../../components/team-section";
import { site } from "../../lib/data";

export default function About() {
  return (
    <main>
      <section className="section bg-jplight">
        <div className="container-jp max-w-4xl">
          <div className="eyebrow">About JP Smart Solutions Ltd</div>
          <h1 className="mt-3 text-4xl font-black md:text-5xl">
            Engineering solutions built around analysis, practical execution and skills development.
          </h1>
          <p className="mt-6 text-lg leading-8 text-jpmuted">
            JP Smart Solutions Ltd is a dynamic and innovative indigenous engineering company
            committed to delivering top-tier, cutting-edge solutions across various domains of
            electrical/instrumentation and mechanical engineering. With a team of seasoned
            professionals and a passion for excellence, we provide tailored services that meet
            the highest industry standards. Our mission is to bridge technology gaps in
            industrial, commercial, and academic sectors by deploying intelligent systems and
            promoting sustainable engineering practices.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4 text-sm md:grid-cols-4">
            <div className="card p-4">
              <div className="text-xl font-black text-jpblue">2025</div>
              <div className="mt-1 text-jpmuted">Founded</div>
            </div>
            <div className="card p-4">
              <div className="text-xl font-black text-jpblue">2–10</div>
              <div className="mt-1 text-jpmuted">Employees</div>
            </div>
            <div className="card p-4">
              <div className="text-xl font-black text-jpblue">Privately held</div>
              <div className="mt-1 text-jpmuted">Company type</div>
            </div>
            <div className="card p-4">
              <div className="text-xl font-black text-jpblue">1,412</div>
              <div className="mt-1 text-jpmuted">
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-jpblue"
                >
                  LinkedIn followers
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container-jp grid gap-8 md:grid-cols-3">
          <div className="card p-7">
            <h2 className="font-black text-xl">Engineering</h2>
            <p className="mt-3 text-sm leading-7 text-jpmuted">
              Power systems, electrical/instrumentation and project support.
            </p>
          </div>
          <div className="card p-7">
            <h2 className="font-black text-xl">Technology</h2>
            <p className="mt-3 text-sm leading-7 text-jpmuted">
              ETAP, AutoCAD, MATLAB and technical engineering workflows.
            </p>
          </div>
          <div className="card p-7">
            <h2 className="font-black text-xl">Training</h2>
            <p className="mt-3 text-sm leading-7 text-jpmuted">
              Practical online training for engineers, graduates and students.
            </p>
          </div>
        </div>
      </section>
      <TeamSection />
    </main>
  );
}
