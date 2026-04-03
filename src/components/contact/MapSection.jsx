const MapSection = () => (
  <div className="overflow-hidden rounded-[2rem] border border-white/60 bg-white/70 p-3 shadow-[0_18px_40px_rgba(15,23,42,0.08)] backdrop-blur-md">
    <div className="mb-4 px-3 pt-2">
      <p className="text-[11px] font-black uppercase tracking-[0.32em] text-orange-500">
        Our Base
      </p>
      <h3 className="mt-2 text-2xl font-black tracking-tight text-slate-900">
        Visit our travel desk in New Delhi.
      </h3>
    </div>

    <div className="overflow-hidden rounded-[1.5rem]">
      <iframe
        title="Prime Holiday location map"
        src="https://www.google.com/maps?q=Connaught%20Place%2C%20New%20Delhi&z=13&output=embed"
        className="h-[300px] w-full border-0 md:h-[360px]"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  </div>
);

export default MapSection;
