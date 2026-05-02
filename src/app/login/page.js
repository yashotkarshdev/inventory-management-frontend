// "use client";

// import { useState } from "react";
// import API from "@/lib/api";
// import { useRouter } from "next/navigation";

// export default function Login() {
//   const router = useRouter();

//   const [form, setForm] = useState({
//     email: "",
//     password: "",
//   });

//   const submit = async (e) => {
//     e.preventDefault();

//     try {
//       const res = await API.post("/auth/login", form);

//       localStorage.setItem("token", res.data.token);
//       localStorage.setItem("role", res.data.role);

//       if (res.data.role === "admin") {
//         router.push("/");
//       } else {
//         router.push("/sales");
//       }

//     } catch (err) {
//       alert(err.response?.data?.message || "Login failed");
//     }
//   };

//   return (
//     <div className="flex items-center justify-center min-h-screen bg-gray-100">

//       <form onSubmit={submit} className="bg-white p-6 rounded shadow w-80 space-y-4">

//         <h2 className="text-xl font-bold text-center">Login</h2>

//         <input
//           placeholder="Email"
//           className="border p-2 w-full"
//           onChange={(e)=>setForm({...form,email:e.target.value})}
//         />

//         <input
//           type="password"
//           placeholder="Password"
//           className="border p-2 w-full"
//           onChange={(e)=>setForm({...form,password:e.target.value})}
//         />

//         <button className="bg-cyan-500 text-white w-full py-2">
//           Login
//         </button>

//       </form>
//     </div>
//   );
// }

"use client";

import { useState } from "react";
import API from "@/lib/api";
import { useRouter } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLock, faEnvelope, faCircleChevronRight } from "@fortawesome/free-solid-svg-icons";

export default function Login() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await API.post("/auth/login", form);

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);

      if (res.data.role === "admin") {
        router.push("/");
      } else {
        router.push("/sales");
      }
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#f8fafc] font-sans p-4">
      <div className="w-full max-w-[400px]">
        
        {/* LOGO AREA */}
        <div className="text-center mb-10">
          <h1 className="text-5xl font-black italic tracking-tighter uppercase text-slate-900">
            IMS <span className="text-blue-600">V2</span>
          </h1>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] mt-2">
            Secure Terminal Access
          </p>
        </div>

        <div className="bg-white p-10 rounded-[3rem] shadow-2xl shadow-blue-500/5 border border-gray-100">
          <form onSubmit={submit} className="space-y-6">
            
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
              <div className="relative group">
                <FontAwesomeIcon icon={faEnvelope} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-600 transition-colors" />
                <input
                  type="email"
                  placeholder="name@company.com"
                  required
                  className="w-full pl-14 pr-5 py-4 bg-slate-50 border-none rounded-2xl focus:ring-4 focus:ring-blue-500/10 font-bold text-sm transition-all outline-none text-slate-800"
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Password</label>
              <div className="relative group">
                <FontAwesomeIcon icon={faLock} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-600 transition-colors" />
                <input
                  type="password"
                  placeholder="••••••••"
                  required
                  className="w-full pl-14 pr-5 py-4 bg-slate-50 border-none rounded-2xl focus:ring-4 focus:ring-blue-500/10 font-bold text-sm transition-all outline-none text-slate-800"
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                />
              </div>
            </div>

            <button 
              disabled={loading}
              className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-[11px] shadow-xl shadow-slate-200 hover:bg-blue-600 transition-all active:scale-[0.97] flex items-center justify-center gap-3 disabled:bg-slate-100 disabled:text-slate-400"
            >
              {loading ? "Authenticating..." : (
                <>
                  Access Dashboard
                  <FontAwesomeIcon icon={faCircleChevronRight} className="text-sm" />
                </>
              )}
            </button>
          </form>
        </div>

        <p className="text-center mt-10 text-[9px] font-black text-slate-300 uppercase tracking-[0.5em]">
          &copy; 2026 Bynix Technology Systems
        </p>
      </div>
    </div>
  );
}