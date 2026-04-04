import { useEffect, useState } from "react";

const Users = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const rawData = localStorage.getItem("prime-holiday-users");
    if (rawData) {
      try {
        setUsers(JSON.parse(rawData));
      } catch (e) {
        console.error("Failed to load users", e);
      }
    }
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-[11px] font-black uppercase tracking-[0.3em] text-orange-500">Users</p>
        <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900">Registered Travelers</h2>
      </div>

      <div className="overflow-hidden rounded-[1.5rem] bg-white shadow-md">
        <table className="w-full text-left text-sm text-slate-500">
          <thead className="bg-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-900 border-b border-slate-100">
            <tr>
              <th className="px-6 py-4">Name</th>
              <th className="px-6 py-4">Email</th>
              <th className="px-6 py-4">Joined At</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {users.length > 0 ? (
              users.map((u) => (
                <tr key={u.id} className="transition-colors hover:bg-slate-50">
                  <td className="whitespace-nowrap px-6 py-4 font-bold text-slate-900">{u.name}</td>
                  <td className="whitespace-nowrap px-6 py-4">{u.email}</td>
                  <td className="whitespace-nowrap px-6 py-4">{new Date(u.createdAt).toLocaleDateString()}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="3" className="px-6 py-8 text-center text-slate-400">
                  No users registered yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Users;
