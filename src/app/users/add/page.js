// "use client";

// import { useState } from "react";
// import API from "@/lib/api";
// import { useRouter } from "next/navigation";
// import useAuth from "@/hooks/useAuth";

// export default function AddUser() {
//   useAuth(["admin"]); // 🔥 only admin allowed

//   const router = useRouter();

//   const [loading, setLoading] = useState(false);

//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     password: "",
//     role: "sales",
//   });

//   const submit = async (e) => {
//     e.preventDefault();

//     if (!form.name || !form.email || !form.password) {
//       return alert("All fields required");
//     }

//     try {
//       setLoading(true);

//       await API.post("/users", form);

//       alert("User created successfully");

//       router.push("/"); // redirect dashboard

//     } catch (err) {
//       alert(err.response?.data?.message || "Error creating user");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="p-8 bg-gray-100 min-h-screen flex justify-center">
//       <div className="bg-white p-6 rounded-xl w-full max-w-lg shadow">

//         <h2 className="text-xl font-bold mb-6">Create Sales User</h2>

//         <form onSubmit={submit} className="space-y-4">

//           <input
//             placeholder="Name"
//             className="border p-2 w-full"
//             onChange={(e)=>setForm({...form,name:e.target.value})}
//           />

//           <input
//             type="email"
//             placeholder="Email"
//             className="border p-2 w-full"
//             onChange={(e)=>setForm({...form,email:e.target.value})}
//           />

//           <input
//             type="password"
//             placeholder="Password"
//             className="border p-2 w-full"
//             onChange={(e)=>setForm({...form,password:e.target.value})}
//           />

//           {/* 🔥 Role fixed = sales */}
//           <select
//             className="border p-2 w-full"
//             value={form.role}
//             onChange={(e)=>setForm({...form,role:e.target.value})}
//           >
//             <option value="sales">Sales</option>
//           </select>

//           <button
//             disabled={loading}
//             className="bg-cyan-500 text-white w-full py-2 rounded"
//           >
//             {loading ? "Creating..." : "Create User"}
//           </button>

//         </form>

//       </div>
//     </div>
//   );
// }

"use client";

import { useState } from "react";
import API from "@/lib/api";
import { useRouter } from "next/navigation";
import useAuth from "@/hooks/useAuth";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { 
  faUserPlus, faEnvelope, faLock, faUserCircle, 
  faShieldAlt, faArrowLeft, faCircleCheck 
} from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";

export default function AddUser() {
  useAuth(["admin"]); 

  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "sales",
  });

  const submit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.password) {
      return alert("All fields are mandatory");
    }

    try {
      setLoading(true);
      await API.post("/users", form);
      alert("Account provisioned successfully!");
      router.push("/users"); // Redirecting to users list instead of dashboard for better flow
    } catch (err) {
      alert(err.response?.data?.message || "Error creating user");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 lg:p-8 bg-[#f8fafc] min-h-screen">
      
      {/* BACK NAVIGATION */}
      <Link 
        href="/users" 
        className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-blue-600 transition-colors mb-8"
      >
        <FontAwesomeIcon icon={faArrowLeft} />
        Back to Team
      </Link>

      <div className="max-w-2xl mx-auto">
        
        {/* HEADER */}
        <div className="mb-10 text-center lg:text-left">
          <h1 className="text-4xl font-black italic tracking-tighter uppercase text-slate-900">
            Create <span className="text-blue-600">Account</span>
          </h1>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mt-1">
            Provisioning new sales personnel credentials
          </p>
        </div>

        {/* FORM CARD */}
        <div className="bg-white p-8 lg:p-12 rounded-[3rem] shadow-2xl shadow-blue-500/5 border border-gray-100 relative overflow-hidden">
          
          {/* Subtle Decorative Icon */}
          <FontAwesomeIcon 
            icon={faUserPlus} 
            className="absolute -right-6 -top-6 text-9xl text-slate-50 opacity-[0.03] pointer-events-none" 
          />

          <form onSubmit={submit} className="space-y-8 relative z-10">
            
            {/* FULL NAME */}
            <div className="space-y-2">
              <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
              <div className="relative group">
                <FontAwesomeIcon icon={faUserCircle} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-600 transition-colors" />
                <input
                  placeholder="Ex: John Doe"
                  className="w-full pl-14 pr-5 py-4 bg-slate-50 border-none rounded-2xl focus:ring-4 focus:ring-blue-500/10 font-bold text-sm transition-all outline-none"
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
            </div>

            {/* EMAIL ADDRESS */}
            <div className="space-y-2">
              <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Work Email</label>
              <div className="relative group">
                <FontAwesomeIcon icon={faEnvelope} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-600 transition-colors" />
                <input
                  type="email"
                  placeholder="john@company.com"
                  className="w-full pl-14 pr-5 py-4 bg-slate-50 border-none rounded-2xl focus:ring-4 focus:ring-blue-500/10 font-bold text-sm transition-all outline-none"
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div className="space-y-2">
              <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Security Password</label>
              <div className="relative group">
                <FontAwesomeIcon icon={faLock} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-600 transition-colors" />
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full pl-14 pr-5 py-4 bg-slate-50 border-none rounded-2xl focus:ring-4 focus:ring-blue-500/10 font-bold text-sm transition-all outline-none"
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                />
              </div>
            </div>

            {/* ACCESS ROLE */}
            <div className="space-y-2">
              <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">System Permissions</label>
              <div className="relative">
                <FontAwesomeIcon icon={faShieldAlt} className="absolute left-5 top-1/2 -translate-y-1/2 text-blue-600" />
                <select
                  className="w-full pl-14 pr-5 py-4 bg-blue-50 border-none rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] text-blue-700 outline-none appearance-none"
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                >
                  <option value="sales">Sales Terminal Access</option>
                  <option value="admin">Full Admin Authority</option>
                </select>
              </div>
            </div>

            {/* SUBMIT BUTTON */}
            <button
              disabled={loading}
              className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-[11px] shadow-xl shadow-slate-200 hover:bg-blue-600 transition-all active:scale-[0.97] flex items-center justify-center gap-3 disabled:bg-slate-100 disabled:text-slate-400"
            >
              {loading ? "Provisioning..." : (
                <>
                  Confirm Registration
                  <FontAwesomeIcon icon={faCircleCheck} />
                </>
              )}
            </button>

          </form>
        </div>

        <p className="text-center mt-10 text-[9px] font-black text-slate-300 uppercase tracking-[0.5em]">
          Internal IMS Security Protocol v2.4.0
        </p>

      </div>
    </div>
  );
}