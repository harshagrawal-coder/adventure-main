import { FaWallet, FaSuitcaseRolling, FaHeart, FaPlaneArrival } from "react-icons/fa";
import { useUserAuth } from "../../context/UserAuthContext";

const DashboardHome = () => {
  const { user } = useUserAuth();

  const stats = [
    {
      label: "Total Bookings",
      value: "3",
      icon: FaSuitcaseRolling,
      tone: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Upcoming Trips",
      value: "1",
      icon: FaPlaneArrival,
      tone: "bg-orange-50 text-orange-600",
    },
    {
      label: "Wishlist Saved",
      value: "4",
      icon: FaHeart,
      tone: "bg-rose-50 text-rose-600",
    },
    {
      label: "Total Spent",
      value: "₹45,000",
      icon: FaWallet,
      tone: "bg-sky-50 text-sky-600",
    },
  ];

  return (
    <div className="space-y-10 animate-fade-in">
      <div>
        <p className="text-[11px] font-black uppercase tracking-[0.3em] text-orange-500">
          Overview
        </p>
        <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900">
          Hello, {user?.name?.split(" ")[0] || "Traveler"}
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(({ label, value, icon: Icon, tone }) => (
          <div
            key={label}
            className="rounded-[2rem] bg-white p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-transform duration-300 hover:-translate-y-1"
          >
            <div className={`mb-4 flex h-14 w-14 items-center justify-center rounded-2xl ${tone}`}>
              <Icon size={22} />
            </div>
            <p className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400">
              {label}
            </p>
            <p className="mt-1 text-3xl font-black tracking-tight text-slate-900">{value}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="flex h-full flex-col justify-between rounded-[2rem] bg-slate-950 p-8 shadow-[0_20px_50px_rgba(15,23,42,0.1)] lg:col-span-3">
          <div>
            <p className="text-[11px] font-black uppercase tracking-[0.3em] text-orange-400">
              Must Have
            </p>
            <h3 className="mb-6 mt-4 text-2xl font-black tracking-tight text-white">
              Upcoming Trips
            </h3>

            <div className="space-y-4">
              <div className="group flex cursor-pointer items-center justify-between rounded-[1.5rem] border border-white/10 bg-white/5 p-5 backdrop-blur-md transition-colors hover:bg-white/10">
                <div>
                  <h4 className="font-black text-white transition-colors group-hover:text-orange-400">
                    Manali Tri-Valley Escape
                  </h4>
                  <p className="mt-1 text-sm text-slate-400">12 Aug 2026 | 5 Days</p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white">
                  <FaPlaneArrival />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-[2rem] bg-white p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] lg:col-span-2">
          <p className="text-[11px] font-black uppercase tracking-[0.3em] text-orange-500">Live</p>
          <h3 className="mb-6 mt-4 text-xl font-black tracking-tight text-slate-900">
            Recent Notifications
          </h3>

          <div className="space-y-5">
            {[
              {
                title: "Booking Confirmed!",
                desc: "Your Manali trip has been confirmed.",
                color: "bg-emerald-500",
              },
              {
                title: "Payment Success",
                desc: "Received ₹25,000 for upcoming booking.",
                color: "bg-sky-500",
              },
              {
                title: "Flash Offer Alive",
                desc: "Get 20% off on all Beach destinations today.",
                color: "bg-purple-500",
              },
            ].map((notification, index) => (
              <div key={index} className="flex gap-4">
                <div className={`mt-1 h-2 w-2 shrink-0 rounded-full ${notification.color}`} />
                <div>
                  <h4 className="text-sm font-bold text-slate-900">{notification.title}</h4>
                  <p className="mt-0.5 text-sm text-slate-500">{notification.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
