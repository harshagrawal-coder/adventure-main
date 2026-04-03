import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

const ContactCTASection = () => (
  <section className="pb-20 pt-4">
    <div className="mx-auto max-w-7xl px-4 sm:px-6">
      <div className="overflow-hidden rounded-[2.5rem] bg-gradient-to-r from-slate-950 via-slate-900 to-orange-950 px-6 py-10 text-white shadow-[0_24px_70px_rgba(15,23,42,0.18)] md:px-10 md:py-12">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
          <div>
            <p className="text-[11px] font-black uppercase tracking-[0.32em] text-orange-300">
              Need Inspiration
            </p>
            <h2 className="mt-4 text-3xl font-black tracking-tight md:text-5xl">
              Need help choosing a destination?
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/70 sm:text-base">
              Explore our curated tours and find a trip style that matches your pace, budget, and
              travel mood before you reach out.
            </p>
          </div>

          <Link
            to="/tour"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-orange-500 px-6 py-3 text-[11px] font-black uppercase tracking-[0.18em] text-white transition-all duration-300 hover:-translate-y-1 hover:bg-orange-600"
          >
            Explore Tours
            <FaArrowRight size={11} />
          </Link>
        </div>
      </div>
    </div>
  </section>
);

export default ContactCTASection;
