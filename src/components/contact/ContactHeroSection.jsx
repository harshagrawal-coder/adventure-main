import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import LazyImage from "../ui/LazyImage";

const heroImage =
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80";

const ContactHeroSection = () => (
  <section className="relative isolate overflow-hidden">
    <div className="absolute inset-0">
      <LazyImage
        src={heroImage}
        alt="Tropical travel landscape"
        priority
        wrapperClassName="h-full w-full"
        className="h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/75 to-slate-950/30" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-950/70 to-transparent" />
    </div>

    <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-28 sm:px-6 md:pb-24">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="max-w-3xl"
      >
        <p className="text-[11px] font-black uppercase tracking-[0.34em] text-orange-200">
          Contact Prime Holiday
        </p>
        <h1 className="mt-5 text-4xl font-black tracking-tight text-white md:text-6xl">
          Let&apos;s Plan Your Next Adventure
        </h1>
        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base md:text-lg">
          We&apos;re here to help you create unforgettable journeys with custom itineraries, trusted
          guidance, and destination ideas that match your style.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href="#contact-form"
            className="inline-flex items-center justify-center rounded-full bg-orange-500 px-6 py-3 text-[11px] font-black uppercase tracking-[0.18em] text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-orange-600 hover:shadow-orange-500/25"
          >
            Start Planning
          </a>
          <Link
            to="/tour"
            className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/10 px-6 py-3 text-[11px] font-black uppercase tracking-[0.18em] text-white backdrop-blur-md transition-all duration-300 hover:border-orange-300/50 hover:bg-white/15"
          >
            Explore Tours
          </Link>
        </div>
      </motion.div>
    </div>
  </section>
);

export default ContactHeroSection;
