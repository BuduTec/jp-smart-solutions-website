"use client";

import { useState } from "react";
import { ChevronDown, GraduationCap, Linkedin, MapPin } from "lucide-react";
import { teamMembers } from "../lib/projects";

export function TeamSection() {
  const [expanded, setExpanded] = useState(false);
  const [imgError, setImgError] = useState(false);
  const member = teamMembers[0];

  return (
    <section className="section bg-jplight">
      <div className="container-jp">
        <div className="max-w-3xl">
          <div className="eyebrow">Our team</div>
          <h2 className="mt-3 text-3xl font-black md:text-4xl">The people behind the engineering.</h2>
          <p className="mt-3 text-slate-600">
            JP Smart Solutions Ltd is led by a power systems specialist. Meet the director — and
            watch this space as the team grows.
          </p>
        </div>

        <div className="mt-10 max-w-2xl">
          <article className="card overflow-hidden">
            <div className="flex flex-col gap-6 p-6 sm:flex-row md:p-8">
              {imgError ? (
                <div className="flex h-40 w-40 shrink-0 items-center justify-center rounded-2xl bg-jpblue text-4xl font-black text-white">
                  JE
                </div>
              ) : (
                <img
                  src={member.photo}
                  alt={member.name}
                  onError={() => setImgError(true)}
                  className="h-40 w-40 shrink-0 rounded-2xl object-cover"
                />
              )}
              <div>
                <h3 className="text-2xl font-black">{member.name}</h3>
                <p className="mt-1 font-bold text-jpblue">{member.role}</p>
                <p className="mt-3 text-sm leading-7 text-jpmuted">{member.bio}</p>
                <div className="mt-4 flex flex-wrap gap-4 text-xs font-semibold text-slate-600">
                  <span className="flex items-center gap-1.5">
                    <GraduationCap size={15} className="text-jpblue" /> {member.education}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin size={15} className="text-jpblue" /> {member.location}
                  </span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setExpanded((v) => !v)}
              aria-expanded={expanded}
              className="flex w-full items-center justify-between border-t border-slate-100 px-6 py-4 text-sm font-bold text-jpdark transition hover:bg-jplight md:px-8"
            >
              {expanded ? "Hide details" : "See more about Jesse"}
              <ChevronDown
                size={17}
                className={`text-jpblue transition-transform ${expanded ? "rotate-180" : ""}`}
              />
            </button>

            {expanded && (
              <div className="border-t border-slate-100 px-6 py-6 md:px-8">
                <p className="text-sm leading-7 text-slate-700">{member.about}</p>
                <h4 className="mt-6 text-sm font-black uppercase tracking-wide text-jpdark">
                  Areas of expertise
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {member.expertise.map((e) => (
                    <span
                      key={e}
                      className="rounded-full bg-jpblue px-4 py-2 text-sm font-bold text-white"
                    >
                      {e}
                    </span>
                  ))}
                </div>
                <h4 className="mt-6 text-sm font-black uppercase tracking-wide text-jpdark">
                  Experience
                </h4>
                <ul className="mt-3 grid gap-3">
                  {member.experience.map((x) => (
                    <li key={x.company} className="text-sm leading-6 text-slate-700">
                      <span className="font-bold text-jpdark">{x.role}</span> — {x.company}
                      <span className="block text-xs font-semibold text-jpmuted">{x.period}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={member.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-jpblue"
                >
                  <Linkedin size={16} /> Connect with {member.name.split(" ")[0]} on LinkedIn
                </a>
              </div>
            )}
          </article>

          <p className="mt-6 text-sm leading-6 text-jpmuted">
            The team is growing. More members will be introduced here as they join JP Smart
            Solutions Ltd.
          </p>
        </div>
      </div>
    </section>
  );
}
