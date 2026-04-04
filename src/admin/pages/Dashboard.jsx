import { useState, useEffect } from "react";
import { FaCalendarCheck, FaBookOpen, FaSuitcaseRolling, FaUsers, FaPlus, FaTrash } from "react-icons/fa";
import { useTours } from "../../context/TourContext";
import { useBlogs } from "../../context/BlogContext";

const Dashboard = () => {
  const { tours } = useTours();
  const { blogs } = useBlogs();
  
  const [usersCount, setUsersCount] = useState(0);
  const [notes, setNotes] = useState([]);
  const [newNote, setNewNote] = useState("");
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    // Load Users Count
    const usersStr = localStorage.getItem("prime-holiday-users");
    if (usersStr) setUsersCount(JSON.parse(usersStr).length);

    // Load Notes
    const storedNotes = localStorage.getItem("prime-holiday-notes");
    setNotes(storedNotes ? JSON.parse(storedNotes) : ["Review pending bookings", "Update tour availability"]);

    // Load Activities & Listen to Changes
    const loadActivities = () => {
      const storedActivities = localStorage.getItem("prime-holiday-activities");
      setActivities(storedActivities ? JSON.parse(storedActivities) : ["System initialized successfully"]);
    };
    loadActivities();
    window.addEventListener("activityUpdated", loadActivities);
    return () => window.removeEventListener("activityUpdated", loadActivities);
  }, []);

  const handleAddNote = (e) => {
    e.preventDefault();
    if (!newNote.trim()) return;
    const updatedNotes = [newNote, ...notes];
    setNotes(updatedNotes);
    localStorage.setItem("prime-holiday-notes", JSON.stringify(updatedNotes));
    setNewNote("");
  };

  const handleDeleteNote = (idx) => {
    const updatedNotes = notes.filter((_, i) => i !== idx);
    setNotes(updatedNotes);
    localStorage.setItem("prime-holiday-notes", JSON.stringify(updatedNotes));
  };

  const stats = [
    { label: "Total Bookings", value: "248", icon: FaCalendarCheck, tone: "bg-emerald-50 text-emerald-600" },
    { label: "Total Tours", value: String(tours.length), icon: FaSuitcaseRolling, tone: "bg-orange-50 text-orange-600" },
    { label: "Registered Users", value: String(usersCount), icon: FaUsers, tone: "bg-sky-50 text-sky-600" },
    { label: "Total Blogs", value: String(blogs.length), icon: FaBookOpen, tone: "bg-violet-50 text-violet-600" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <p className="text-[11px] font-black uppercase tracking-[0.3em] text-orange-500">Overview</p>
        <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900">Dashboard Snapshot</h2>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ label, value, icon: Icon, tone }) => (
          <div key={label} className="rounded-[1.5rem] bg-white p-5 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
            <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${tone}`}>
              <Icon size={18} />
            </div>
            <p className="mt-4 text-[11px] font-black uppercase tracking-[0.22em] text-slate-400">{label}</p>
            <p className="mt-2 text-3xl font-black tracking-tight text-slate-900">{value}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
        {/* Dynamic Recent Activity */}
        <div className="rounded-[1.75rem] bg-white p-6 shadow-md">
          <p className="text-[11px] font-black uppercase tracking-[0.3em] text-orange-500">Live Activity Feed</p>
          <div className="mt-6 space-y-4">
            {activities.length > 0 ? activities.map((item, id) => (
              <div key={id} className="rounded-2xl bg-slate-50 px-4 py-4 text-sm text-slate-700 animate-fade-in flex items-center gap-3 border-l-2 border-orange-200">
                <span className="h-2 w-2 rounded-full bg-orange-400 shrink-0"></span>
                {item}
              </div>
            )) : (
              <p className="text-sm text-slate-400 italic">No recent activity found.</p>
            )}
          </div>
        </div>

        {/* Interactive To-Do List */}
        <div className="rounded-[1.75rem] bg-slate-950 p-6 text-white shadow-md flex flex-col h-full">
          <p className="text-[11px] font-black uppercase tracking-[0.3em] text-orange-300">Quick Notes</p>
          <h3 className="mt-4 text-2xl font-black tracking-tight">Today's priorities</h3>
          
          <form onSubmit={handleAddNote} className="mt-5 flex gap-2">
            <input 
              value={newNote} 
              onChange={e => setNewNote(e.target.value)}
              placeholder="Add a new task..." 
              className="flex-1 bg-white/10 rounded-xl px-4 py-2.5 text-sm outline-none placeholder:text-white/40 focus:bg-white/20 transition-colors"
            />
            <button type="submit" className="bg-orange-600 hover:bg-orange-500 rounded-xl px-4 text-white transition-colors">
              <FaPlus size={12} />
            </button>
          </form>

          <div className="mt-5 space-y-3 flex-1 overflow-y-auto max-h-[300px] pr-2 custom-scrollbar">
            {notes.map((item, idx) => (
              <div key={idx} className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 hover:bg-white/10 transition-colors">
                <span className="text-sm text-white/80 pr-2">{item}</span>
                <button onClick={() => handleDeleteNote(idx)} className="text-red-400 opacity-0 group-hover:opacity-100 hover:text-red-300 transition-opacity">
                  <FaTrash size={12}/>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
