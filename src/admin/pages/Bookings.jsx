import { useState } from "react";

const initialBookings = [
  { id: "BK-1024", guest: "Rohit Sharma", tour: "Srinagar - Dal Lake Paradise", status: "New", amount: "₹18,000" },
  { id: "BK-1025", guest: "Aditi Verma", tour: "Goa - Sun and Sand", status: "In Progress", amount: "₹26,000" },
  { id: "BK-1026", guest: "Neha Singh", tour: "Rishikesh - Yoga Capital", status: "Resolved", amount: "₹11,500" },
];

const statusTone = {
  New: "bg-orange-50 text-orange-600",
  "In Progress": "bg-sky-50 text-sky-600",
  Resolved: "bg-emerald-50 text-emerald-600",
};

const Bookings = () => {
  const [bookings, setBookings] = useState(initialBookings);

  const cycleStatus = (id) => {
    setBookings((current) => 
      current.map(b => {
        if (b.id !== id) return b;
        const nextStatus = b.status === "New" ? "In Progress" : b.status === "In Progress" ? "Resolved" : "New";
        return { ...b, status: nextStatus };
      })
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-[11px] font-black uppercase tracking-[0.3em] text-orange-500">Bookings</p>
        <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900">Manage Booking Requests</h2>
      </div>

      <div className="overflow-hidden rounded-[1.75rem] bg-white shadow-md">
        <div className="grid grid-cols-[1.1fr_1.6fr_0.8fr_0.8fr] gap-4 border-b border-slate-100 px-6 py-4 text-[11px] font-black uppercase tracking-[0.18em] text-slate-400">
          <span>Booking ID</span>
          <span>Guest / Tour</span>
          <span>Status (Click to track)</span>
          <span>Amount</span>
        </div>

        {bookings.map((item) => (
          <div
            key={item.id}
            className="grid grid-cols-[1.1fr_1.6fr_0.8fr_0.8fr] gap-4 border-b border-slate-100 px-6 py-5 last:border-b-0 items-center"
          >
            <div className="text-sm font-bold text-slate-900">{item.id}</div>
            <div>
              <p className="text-sm font-bold text-slate-900">{item.guest}</p>
              <p className="mt-1 text-sm text-slate-500">{item.tour}</p>
            </div>
            <div>
              <button 
                onClick={() => cycleStatus(item.id)}
                className={`rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-widest transition-colors hover:opacity-80 ${statusTone[item.status]}`}
              >
                {item.status}
              </button>
            </div>
            <div className="text-sm font-bold text-slate-900">{item.amount}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Bookings;
