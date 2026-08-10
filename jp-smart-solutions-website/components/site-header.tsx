import Link from "next/link";
import { ArrowRight, Menu } from "lucide-react";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-white/95 backdrop-blur">
      <div className="container-x flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-electric text-lg font-black text-white">JP</div>
          <div>
            <div className="text-sm font-black tracking-tight text-navy">JP SMART SOLUTIONS</div>
            <div className="text-[10px] font-semibold uppercase tracking-[.18em] text-muted">Engineering • Training</div>
          </div>
        </Link>
        <nav className="hidden items-center gap-7 text-sm font-semibold text-slate-600 md:flex">
          <Link href="/services" className="hover:text-electric">Engineering</Link>
          <Link href="/academy" className="hover:text-electric">Academy</Link>
          <Link href="/about" className="hover:text-electric">About</Link>
          <Link href="/resources" className="hover:text-electric">Resources</Link>
          <Link href="/contact" className="hover:text-electric">Contact</Link>
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/contact" className="btn-primary hidden sm:inline-flex">Talk to an Engineer <ArrowRight size={16}/></Link>
          <button aria-label="Menu" className="rounded-xl border border-line p-2 md:hidden"><Menu size={20}/></button>
        </div>
      </div>
    </header>
  );
}