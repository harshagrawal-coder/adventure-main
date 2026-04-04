import { useState } from "react";

const Settings = () => {
  const [formData, setFormData] = useState({
    siteName: "Prime Holiday",
    contactEmail: "contact@primeholiday.in",
    contactPhone: "+91 99999 00000",
  });
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-[11px] font-black uppercase tracking-[0.3em] text-orange-500">Settings</p>
        <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900">General Configuration</h2>
      </div>

      <div className="rounded-[1.5rem] bg-white p-6 shadow-md max-w-2xl">
        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block">
            <span className="mb-1 block text-sm font-bold text-slate-700">Site Name</span>
            <input 
              value={formData.siteName} 
              onChange={e => setFormData({...formData, siteName: e.target.value})}
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-orange-300 focus:ring-2 focus:ring-orange-500/20" 
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-sm font-bold text-slate-700">Contact Email</span>
            <input 
              value={formData.contactEmail} 
              onChange={e => setFormData({...formData, contactEmail: e.target.value})}
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-orange-300 focus:ring-2 focus:ring-orange-500/20" 
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-sm font-bold text-slate-700">Contact Phone</span>
            <input 
              value={formData.contactPhone} 
              onChange={e => setFormData({...formData, contactPhone: e.target.value})}
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-orange-300 focus:ring-2 focus:ring-orange-500/20" 
            />
          </label>
          <button type="submit" className="rounded-full bg-slate-950 px-6 py-3 text-[11px] font-black uppercase tracking-[0.18em] text-white hover:bg-orange-600">
            Save Settings
          </button>
        </form>

        {saved && <p className="mt-4 text-sm font-bold text-emerald-600">Settings saved successfully!</p>}
      </div>
    </div>
  );
};

export default Settings;
