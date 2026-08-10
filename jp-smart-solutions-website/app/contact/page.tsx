import { Mail, MapPin, MessageCircle } from "lucide-react";

export const metadata = { title: "Contact" };

export default function Contact() {
  return (
    <>
      <section className="bg-navy py-20 text-white"><div className="container-x"><div className="eyebrow text-cyan">Contact JP Smart Solutions Ltd</div><h1 className="mt-4 max-w-4xl text-5xl font-black tracking-tight sm:text-6xl">Have an engineering requirement or training question?</h1><p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">Start the conversation. The final production site can connect this page directly to WhatsApp, email, forms and course checkout.</p></div></section>
      <section className="container-x grid gap-8 py-20 lg:grid-cols-[.8fr_1.2fr]">
        <div className="grid gap-4">
          <div className="rounded-3xl border border-line p-6"><MapPin className="text-electric"/><div className="mt-4 font-black">Location</div><p className="mt-2 text-sm text-muted">Rumuodara, Port Harcourt, Rivers State, Nigeria.</p></div>
          <div className="rounded-3xl border border-line p-6"><Mail className="text-electric"/><div className="mt-4 font-black">Email</div><p className="mt-2 text-sm text-muted">jpsmartsolutions.ltd@gmail.com</p></div>
          <div className="rounded-3xl border border-line p-6"><MessageCircle className="text-electric"/><div className="mt-4 font-black">Fastest route</div><p className="mt-2 text-sm text-muted">For the production website, connect this CTA to the company’s verified WhatsApp Business number.</p></div>
        </div>
        <form className="rounded-3xl border border-line p-7 shadow-card">
          <h2 className="text-2xl font-black text-navy">Send an enquiry</h2>
          <p className="mt-2 text-sm text-muted">Demo form — connect to a real endpoint after approval.</p>
          <div className="mt-7 grid gap-4">
            <input className="rounded-xl border border-line px-4 py-3 outline-none focus:border-electric" placeholder="Your name" />
            <input className="rounded-xl border border-line px-4 py-3 outline-none focus:border-electric" placeholder="Email or phone" />
            <select className="rounded-xl border border-line bg-white px-4 py-3 outline-none focus:border-electric"><option>Engineering service</option><option>Training / course enquiry</option><option>Technical procurement</option><option>General enquiry</option></select>
            <textarea className="min-h-36 rounded-xl border border-line px-4 py-3 outline-none focus:border-electric" placeholder="Tell us what you need..." />
            <button type="button" className="btn-primary w-full">Submit enquiry</button>
          </div>
        </form>
      </section>
    </>
  );
}