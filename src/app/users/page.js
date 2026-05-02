// "use client";

// import { useEffect, useState } from "react";
// import API from "@/lib/api";
// import useAuth from "@/hooks/useAuth";

// export default function UsersPage() {
//   useAuth(["admin"]);

//   const [data, setData] = useState([]);
//   const [showForm, setShowForm] = useState(false);
//   const [loading, setLoading] = useState(false);

//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     password: "",
//     role: "sales",
//   });

//   const fetchUsers = async () => {
//     const res = await API.get("/users");
//     setData(res.data);
//   };

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   // 🔥 CREATE USER
//   const handleCreate = async (e) => {
//     e.preventDefault();

//     if (!form.name || !form.email || !form.password) {
//       return alert("All fields required");
//     }

//     try {
//       setLoading(true);

//       await API.post("/users", form);

//       alert("User created");

//       setForm({ name: "", email: "", password: "", role: "sales" });
//       setShowForm(false);
//       fetchUsers();

//     } catch (err) {
//       alert(err.response?.data?.message || "Error");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // 🔥 DELETE USER
//   const handleDelete = async (id) => {
//     if (!confirm("Delete this user?")) return;

//     try {
//       await API.delete(`/users/${id}`);
//       fetchUsers();
//     } catch (err) {
//       alert(err.response?.data?.message || "Error");
//     }
//   };

//   return (
//     <div className="p-8 bg-gray-50 min-h-screen">

//       {/* HEADER */}
//       <div className="flex justify-between items-center mb-6">
//         <h1 className="text-2xl font-bold">Users</h1>

//         <button
//           onClick={() => setShowForm(!showForm)}
//           className="bg-cyan-500 text-white px-4 py-2 rounded"
//         >
//           {showForm ? "Close" : "+ Add User"}
//         </button>
//       </div>

//       {/* 🔥 ADD USER FORM */}
//       {showForm && (
//         <form
//           onSubmit={handleCreate}
//           className="bg-white p-6 rounded-xl shadow mb-6 space-y-4"
//         >
//           <input
//             placeholder="Name"
//             className="border p-2 w-full"
//             value={form.name}
//             onChange={(e)=>setForm({...form,name:e.target.value})}
//           />

//           <input
//             type="email"
//             placeholder="Email"
//             className="border p-2 w-full"
//             value={form.email}
//             onChange={(e)=>setForm({...form,email:e.target.value})}
//           />

//           <input
//             type="password"
//             placeholder="Password"
//             className="border p-2 w-full"
//             value={form.password}
//             onChange={(e)=>setForm({...form,password:e.target.value})}
//           />

//           <button
//             disabled={loading}
//             className="bg-green-500 text-white px-4 py-2"
//           >
//             {loading ? "Creating..." : "Create"}
//           </button>
//         </form>
//       )}

//       {/* TABLE */}
//       <div className="bg-white rounded-xl shadow border overflow-hidden">
//         <table className="w-full">

//           <thead className="bg-gray-100">
//             <tr>
//               <th className="p-4 text-left">Name</th>
//               <th className="p-4 text-left">Email</th>
//               <th className="p-4 text-left">Role</th>
//               <th className="p-4 text-right">Action</th>
//             </tr>
//           </thead>

//           <tbody>
//             {data.map((u) => (
//               <tr key={u._id} className="border-t">

//                 <td className="p-4">{u.name}</td>
//                 <td className="p-4">{u.email}</td>
//                 <td className="p-4 capitalize">{u.role}</td>

//                 <td className="p-4 text-right">
//                   <button
//                     onClick={() => handleDelete(u._id)}
//                     className="text-red-500"
//                   >
//                     Delete
//                   </button>
//                 </td>

//               </tr>
//             ))}
//           </tbody>

//         </table>

//         {data.length === 0 && (
//           <div className="p-10 text-center text-gray-400">
//             No users found
//           </div>
//         )}
//       </div>

//     </div>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import API from "@/lib/api";
import useAuth from "@/hooks/useAuth";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUserPlus, faTrash, faUserShield,
  faEnvelope, faUserCircle, faShieldAlt, faTimes
} from "@fortawesome/free-solid-svg-icons";

export default function UsersPage() {
  useAuth(["admin"]);

  const [data, setData] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "sales",
  });

  const fetchUsers = async () => {
    try {
      const res = await API.get("/users");
      setData(res.data);
    } catch (err) {
      console.error("Failed to fetch users");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) return alert("All fields required");

    try {
      setLoading(true);
      await API.post("/users", form);
      alert("User account created successfully! ✅");
      setForm({ name: "", email: "", password: "", role: "sales" });
      setShowForm(false);
      fetchUsers();
    } catch (err) {
      alert(err.response?.data?.message || "Error creating user");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this user?")) return;
    try {
      await API.delete(`/users/${id}`);
      fetchUsers();
    } catch (err) {
      alert(err.response?.data?.message || "Error");
    }
  };

  return (
    <div className="lg:p-8 bg-[#f8fafc] min-h-screen">

      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-6">
        <div>
          <h1 className="text-4xl font-black italic tracking-tighter uppercase text-slate-900">
            Team <span className="text-blue-600">Access</span>
          </h1>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mt-1">Manage staff roles and security</p>
        </div>

        <button
          onClick={() => setShowForm(!showForm)}
          className={`px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] transition-all flex items-center gap-3 shadow-xl 
            ${showForm
              ? "bg-slate-900 text-white shadow-slate-200"
              : "bg-blue-600 text-white shadow-blue-500/20 hover:bg-black active:scale-95"}`}
        >
          <FontAwesomeIcon icon={showForm ? faTimes : faUserPlus} />
          {showForm ? "Cancel" : "Add New User"}
        </button>
      </div>

      {/* FORM SECTION (Animated Slide Down) */}
      {showForm && (
        <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-2xl shadow-blue-500/5 mb-10 animate-in fade-in slide-in-from-top-4 duration-300">
          <h2 className="text-lg font-black italic uppercase tracking-tighter mb-6 text-slate-800">Registration Details</h2>
          <form onSubmit={handleCreate} className="grid grid-cols-1 md:grid-cols-4 gap-6 items-end">

            <div className="space-y-2">
              <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
              <input
                placeholder="Ex: Rajesh Kumar"
                className="w-full bg-slate-50 border-none rounded-xl px-5 py-4 text-sm font-bold focus:ring-4 focus:ring-blue-500/10 transition-all outline-none"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Email ID</label>
              <input
                type="email"
                placeholder="rajesh@ims.com"
                className="w-full bg-slate-50 border-none rounded-xl px-5 py-4 text-sm font-bold focus:ring-4 focus:ring-blue-500/10 transition-all outline-none"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Initial Password</label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full bg-slate-50 border-none rounded-xl px-5 py-4 text-sm font-bold focus:ring-4 focus:ring-blue-500/10 transition-all outline-none"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
            </div>

            <button
              disabled={loading}
              className="bg-slate-900 text-white h-[52px] rounded-xl font-black uppercase text-[10px] tracking-[0.2em] hover:bg-blue-600 transition-all disabled:bg-slate-100 disabled:text-slate-400 active:scale-95 shadow-lg shadow-slate-200"
            >
              {loading ? "Registering..." : "Create Account"}
            </button>
          </form>
        </div>
      )}

      {/* USERS TABLE */}
      {/* <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/50 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">
                <th className="p-6">Employee Details</th>
                <th className="p-6">Role & Permissions</th>
                <th className="p-6 text-right">Management</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {data.map((u) => (
                <tr key={u._id} className="hover:bg-blue-50/20 transition-all group">
                  <td className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all">
                        <FontAwesomeIcon icon={faUserCircle} className="text-xl" />
                      </div>
                      <div>
                        <div className="font-black text-slate-800 uppercase italic tracking-tighter text-lg leading-tight">{u.name}</div>
                        <div className="text-[10px] font-bold text-slate-400 flex items-center gap-2 mt-1">
                          <FontAwesomeIcon icon={faEnvelope} className="text-[8px]" />
                          {u.email}
                        </div>
                      </div>
                    </div>
                  </td>
                  
                  <td className="p-6">
                    <span className={`inline-flex items-center px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-[0.2em] border
                      ${u.role === 'admin' ? 'bg-purple-50 text-purple-600 border-purple-100' : 'bg-blue-50 text-blue-600 border-blue-100'}`}>
                      <FontAwesomeIcon icon={faShieldAlt} className="mr-2 text-[8px]" />
                      {u.role}
                    </span>
                  </td>

                  <td className="p-6 text-right">
                    <button
                      onClick={() => handleDelete(u._id)}
                      className=" bg-white border border-gray-100 text-slate-400 hover:bg-red-600 hover:text-white w-12 h-12 rounded-xl transition-all shadow-sm active:scale-90"
                    >
                      <FontAwesomeIcon icon={faTrash} className="text-sm" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {data.length === 0 && (
            <div className="p-24 text-center">
              <div className="flex flex-col items-center opacity-20">
                 <FontAwesomeIcon icon={faUserShield} className="text-6xl mb-4" />
                 <p className="font-black uppercase tracking-[0.3em] text-xs">No personnel records found</p>
              </div>
            </div>
          )}
        </div>
      </div> */}

      <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden">

        {/* ================= DESKTOP TABLE ================= */}
        <div className="hidden md:block">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/50 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">
                <th className="p-6">Employee Details</th>
                <th className="p-6">Role & Permissions</th>
                <th className="p-6 text-right">Management</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-50">
              {data.map((u) => (
                <tr key={u._id} className="hover:bg-blue-50/20 transition-all">

                  {/* USER */}
                  <td className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-400">
                        <FontAwesomeIcon icon={faUserCircle} className="text-xl" />
                      </div>
                      <div>
                        <div className="font-black text-slate-800 uppercase italic text-lg">
                          {u.name}
                        </div>
                        <div className="text-[10px] font-bold text-slate-400 flex items-center gap-2 mt-1">
                          <FontAwesomeIcon icon={faEnvelope} className="text-[8px]" />
                          {u.email}
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* ROLE */}
                  <td className="p-6">
                    <span className={`inline-flex items-center px-4 py-1.5 rounded-full text-[9px] font-black uppercase border
                ${u.role === 'admin'
                        ? 'bg-purple-50 text-purple-600 border-purple-100'
                        : 'bg-blue-50 text-blue-600 border-blue-100'
                      }`}>
                      <FontAwesomeIcon icon={faShieldAlt} className="mr-2 text-[8px]" />
                      {u.role}
                    </span>
                  </td>

                  {/* ACTION */}
                  <td className="p-6 text-right">
                    <button
                      onClick={() => handleDelete(u._id)}
                      className="bg-white border border-gray-100 text-slate-400 hover:bg-red-600 hover:text-white w-12 h-12 rounded-xl transition-all"
                    >
                      <FontAwesomeIcon icon={faTrash} />
                    </button>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>

          {data.length === 0 && (
            <div className="p-24 text-center">
              <div className="flex flex-col items-center opacity-20">
                <FontAwesomeIcon icon={faUserShield} className="text-6xl mb-4" />
                <p className="font-black uppercase tracking-[0.3em] text-xs">
                  No personnel records found
                </p>
              </div>
            </div>
          )}
        </div>

        {/* ================= MOBILE CARDS ================= */}
        <div className="md:hidden p-4 space-y-4">

          {data.length === 0 ? (
            <div className="text-center py-16 opacity-20">
              <FontAwesomeIcon icon={faUserShield} className="text-5xl mb-4" />
              <p className="font-black uppercase text-xs tracking-widest">
                No personnel records found
              </p>
            </div>
          ) : (
            data.map((u) => (
              <div key={u._id} className="border border-gray-100 rounded-xl p-4 shadow-sm">

                {/* TOP USER */}
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center text-slate-400">
                    <FontAwesomeIcon icon={faUserCircle} />
                  </div>

                  <div className="flex-1">
                    <p className="font-bold text-slate-800 text-sm uppercase">
                      {u.name}
                    </p>
                    <p className="text-[11px] text-slate-400 flex items-center gap-1">
                      <FontAwesomeIcon icon={faEnvelope} className="text-[9px]" />
                      {u.email}
                    </p>
                  </div>
                </div>

                {/* ROLE */}
                <div className="mt-4 flex justify-between items-center">

                  <span className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold
              ${u.role === 'admin'
                      ? 'bg-purple-50 text-purple-600'
                      : 'bg-blue-50 text-blue-600'
                    }`}>
                    <FontAwesomeIcon icon={faShieldAlt} />
                    {u.role}
                  </span>

                  <button
                    onClick={() => handleDelete(u._id)}
                    className="bg-red-50 text-red-600 px-4 py-2 rounded-lg text-xs font-bold"
                  >
                    <FontAwesomeIcon icon={faTrash} />
                  </button>

                </div>

              </div>
            ))
          )}

        </div>

      </div>
    </div>
  );
}