import Link from "next/link";
import { site } from "../lib/data";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <div className="container-jp flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center">
          <img src={site.logo} alt="JP Smart Solutions Ltd" className="h-10 w-auto" />
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm font-semibold">
          <Link href="/services">Engineering</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/testimonials">Testimonials</Link>
          <a href={site.academy} target="_blank">Academy</a>
          <a href={site.blog} target="_blank">Knowledge Hub</a>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <a className="btn btn-primary text-sm" href={`tel:${site.phone.replace(/\s/g,"")}`}>Call Us</a>
      </div>
    </header>
  );
}
