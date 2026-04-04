import { useState } from "react";

const Messages = () => {
  const [messages, setMessages] = useState([
    { id: 1, name: "Arjun Mehta", email: "arjun@example.com", subject: "Kashmir Tour Info", msg: "Hey! Can I book the 5-day Kashmir family package for next month?", date: "Today", status: "New" },
    { id: 2, name: "Sneha Rao", email: "sneha@example.com", subject: "Group Discount", msg: "We are a group of 12 looking for an adventure trip. Any bulk discounts?", date: "Yesterday", status: "New" }
  ]);

  const toggleResolve = (id) => {
    setMessages(msgs => 
      msgs.map(m => m.id === id ? { ...m, status: m.status === "New" ? "Resolved" : "New" } : m)
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-[11px] font-black uppercase tracking-[0.3em] text-orange-500">Messages</p>
        <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900">Contact Inquiries</h2>
      </div>

      <div className="space-y-4">
        {messages.map((m) => (
          <div key={m.id} className={`rounded-[1.5rem] p-6 shadow-md transition-colors ${m.status === "Resolved" ? "bg-slate-50 border border-slate-100" : "bg-white"}`}>
            <div className="mb-2 flex items-center justify-between">
              <h3 className="font-bold text-slate-900 flex items-center gap-2">
                {m.subject}
                {m.status === "New" && <span className="h-2 w-2 rounded-full bg-orange-500 inline-block"></span>}
              </h3>
              <span className="text-xs font-bold text-slate-400">{m.date}</span>
            </div>
            <p className="mb-4 text-sm text-slate-600 border-l-2 border-orange-200 pl-3">"{m.msg}"</p>
            <div className="flex items-center justify-between text-xs font-medium text-slate-500">
              <p>From: <span className="font-bold text-slate-800">{m.name}</span> ({m.email})</p>
              <button 
                onClick={() => toggleResolve(m.id)}
                className={`uppercase tracking-wider font-black px-4 py-1.5 rounded-full ${m.status === "New" ? "bg-orange-50 text-orange-600 hover:bg-orange-100" : "bg-slate-200 text-slate-600 hover:bg-slate-300"}`}
              >
                {m.status === "New" ? "Mark Resolved" : "Unresolve"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Messages;
