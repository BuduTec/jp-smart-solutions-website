import Link from "next/link";
import { site } from "../lib/data";

export function SiteFooter() {
  return (
    <footer className="bg-jpdark text-white">
      <div className="container-jp grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="text-xl font-black">JP SMART SOLUTIONS LTD</div>
          <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300">Power system design, analysis, protection, engineering project development, procurement, technical services and practical engineering training.</p>
        </div>
        <div>
          <h3 className="font-bold">Explore</h3>
          <div className="mt-4 grid gap-3 text-sm text-slate-300">
            <Link href="/services">Engineering Services</Link>
            <Link href="/academy">Engineering Academy</Link>
            <a href={site.blog}>Knowledge Hub</a>
            <Link href="/locations/port-harcourt">Port Harcourt</Link>
          </div>
        </div>
        <div>
          <h3 className="font-bold">Contact</h3>
          <div className="mt-4 grid gap-3 text-sm text-slate-300">
            <a href={`tel:${site.phone.replace(/\s/g,"")}`}>{site.phone}</a>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <span>{site.address}</span>
            <span>{site.hours}</span>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-jp py-5 text-xs text-slate-400">© {new Date().getFullYear()} JP Smart Solutions Ltd. Engineering with practical intelligence.</div>
      </div>
    </footer>
  );
}
