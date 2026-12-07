import Link from "next/link";
import { sale } from "../lib/data";

export function SaleBanner({
  ctaHref = "/academy",
  ctaLabel = "See the sale courses",
}: {
  ctaHref?: string;
  ctaLabel?: string;
}) {
  return (
    <section className="border-y-4 border-green-700 bg-green-50">
      <div className="container-jp flex flex-col gap-4 py-8 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="text-xs font-black uppercase tracking-widest text-green-700">
            {sale.schedule} {sale.terms}
          </div>
          <h2 className="mt-2 text-2xl font-black md:text-3xl">
            <span className="text-green-700">Green</span>{" "}
            <span className="text-red-600">Friday</span>{" "}
            <span className="text-jpblue">December Sale</span>
          </h2>
          <p className="mt-2 max-w-2xl text-base leading-7 text-slate-700">
            {sale.offer} That is 50% off every course below — full price
            crossed out, sale price in green.
          </p>
        </div>
        <Link href={ctaHref} className="btn shrink-0 bg-green-700 text-white hover:bg-green-800">
          {ctaLabel}
        </Link>
      </div>
    </section>
  );
}
