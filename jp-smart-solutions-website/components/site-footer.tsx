import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-navy text-white">
      <div className="container-x grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="text-lg font-black">JP SMART SOLUTIONS LTD</div>
          <p className="mt-3 max-w-md text-sm leading-6 text-slate-300">
            Engineering services, power-system expertise and practical technical training for industry professionals, engineers and emerging practitioners.
          </p>
          <p className="mt-5 text-sm text-slate-400">Rumuodara, Port Harcourt, Rivers State, Nigeria.</p>
        </div>
        <div>
          <div className="font-bold">Explore</div>
          <div className="mt-4 grid gap-3 text-sm text-slate-300">
            <Link href="/services">Engineering Services</Link>
            <Link href="/academy">Engineering Academy</Link>
            <Link href="/about">About JP Smart Solutions</Link>
            <Link href="/resources">Engineering Resources</Link>
          </div>
        </div>
        <div>
          <div className="font-bold">Start a conversation</div>
          <p className="mt-4 text-sm leading-6 text-slate-300">For engineering projects, technical support or training enquiries, contact the team directly.</p>
          <Link href="/contact" className="mt-5 inline-flex text-sm font-bold text-cyan">Contact JP Smart Solutions →</Link>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-5 text-xs text-slate-400 sm:flex-row sm:justify-between">
          <span>© 2026 JP Smart Solutions Ltd. All rights reserved.</span>
          <span>Port Harcourt • Nigeria • Online Training</span>
        </div>
      </div>
    </footer>
  );
}