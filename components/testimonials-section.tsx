"use client";

import { useCallback, useEffect, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Facebook,
  GraduationCap,
  MessageSquarePlus,
  Pause,
  Play,
  Quote,
  Sun,
} from "lucide-react";
import {
  achievements,
  placeholders,
  reviews,
  type TestimonialAchievement,
  type TestimonialPlaceholder,
  type TestimonialReview,
} from "../lib/testimonials";
import { site } from "../lib/data";

type Slide =
  | { kind: "review"; review: TestimonialReview }
  | { kind: "placeholder"; placeholder: TestimonialPlaceholder };

// Real reviews replace the placeholders as soon as any exist in lib/testimonials.
const slides: Slide[] =
  reviews.length > 0
    ? reviews.map((review) => ({ kind: "review" as const, review }))
    : placeholders.map((placeholder) => ({
        kind: "placeholder" as const,
        placeholder,
      }));

const achievementIcons = {
  award: Award,
  training: GraduationCap,
  solar: Sun,
} as const;

const AUTO_ADVANCE_MS = 6000;

function PlaceholderCard({ placeholder }: { placeholder: TestimonialPlaceholder }) {
  return (
    <article className="card border-2 border-dashed border-jpblue/40 p-6 md:p-8">
      <div className="flex items-center justify-between gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-jplight text-jpblue">
          <MessageSquarePlus size={22} />
        </span>
        <span className="rounded-full bg-jplight px-3 py-1 text-xs font-bold text-jpblue">
          Awaiting a real review
        </span>
      </div>
      <h3 className="mt-5 text-xl font-black">For {placeholder.audience}</h3>
      <p className="mt-3 text-base leading-8 text-slate-700">{placeholder.invitation}</p>
      <p className="mt-2 text-sm leading-6 text-jpmuted">{placeholder.hint}</p>
      <a
        href={site.facebook}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-jpblue"
      >
        <Facebook size={16} /> Share your experience on Facebook{" "}
        <ArrowRight size={15} />
      </a>
    </article>
  );
}

function ReviewCard({ review }: { review: TestimonialReview }) {
  return (
    <article className="card p-6 md:p-8">
      <Quote size={28} className="text-jpblue" aria-hidden="true" />
      <blockquote className="mt-4 text-lg leading-8 text-slate-800 md:text-xl md:leading-9">
        {review.quote}
      </blockquote>
      <footer className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
        <div>
          <div className="font-black text-jpdark">{review.name}</div>
          <div className="mt-0.5 text-sm font-semibold text-jpmuted">
            {review.role} · {review.source} · {review.date}
          </div>
        </div>
        {review.postUrl && (
          <a
            href={review.postUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-bold text-jpblue"
          >
            See the original post <ExternalLink size={14} />
          </a>
        )}
      </footer>
    </article>
  );
}

function AchievementCard({ achievement }: { achievement: TestimonialAchievement }) {
  const Icon = achievementIcons[achievement.icon];
  return (
    <article className="card p-6">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-jplight text-jpblue">
          <Icon size={21} />
        </span>
        <div className="text-2xl font-black text-jpblue">{achievement.value}</div>
      </div>
      <h3 className="mt-4 text-base font-black leading-snug">{achievement.label}</h3>
      <p className="mt-2 text-sm leading-6 text-jpmuted">{achievement.detail}</p>
      <a href={achievement.blogUrl} className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-jpblue">Read the full post on our blog <ArrowRight size={15} /></a>
    </article>
  );
}

export function TestimonialsSection({ onTestimonialsPage = false }: { onTestimonialsPage?: boolean }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const goTo = useCallback(
    (i: number) => setIndex(((i % slides.length) + slides.length) % slides.length),
    []
  );
  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);

  // Auto-advance restarts its timer after every slide change, including manual ones.
  useEffect(() => {
    if (paused || reducedMotion || slides.length <= 1) return;
    const id = window.setTimeout(() => {
      if (!document.hidden) setIndex((i) => (i + 1) % slides.length);
    }, AUTO_ADVANCE_MS);
    return () => window.clearTimeout(id);
  }, [paused, reducedMotion, index]);

  const active = slides[index];
  const slideKey = active.kind === "review" ? `review-${active.review.name}` : `placeholder-${active.placeholder.id}`;

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    } else if (e.key === "Home") {
      e.preventDefault();
      goTo(0);
    } else if (e.key === "End") {
      e.preventDefault();
      goTo(slides.length - 1);
    }
  };

  return (
    <section className="section">
      <div className="container-jp">
        <div className="max-w-3xl">
          <div className="eyebrow">Testimonials</div>
          <h2 className="mt-3 text-3xl font-black md:text-4xl">
            Your experience with JP Smart Solutions Ltd belongs here.
          </h2>
          <p className="mt-3 text-slate-600">
            JP Smart Solutions Ltd is collecting reviews from training participants and clients.
            No reviews have been published yet. When the first real ones arrive, they will
            appear here. If you have worked with JP Smart Solutions Ltd, share your experience.
          </p>
        </div>

        <div
          className="mt-10 max-w-3xl"
          role="region"
          aria-roledescription="carousel"
          aria-label="Testimonials"
          tabIndex={0}
          onKeyDown={onKeyDown}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div aria-live="polite">
            <div key={slideKey} className="animate-[fade-in_.4s_ease]">
              {active.kind === "review" ? (
                <ReviewCard review={active.review} />
              ) : (
                <PlaceholderCard placeholder={active.placeholder} />
              )}
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <button
                onClick={prev}
                aria-label="Previous testimonial"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-jpdark transition hover:border-jpblue hover:text-jpblue focus:outline-none focus-visible:ring-2 focus-visible:ring-jpblue"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={next}
                aria-label="Next testimonial"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-jpdark transition hover:border-jpblue hover:text-jpblue focus:outline-none focus-visible:ring-2 focus-visible:ring-jpblue"
              >
                <ChevronRight size={18} />
              </button>
              <button
                onClick={() => setPaused((v) => !v)}
                aria-label={paused ? "Resume automatic slide rotation" : "Pause automatic slide rotation"}
                aria-pressed={paused}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-jpdark transition hover:border-jpblue hover:text-jpblue focus:outline-none focus-visible:ring-2 focus-visible:ring-jpblue"
              >
                {paused ? <Play size={16} /> : <Pause size={16} />}
              </button>
            </div>
            <div className="flex items-center gap-2">
              {slides.map((s, i) => (
                <button
                  key={s.kind === "review" ? `review-${s.review.name}` : `placeholder-${s.placeholder.id}`}
                  aria-current={i === index}
                  aria-label={`Show slide ${i + 1} of ${slides.length}`}
                  onClick={() => goTo(i)}
                  className={`h-2.5 rounded-full transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-jpblue ${
                    i === index ? "w-8 bg-jpblue" : "w-2.5 bg-slate-300 hover:bg-slate-400"
                  }`}
                />
              ))}
            </div>
          </div>

          <p className="mt-4 text-xs leading-5 text-jpmuted">
            Use the arrow keys to move between slides. These cards are open spaces for real
            reviews: nothing here was written by a client.
          </p>
        </div>

        <div className="mt-14">
          <h3 className="text-xl font-black">Why engineers trust JP Smart Solutions Ltd</h3>
          <p className="mt-2 text-sm leading-6 text-jpmuted">
            Achievements from JP Smart Solutions Ltd&apos;s published work, not reviews. Each one links to the full post on our blog.
          </p>
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {achievements.map((a) => (
              <AchievementCard key={a.label} achievement={a} />
            ))}
          </div>
        </div>

        <div className="mt-14 rounded-3xl bg-jpdark p-8 text-white md:p-10">
          <h3 className="text-2xl font-black">
            JP Smart Solutions Ltd is collecting reviews from training participants and clients. Yours could be here.
          </h3>
          <p className="mt-3 max-w-2xl leading-7 text-slate-300">
            Finished a training, worked on a study, or met JP Smart Solutions Ltd at a conference? Tell other
            engineers what the experience was like.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={site.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="btn bg-white text-jpdark"
            >
              <Facebook size={17} /> Share your experience
            </a>
            <Link href="/contact" className="btn border border-white/30 bg-white/10 text-white">
              Contact JP Smart Solutions Ltd <ArrowRight size={17} />
            </Link>
          </div>
        </div>

        {!onTestimonialsPage && (
          <div className="mt-8">
            <Link
              href="/testimonials"
              className="inline-flex items-center gap-2 font-bold text-jpblue"
            >
              See all testimonials <ArrowRight size={16} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
