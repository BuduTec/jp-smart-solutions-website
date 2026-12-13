import Link from "next/link";
import {
  type AcademyCourse,
  courseImage,
  formatPrice,
  formatSalePrice,
} from "../lib/academy";
import { whatsappMessage } from "../lib/data";

export function CourseCard({ course }: { course: AcademyCourse }) {
  return (
    <article className="card overflow-hidden">
      <img src={courseImage(course)} alt={`${course.title} - JP Smart Solutions Ltd engineering training`} className="h-48 w-full object-cover" />
      <div className="p-5">
        {course.category && (
          <div className="text-xs font-bold uppercase tracking-wider text-jpblue">{course.category}</div>
        )}
        <h3 className="mt-2 text-lg font-extrabold leading-tight">{course.title}</h3>
        <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold text-slate-600">
          <span className="rounded-full bg-jplight px-3 py-1">{course.mode || "Online"}</span>
          <span className="rounded-full bg-jplight px-3 py-1">{course.duration_text || "Online"}</span>
          {course.status === "coming_soon" && (
            <span className="rounded-full bg-amber-100 px-3 py-1 text-amber-800">Coming soon</span>
          )}
        </div>
        <div className="mt-5 flex items-baseline gap-3">
          <span className="text-xl font-black text-green-700">{formatSalePrice(course.price, course.currency)}</span>
          <span className="text-base font-bold text-slate-400 line-through">{formatPrice(course.price, course.currency)}</span>
          <span className="rounded-full bg-green-100 px-2 py-1 text-[11px] font-black uppercase tracking-wide text-green-700">Green Friday −50%</span>
        </div>
        <p className="mt-1 text-xs text-slate-500">Sale price valid Fridays in December only.</p>
        <div className="mt-5 flex gap-2">
          <Link href={`/academy/${course.slug}`} className="btn btn-dark flex-1 text-sm">View Training</Link>
          <a href={whatsappMessage(course.title)} target="_blank" className="btn btn-primary text-sm">WhatsApp</a>
        </div>
      </div>
    </article>
  );
}
