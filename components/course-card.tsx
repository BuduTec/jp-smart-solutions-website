import Link from "next/link";
import { courses, whatsappMessage } from "../lib/data";

export function CourseCard({ course }: { course: typeof courses[number] }) {
  return (
    <article className="card overflow-hidden">
      <img src={course.image} alt={`${course.title} - JP Smart Solutions engineering training`} className="h-48 w-full object-cover" />
      <div className="p-5">
        <div className="text-xs font-bold uppercase tracking-wider text-jpblue">{course.category}</div>
        <h3 className="mt-2 text-lg font-extrabold leading-tight">{course.title}</h3>
        <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold text-slate-600">
          <span className="rounded-full bg-jplight px-3 py-1">{course.mode}</span>
          <span className="rounded-full bg-jplight px-3 py-1">{course.duration}</span>
        </div>
        <div className="mt-5 text-xl font-black">{course.price}</div>
        <p className="mt-1 text-xs text-slate-500">Displayed price from the current Selar storefront listing; confirm the current price before payment.</p>
        <div className="mt-5 flex gap-2">
          <Link href={`/academy/${course.slug}`} className="btn btn-dark flex-1 text-sm">View Training</Link>
          <a href={whatsappMessage(course.title)} target="_blank" className="btn btn-primary text-sm">WhatsApp</a>
        </div>
      </div>
    </article>
  );
}
