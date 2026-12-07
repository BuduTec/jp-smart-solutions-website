"use client";

import { useEffect, useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  ExternalLink,
  Facebook,
  X,
} from "lucide-react";
import { projectCategories, projects, type Project } from "../lib/projects";

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const hasStudies = !!project.studies && project.studies.length > 0;
  const [studyIdx, setStudyIdx] = useState(0);
  const gallery = hasStudies ? project.studies![studyIdx].images : project.images;
  const [imgIdx, setImgIdx] = useState(0);

  useEffect(() => {
    setImgIdx(0);
  }, [studyIdx, project.slug]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const activeStudy = hasStudies ? project.studies![studyIdx] : null;
  const postUrl = activeStudy ? activeStudy.postUrl : project.postUrl;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center bg-black/70 p-0 sm:items-center sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
    >
      <div
        className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative bg-jpdark">
          <img
            src={gallery[Math.min(imgIdx, gallery.length - 1)]}
            alt={project.title}
            className="max-h-[380px] w-full object-contain"
          />
          <button
            onClick={onClose}
            aria-label="Close"
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white text-jpdark shadow-lg transition hover:scale-105"
          >
            <X size={18} />
          </button>
          {gallery.length > 1 && (
            <div className="absolute inset-x-0 bottom-0 flex justify-center gap-2 bg-gradient-to-t from-black/60 to-transparent px-4 pb-3 pt-8">
              {gallery.map((src, i) => (
                <button
                  key={src}
                  onClick={() => setImgIdx(i)}
                  aria-label={`View image ${i + 1}`}
                  className={`h-12 w-16 overflow-hidden rounded-md border-2 transition ${
                    i === imgIdx ? "border-white" : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                >
                  <img src={src} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="p-6 md:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-jplight px-3 py-1 text-xs font-bold text-jpblue">
              {project.category}
            </span>
            <span className="flex items-center gap-1 text-xs font-semibold text-jpmuted">
              <CalendarDays size={14} /> {project.dateLabel}
            </span>
          </div>
          <h3 className="mt-4 text-2xl font-black leading-snug md:text-3xl">{project.title}</h3>
          <p className="mt-4 text-sm leading-7 text-slate-700 md:text-base md:leading-8">
            {project.description}
          </p>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {project.stats.map((s) => (
              <div key={s.label} className="rounded-2xl bg-jplight p-4 text-center">
                <div className="text-xl font-black text-jpblue md:text-2xl">{s.value}</div>
                <div className="mt-1 text-[11px] font-semibold leading-4 text-jpmuted">{s.label}</div>
              </div>
            ))}
          </div>

          {hasStudies && (
            <div className="mt-8">
              <h4 className="text-sm font-black uppercase tracking-wide text-jpmuted">
                The four studies
              </h4>
              <div className="mt-3 flex flex-wrap gap-2" role="tablist" aria-label="Studies">
                {project.studies!.map((s, i) => (
                  <button
                    key={s.title}
                    role="tab"
                    aria-selected={i === studyIdx}
                    onClick={() => setStudyIdx(i)}
                    className={`rounded-full px-4 py-2 text-sm font-bold transition ${
                      i === studyIdx
                        ? "bg-jpblue text-white"
                        : "bg-jplight text-jpdark hover:bg-slate-200"
                    }`}
                  >
                    {s.title}
                  </button>
                ))}
              </div>
              <div className="mt-5 rounded-2xl border border-slate-200 p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h5 className="text-lg font-black">{activeStudy!.title}</h5>
                  <span className="text-xs font-semibold text-jpmuted">{activeStudy!.date}</span>
                </div>
                <ul className="mt-4 grid gap-2">
                  {activeStudy!.findings.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm leading-6 text-slate-700">
                      <CheckCircle2 size={16} className="mt-1 shrink-0 text-jpblue" />
                      {f}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 rounded-xl bg-jplight p-4 text-sm leading-6 text-slate-700">
                  <strong className="text-jpdark">Recommendation: </strong>
                  {activeStudy!.recommendation}
                </p>
              </div>
            </div>
          )}

          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-6">
            <a
              href={postUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary text-sm"
            >
              <Facebook size={16} /> See the original Facebook post <ExternalLink size={14} />
            </a>
            <button onClick={onClose} className="btn btn-outline text-sm">
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <article
      className="card group flex cursor-pointer flex-col overflow-hidden transition hover:-translate-y-1 hover:shadow-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-jpblue"
      onClick={onOpen}
      tabIndex={0}
      role="button"
      aria-label={`View details: ${project.title}`}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen();
        }
      }}
    >
      <div className="relative">
        <img
          src={project.images[0]}
          alt={project.title}
          loading="lazy"
          className="aspect-[4/3] w-full object-cover transition group-hover:scale-[1.03]"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-jpblue shadow">
          {project.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <span className="flex items-center gap-1 text-xs font-semibold text-jpmuted">
          <CalendarDays size={13} /> {project.dateLabel}
        </span>
        <h3 className="mt-2 text-lg font-black leading-snug">{project.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-6 text-jpmuted">{project.summary}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.stats.slice(0, 3).map((s) => (
            <span key={s.label} className="rounded-full bg-jplight px-3 py-1 text-xs font-bold text-jpdark">
              {s.value} <span className="font-semibold text-jpmuted">· {s.label}</span>
            </span>
          ))}
        </div>
        <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-jpblue">
          View project details <ArrowRight size={15} className="transition group-hover:translate-x-1" />
        </span>
      </div>
    </article>
  );
}

export function ProjectsSection() {
  const [filter, setFilter] = useState<(typeof projectCategories)[number]>("All");
  const [selected, setSelected] = useState<Project | null>(null);

  const visible =
    filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section className="section">
      <div className="container-jp">
        <div className="max-w-3xl">
          <div className="eyebrow">Our work</div>
          <h2 className="mt-3 text-3xl font-black md:text-4xl">
            Real engineering work, documented on the ground.
          </h2>
          <p className="mt-3 text-slate-600">
            Power system studies, solar design, conference papers and hands-on training — each
            project below is drawn from JP Smart Solutions Ltd&apos;s own published work. Tap any
            project to see the numbers, the findings and the original post.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by category">
          {projectCategories.map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={filter === c}
              onClick={() => setFilter(c)}
              className={`rounded-full px-4 py-2 text-sm font-bold transition ${
                filter === c
                  ? "bg-jpdark text-white"
                  : "border border-slate-300 bg-white text-jpdark hover:border-jpblue hover:text-jpblue"
              }`}
            >
              {c}
              {c !== "All" && (
                <span className="ml-2 text-xs opacity-70">
                  {projects.filter((p) => p.category === c).length}
                </span>
              )}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => (
            <ProjectCard key={p.slug} project={p} onOpen={() => setSelected(p)} />
          ))}
        </div>

        {visible.length === 0 && (
          <p className="mt-8 text-sm text-jpmuted">No projects in this category yet.</p>
        )}

        <p className="mt-8 text-xs leading-5 text-jpmuted">
          Project details and images are taken from JP Smart Solutions Ltd&apos;s Facebook Page
          posts. Client names are not shown where the original posts do not name them.
        </p>
      </div>

      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
