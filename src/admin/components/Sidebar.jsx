import { FaCalendarCheck, FaHome, FaPlusCircle, FaSuitcaseRolling, FaTimes, FaUsers, FaEnvelope, FaImages, FaCog } from "react-icons/fa";
import { NavLink } from "react-router-dom";

const navItems = [
  { label: "Dashboard", to: "/admin", icon: FaHome, end: true },
  { label: "Bookings", to: "/admin/bookings", icon: FaCalendarCheck },
  { label: "Tours", to: "/admin/tours", icon: FaSuitcaseRolling },
  { label: "Add Tour", to: "/admin/tours/new", icon: FaPlusCircle },
  { label: "Blog", to: "/admin/blog", icon: FaSuitcaseRolling },
  { label: "Add Blog", to: "/admin/blog/new", icon: FaPlusCircle },
  { label: "Users", to: "/admin/users", icon: FaUsers },
  { label: "Messages", to: "/admin/messages", icon: FaEnvelope },
  { label: "Gallery", to: "/admin/gallery", icon: FaImages },
  { label: "Settings", to: "/admin/settings", icon: FaCog },
];

const Sidebar = ({ isOpen, onClose }) => (
  <>
    <div
      className={`fixed inset-0 z-[119] bg-slate-950/45 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
        isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
      }`}
      onClick={onClose}
    />

    <aside
      className={`fixed left-0 top-0 z-[120] flex h-screen w-[280px] flex-col border-r border-white/10 bg-slate-950 px-5 py-6 text-white shadow-2xl transition-transform duration-300 lg:sticky lg:z-auto lg:translate-x-0 ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      <div className="mb-8 flex items-center justify-between">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.28em] text-orange-300">
            Admin Panel
          </p>
          <h2 className="mt-2 text-2xl font-black tracking-tight">
            Prime <span className="text-orange-500">Holiday</span>
          </h2>
        </div>
        <button
          onClick={onClose}
          className="rounded-full bg-white/10 p-2 text-white lg:hidden"
          aria-label="Close admin sidebar"
        >
          <FaTimes />
        </button>
      </div>

      <nav className="space-y-2">
        {navItems.map(({ label, to, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold transition-all duration-300 ${
                isActive
                  ? "bg-orange-500 text-white shadow-lg shadow-orange-500/25"
                  : "text-slate-300 hover:bg-white/10 hover:text-white"
              }`
            }
          >
            <Icon size={16} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto rounded-[1.5rem] border border-white/10 bg-white/5 p-4">
        <p className="text-[10px] font-black uppercase tracking-[0.24em] text-orange-300">Admin Note</p>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">
          Manage tours, review bookings, and keep your travel catalog updated from one place.
        </p>
      </div>
    </aside>
  </>
);

export default Sidebar;
