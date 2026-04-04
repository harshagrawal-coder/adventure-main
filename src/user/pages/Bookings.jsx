import { useState } from "react";
import { FaFileDownload, FaTimes } from "react-icons/fa";

const initialBookings = [
  { id: "PH-9021", tour: "Manali Tri-Valley Escape", date: "12 Aug 2026", price: "₹18,500", status: "Upcoming", guests: 2 },
  { id: "PH-8842", tour: "Goa Beach Fiesta", date: "05 Jun 2026", price: "₹25,000", status: "Completed", guests: 4 },
  { id: "PH-8100", tour: "Rishikesh Adventure Weekend", date: "15 Jan 2026", price: "₹12,000", status: "Cancelled", guests: 2 },
];

const statusStyles = {
  Upcoming: "bg-orange-100 text-orange-700",
  Completed: "bg-emerald-100 text-emerald-700",
  Cancelled: "bg-red-100 text-red-700",
};

const Bookings = () => {
  const [bookings] = useState(initialBookings);

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <p className="text-[11px] font-black uppercase tracking-[0.3em] text-orange-500">History</p>
        <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900">My Bookings</h2>
      </div>

      <div className="space-y-6">
        {bookings.map((b) => (
          <div key={b.id} className="overflow-hidden rounded-[2rem] bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-50 flex flex-col md:flex-row group">
            <div className="p-6 md:p-8 flex-1">
              <div className="mb-4 flex items-center justify-between md:justify-start gap-4">
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Order #{b.id}</span>
                <span className={`rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-widest ${statusStyles[b.status]}`}>
                  {b.status}
                </span>
              </div>
              <h3 className="text-xl font-black text-slate-900 group-hover:text-orange-600 transition-colors">{b.tour}</h3>
              <p className="mt-2 text-sm text-slate-500">Starting Date: <span className="font-bold text-slate-700">{b.date}</span></p>
            </div>
            
            <div className="bg-slate-50 p-6 md:p-8 flex flex-col justify-center items-start md:items-end md:w-64 border-t md:border-t-0 md:border-l border-slate-100">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Total Fixed Price</p>
              <p className="text-2xl font-black text-slate-900">{b.price}</p>
              <p className="text-sm text-slate-500 mt-1">{b.guests} Guests</p>
              
              <div className="flex gap-2 mt-6 w-full">
                {b.status !== "Cancelled" && (
                  <button className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-slate-900 py-2.5 text-[10px] font-black uppercase tracking-widest text-white hover:bg-slate-800 transition-colors">
                    <FaFileDownload size={12}/> Invoice
                  </button>
                )}
                {b.status === "Upcoming" && (
                  <button className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-red-50 text-red-600 py-2.5 text-[10px] font-black uppercase tracking-widest hover:bg-red-100 transition-colors">
                    <FaTimes size={12}/> Cancel
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Bookings;
