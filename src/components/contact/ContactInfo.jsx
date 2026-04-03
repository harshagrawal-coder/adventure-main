import { contactDetails, contactHighlights, quickContactOptions, socialLinks } from "../../data/contactPageData";

const ContactInfo = () => (
  <div className="space-y-6">
    <div className="rounded-[2rem] border border-slate-100 bg-white p-6 shadow-[0_18px_40px_rgba(15,23,42,0.06)] md:p-8">
      <p className="text-[11px] font-black uppercase tracking-[0.32em] text-orange-500">
        Reach Us
      </p>
      <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900">
        Real travel advice from a team that listens first.
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-slate-600">
        Whether you already know your destination or just know the kind of feeling you want from a
        trip, we&apos;ll help you shape the plan.
      </p>

      <div className="mt-6 space-y-4">
        {contactDetails.map(({ title, value, icon: Icon }) => (
          <div
            key={title}
            className="flex items-start gap-4 rounded-2xl border border-slate-100 bg-slate-50/80 px-4 py-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-orange-50 text-orange-500">
              <Icon size={16} />
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.22em] text-slate-400">{title}</p>
              <p className="mt-1 text-sm font-semibold leading-relaxed text-slate-800">{value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 space-y-3">
        {contactHighlights.map((item) => (
          <div key={item} className="rounded-2xl bg-orange-50/70 px-4 py-3 text-sm text-slate-700">
            {item}
          </div>
        ))}
      </div>
    </div>

    <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
      {quickContactOptions.map(({ title, description, value, href, icon: Icon }) => (
        <a
          key={title}
          href={href}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noreferrer" : undefined}
          className="group rounded-[1.75rem] border border-white/70 bg-white/80 p-5 shadow-[0_16px_40px_rgba(15,23,42,0.06)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-950 text-white transition-all duration-300 group-hover:scale-105 group-hover:bg-orange-500">
            <Icon size={18} />
          </div>
          <p className="mt-4 text-lg font-black tracking-tight text-slate-900">{title}</p>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>
          <p className="mt-4 text-xs font-black uppercase tracking-[0.18em] text-orange-500">{value}</p>
        </a>
      ))}
    </div>

    <div className="rounded-[2rem] border border-slate-100 bg-slate-950 p-6 text-white shadow-[0_18px_40px_rgba(15,23,42,0.14)] md:p-8">
      <p className="text-[11px] font-black uppercase tracking-[0.32em] text-orange-300">
        Stay Connected
      </p>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-white/70">
        Follow our updates for destination inspiration, seasonal offers, and real travel stories.
      </p>

      <div className="mt-6 flex flex-wrap gap-3">
        {socialLinks.map(({ label, href, icon: Icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={label}
            className="group flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/10 text-white transition-all duration-300 hover:-translate-y-1 hover:border-orange-400/40 hover:bg-orange-500 hover:shadow-lg hover:shadow-orange-500/25"
          >
            <Icon className="transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6" />
          </a>
        ))}
      </div>
    </div>
  </div>
);

export default ContactInfo;
