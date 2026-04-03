import { AnimatePresence, motion } from "framer-motion";
import { FaCheck, FaClock, FaMapMarkerAlt, FaMountain, FaTimes } from "react-icons/fa";
import { getStartingPrice } from "./TourDestinationCard";

const getPriceBadge = (priceRange) => {
  const values = priceRange?.match(/\d[\d,]*/g) || [];
  if (!values.length) return "Custom quote";
  if (values.length === 1) return `From ₹${values[0]}`;
  return `₹${values[0]} - ₹${values[values.length - 1]}`;
};

const TourPreviewModal = ({ activeTour, onClose }) => (
  <AnimatePresence>
    {activeTour ? (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[500] flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md md:p-10"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.96, y: 24 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.96, y: 12 }}
          className="relative flex h-full max-h-[88vh] w-full max-w-[1040px] flex-col overflow-hidden rounded-[2.5rem] bg-white shadow-[0_30px_100px_rgba(0,0,0,0.4)] md:flex-row"
          onClick={(event) => event.stopPropagation()}
        >
          <div className="relative h-[280px] w-full shrink-0 md:h-auto md:w-[43%]">
            <img src={activeTour.image} className="h-full w-full object-cover" alt={activeTour.name} />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-transparent" />

            <div className="absolute left-6 top-6 flex flex-wrap gap-2">
              <span className="flex items-center gap-1 rounded-full bg-orange-500 px-3 py-1.5 text-[9px] font-black uppercase tracking-widest text-white shadow-lg">
                <FaMountain size={8} /> {activeTour.mood}
              </span>
              <span className="flex items-center gap-1 rounded-full border border-white/20 bg-white/15 px-3 py-1.5 text-[9px] font-black uppercase tracking-widest text-white backdrop-blur-md">
                <FaClock size={8} /> {activeTour.days}
              </span>
            </div>

            <div className="absolute bottom-6 left-6 right-6">
              <p className="mb-2 text-[10px] font-black uppercase tracking-[0.28em] text-orange-200">
                Featured Tour
              </p>
              <h2 className="text-3xl font-black uppercase italic leading-[0.95] tracking-tight text-white md:text-4xl">
                {activeTour.name}
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-white/85">
                {activeTour.prec}
              </p>
            </div>
          </div>

          <div className="flex h-full w-full flex-col bg-white md:w-[57%]">
            <div className="flex items-center justify-between border-b border-slate-100 p-6 md:p-8">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-orange-50 text-orange-600 shadow-sm">
                  <FaMapMarkerAlt size={14} />
                </div>
                <div>
                  <p className="text-[9px] font-black uppercase tracking-[0.24em] text-slate-400">
                    Destination
                  </p>
                  <p className="mt-1 text-sm font-black uppercase tracking-wide text-slate-900">
                    {activeTour.city}, {activeTour.state}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="rounded-full bg-slate-50 px-4 py-2 text-[11px] font-black text-slate-700">
                  <span className="mr-1 text-yellow-400">★</span> {activeTour.rating}
                </div>
                <button
                  onClick={onClose}
                  className="group flex h-11 w-11 items-center justify-center rounded-full bg-slate-50 text-slate-400 transition-all hover:bg-orange-600 hover:text-white"
                >
                  <FaTimes size={14} className="transition-transform group-hover:rotate-90" />
                </button>
              </div>
            </div>

            <div className="hide-scrollbar flex-1 overflow-y-auto p-6 md:p-8">
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400">Best Time</p>
                  <p className="mt-2 text-sm font-bold text-slate-900">{activeTour.bestTimeToVisit}</p>
                </div>
                <div className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400">Price Window</p>
                  <p className="mt-2 text-sm font-bold text-slate-900">{getPriceBadge(activeTour.priceRange)}</p>
                </div>
              </div>

              <div className="mt-8">
                <h4 className="mb-4 flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.25em] text-slate-400">
                  <span className="h-px w-8 bg-slate-200" /> Why This Trip Works
                </h4>
                <p className="rounded-2xl border border-orange-100 bg-orange-50/60 p-5 text-sm leading-relaxed text-slate-600">
                  This itinerary is ideal for travelers looking for strong scenery, comfortable pacing, and a destination with memorable signature experiences.
                </p>
              </div>

              <div className="mt-8">
                <h4 className="mb-4 flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.25em] text-slate-400">
                  <span className="h-px w-8 bg-slate-200" /> Highlights
                </h4>
                <div className="grid grid-cols-1 gap-3">
                  {activeTour.topAttractions?.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 rounded-2xl border border-slate-100 p-3 transition-colors hover:bg-slate-50"
                    >
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                        <FaCheck size={10} />
                      </div>
                      <span className="text-sm font-bold uppercase tracking-wide text-slate-800">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-slate-100 bg-white p-6 shadow-[0_-10px_30px_rgba(0,0,0,0.02)] md:p-8">
              <div>
                <p className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400">Package Cost</p>
                <p className="mt-1 text-2xl font-black tracking-tight text-slate-900">
                  {getPriceBadge(activeTour.priceRange)}
                </p>
              </div>
              <button className="rounded-full bg-slate-950 px-6 py-3 text-[10px] font-black uppercase tracking-[0.18em] text-white shadow-lg transition-all hover:-translate-y-1 hover:bg-orange-600 hover:shadow-orange-500/25">
                Reserve Now
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    ) : null}
  </AnimatePresence>
);

export default TourPreviewModal;
