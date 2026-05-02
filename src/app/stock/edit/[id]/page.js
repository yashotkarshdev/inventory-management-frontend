// "use client";

// import { useEffect, useState } from "react";
// import { useParams, useRouter } from "next/navigation";
// import API from "@/lib/api";

// export default function EditStock() {
//   const { id } = useParams();
//   const router = useRouter();

//   const [products, setProducts] = useState([]);

//   const [form, setForm] = useState({
//     product: "",
//     quantity: "",
//     type: "IN",
//   });

//   const [loading, setLoading] = useState(false);

//   // 🔥 FETCH DATA
//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const [stockRes, productRes] = await Promise.all([
//           API.get("/stock"),
//           API.get("/products"),
//         ]);

//         const stock = stockRes.data.find((s) => s._id === id);

//         if (!stock) return alert("Stock not found");

//         setForm({
//           product: stock.product?._id,
//           quantity: stock.quantity,
//           type: stock.type,
//         });

//         setProducts(productRes.data);

//       } catch (err) {
//         console.error(err);
//       }
//     };

//     fetchData();
//   }, [id]);

//   // 🔥 SAFE UPDATE (DELETE + CREATE)
//   const submit = async (e) => {
//     e.preventDefault();

//     if (!form.product || !form.quantity) {
//       return alert("All fields required");
//     }

//     try {
//       setLoading(true);

//       // STEP 1: DELETE OLD ENTRY
//       await API.delete(`/stock/${id}`);

//       // STEP 2: CREATE NEW ENTRY
//       await API.post("/stock", {
//         ...form,
//         quantity: Number(form.quantity),
//       });

//       router.push("/stock");

//     } catch (err) {
//       alert(err.response?.data?.message || "Error");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="p-8 bg-gray-100 min-h-screen flex justify-center">
//       <div className="bg-white p-6 rounded-xl w-full max-w-lg">

//         <h2 className="text-xl font-bold mb-4">Edit Stock</h2>

//         <form onSubmit={submit} className="space-y-4">

//           {/* PRODUCT */}
//           <select
//             value={form.product}
//             className="border p-2 w-full"
//             onChange={(e)=>setForm({...form,product:e.target.value})}
//           >
//             <option value="">Select Product</option>
//             {products.map(p=>(
//               <option key={p._id} value={p._id}>
//                 {p.name} (Stock: {p.quantity})
//               </option>
//             ))}
//           </select>

//           {/* QUANTITY */}
//           <input
//             type="number"
//             value={form.quantity}
//             className="border p-2 w-full"
//             onChange={(e)=>setForm({...form,quantity:e.target.value})}
//           />

//           {/* TYPE */}
//           <select
//             value={form.type}
//             className="border p-2 w-full"
//             onChange={(e)=>setForm({...form,type:e.target.value})}
//           >
//             <option value="IN">IN</option>
//             <option value="OUT">OUT</option>
//           </select>

//           {/* BUTTON */}
//           <button
//             disabled={loading}
//             className="bg-cyan-500 text-white px-4 py-2 w-full"
//           >
//             {loading ? "Updating..." : "Update"}
//           </button>

//         </form>
//       </div>
//     </div>
//   );
// }

// "use client";

// import { useEffect, useState } from "react";
// import { useParams, useRouter } from "next/navigation";
// import API from "@/lib/api";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { faArrowLeft, faSave, faBoxOpen, faArrowRightArrowLeft, faHashtag } from "@fortawesome/free-solid-svg-icons";

// export default function EditStock() {
//   const { id } = useParams();
//   const router = useRouter();

//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [form, setForm] = useState({
//     product: "",
//     quantity: "",
//     type: "IN",
//   });

//   // 🔥 FETCH DATA (Logic untouched)
//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const [stockRes, productRes] = await Promise.all([
//           API.get("/stock"),
//           API.get("/products"),
//         ]);

//         const stock = stockRes.data.find((s) => s._id === id);
//         if (!stock) return alert("Stock not found");

//         setForm({
//           product: stock.product?._id,
//           quantity: stock.quantity,
//           type: stock.type,
//         });

//         setProducts(productRes.data);
//       } catch (err) {
//         console.error(err);
//       }
//     };
//     fetchData();
//   }, [id]);

//   // 🔥 SAFE UPDATE (Logic untouched to prevent backend breakage)
//   const submit = async (e) => {
//     e.preventDefault();

//     if (!form.product || !form.quantity) {
//       return alert("Saari fields bharna zaroori hai!");
//     }

//     try {
//       setLoading(true);
//       // STEP 1: DELETE OLD ENTRY
//       await API.delete(`/stock/${id}`);

//       // STEP 2: CREATE NEW ENTRY
//       await API.post("/stock", {
//         ...form,
//         quantity: Number(form.quantity),
//       });

//       router.push("/stock");
//     } catch (err) {
//       alert(err.response?.data?.message || "Kuch galti hui hai");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="p-4 md:p-10 bg-gray-50 min-h-screen">
//       <div className="max-w-2xl mx-auto">
        
//         {/* Navigation */}
//         <button 
//           onClick={() => router.back()}
//           className="mb-6 flex items-center gap-2 text-slate-500 hover:text-slate-900 font-bold transition-all"
//         >
//           <FontAwesomeIcon icon={faArrowLeft} />
//           Back to Stock Ledger
//         </button>

//         <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
//           {/* Form Banner */}
//           <div className="p-8 border-b border-slate-100 bg-slate-900 text-white">
//             <h2 className="text-2xl font-black uppercase tracking-tight flex items-center gap-3">
//               <FontAwesomeIcon icon={faArrowRightArrowLeft} className="text-blue-500" />
//               Edit Movement
//             </h2>
//             <p className="text-slate-400 text-sm mt-1">Stock IN/OUT entry ko modify karein.</p>
//           </div>

//           <form onSubmit={submit} className="p-8 space-y-6">
            
//             {/* PRODUCT SELECT */}
//             <div>
//               <label className="block text-[10px] font-black text-slate-500 uppercase mb-2 tracking-widest">Select Product</label>
//               <div className="relative flex items-center">
//                 <select
//                   value={form.product}
//                   className="w-full h-14 border-2 border-slate-100 pl-12 pr-4 rounded-2xl focus:border-blue-600 focus:outline-none appearance-none bg-white font-bold text-slate-700 shadow-sm"
//                   onChange={(e) => setForm({ ...form, product: e.target.value })}
//                 >
//                   <option value="">Choose Product</option>
//                   {products.map(p => (
//                     <option key={p._id} value={p._id}>
//                       {p.name} (Available: {p.quantity})
//                     </option>
//                   ))}
//                 </select>
//                 <FontAwesomeIcon icon={faBoxOpen} className="absolute left-5 text-slate-300 pointer-events-none" />
//               </div>
//             </div>

//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
//               {/* QUANTITY */}
//               <div>
//                 <label className="block text-[10px] font-black text-slate-500 uppercase mb-2 tracking-widest">Movement Quantity</label>
//                 <div className="relative flex items-center">
//                   <input
//                     type="number"
//                     min="1"
//                     value={form.quantity}
//                     className="w-full h-14 border-2 border-slate-100 pl-12 rounded-2xl focus:border-blue-600 focus:outline-none text-xl font-black text-blue-600 shadow-sm"
//                     onChange={(e) => {
//                       const val = e.target.value;
//                       setForm({ ...form, quantity: val < 0 ? 0 : val });
//                     }}
//                   />
//                   <FontAwesomeIcon icon={faHashtag} className="absolute left-5 text-slate-400" />
//                 </div>
//               </div>

//               {/* MOVEMENT TYPE */}
//               <div>
//                 <label className="block text-[10px] font-black text-slate-500 uppercase mb-2 tracking-widest">Movement Type</label>
//                 <select
//                   value={form.type}
//                   className={`w-full h-14 border-2 border-slate-100 px-4 rounded-2xl focus:outline-none font-black text-center shadow-sm ${
//                     form.type === "IN" ? "bg-green-50 border-green-200 text-green-700" : "bg-red-50 border-red-200 text-red-700"
//                   }`}
//                   onChange={(e) => setForm({ ...form, type: e.target.value })}
//                 >
//                   <option value="IN">➕ STOCK IN (Add)</option>
//                   <option value="OUT">➖ STOCK OUT (Reduce)</option>
//                 </select>
//               </div>

//             </div>

//             {/* ACTION BUTTON */}
//             <div className="pt-6">
//               <button
//                 disabled={loading}
//                 className={`
//                   w-full py-5 rounded-2xl font-black text-xl transition-all flex items-center justify-center gap-4 shadow-xl
//                   ${loading ? "bg-slate-300 text-slate-500" : "bg-blue-600 hover:bg-blue-700 text-white active:scale-95"}
//                 `}
//               >
//                 <FontAwesomeIcon icon={faSave} />
//                 {loading ? "CORRECTING RECORDS..." : "UPDATE ENTRY"}
//               </button>
//             </div>

//           </form>
//         </div>
//       </div>
//     </div>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import API from "@/lib/api";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faSave,
  faBoxOpen,
  faHashtag,
  faTriangleExclamation
} from "@fortawesome/free-solid-svg-icons";
import useAuth from "@/hooks/useAuth";

export default function EditStock() {
    useAuth(["admin"]);
  const { id } = useParams();
  const router = useRouter();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isOutEntry, setIsOutEntry] = useState(false);

  const [form, setForm] = useState({
    product: "",
    quantity: "",
    type: "IN",
  });

  // 🔥 FETCH DATA
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [stockRes, productRes] = await Promise.all([
          API.get("/stock"),
          API.get("/products"),
        ]);

        const stock = stockRes.data.find((s) => s._id === id);
        if (!stock) return alert("Stock not found");

        // 🔥 BLOCK OUT EDIT
        if (stock.type === "OUT") {
          setIsOutEntry(true);
        }

        setForm({
          product: stock.product?._id,
          quantity: stock.quantity,
          type: stock.type,
        });

        setProducts(productRes.data);
      } catch (err) {
        console.error(err);
        alert("Error loading data");
      }
    };

    fetchData();
  }, [id]);

  // 🔥 SAFE UPDATE (ONLY FOR IN)
  const submit = async (e) => {
    e.preventDefault();

    if (isOutEntry) {
      return alert("OUT entries cannot be edited. Use Sales system.");
    }

    if (!form.product || !form.quantity) {
      return alert("All fields required");
    }

    if (Number(form.quantity) <= 0) {
      return alert("Quantity must be greater than 0");
    }

    try {
      setLoading(true);

      // STEP 1 → DELETE OLD
      await API.delete(`/stock/${id}`);

      // STEP 2 → CREATE NEW (IN only)
      await API.post("/stock", {
        product: form.product,
        quantity: Number(form.quantity),
        type: "IN",
      });

      router.push("/stock");

    } catch (err) {
      alert(err.response?.data?.message || "Update failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 md:p-10 bg-gray-50 min-h-screen">
      <div className="max-w-2xl mx-auto">

        {/* BACK */}
        <button
          onClick={() => router.back()}
          className="mb-6 flex items-center gap-2 text-slate-500 hover:text-slate-900 font-bold"
        >
          <FontAwesomeIcon icon={faArrowLeft} />
          Back
        </button>

        <div className="bg-white rounded-2xl shadow border overflow-hidden">

          {/* HEADER */}
          <div className="p-6 bg-slate-900 text-white">
            <h2 className="text-xl font-bold">
              Correct Stock Entry
            </h2>
            <p className="text-sm text-gray-400">
              Only IN entries can be corrected
            </p>
          </div>

          <form onSubmit={submit} className="p-6 space-y-5">

            {/* WARNING */}
            <div className="bg-yellow-100 text-yellow-800 p-3 rounded flex gap-2 items-center">
              <FontAwesomeIcon icon={faTriangleExclamation} />
              Editing will delete old entry and create a new one
            </div>

            {/* OUT BLOCK */}
            {isOutEntry && (
              <div className="bg-red-100 text-red-600 p-3 rounded">
                OUT entries cannot be edited. Go to Sales.
              </div>
            )}

            {/* PRODUCT */}
            <div>
              <label className="text-sm font-semibold">Product</label>

              <div className="relative mt-1">
                <select
                  disabled={isOutEntry}
                  value={form.product}
                  onChange={(e) =>
                    setForm({ ...form, product: e.target.value })
                  }
                  className="w-full border p-3 pl-10 rounded"
                >
                  <option value="">Select Product</option>
                  {products.map(p => (
                    <option key={p._id} value={p._id}>
                      {p.name}
                    </option>
                  ))}
                </select>

                <FontAwesomeIcon
                  icon={faBoxOpen}
                  className="absolute left-3 top-4 text-gray-400"
                />
              </div>
            </div>

            {/* QUANTITY */}
            <div>
              <label className="text-sm font-semibold">Quantity</label>

              <div className="relative mt-1">
                <input
                  type="number"
                  min="1"
                  disabled={isOutEntry}
                  value={form.quantity}
                  onChange={(e) =>
                    setForm({ ...form, quantity: e.target.value })
                  }
                  className="w-full border p-3 pl-10 rounded"
                />

                <FontAwesomeIcon
                  icon={faHashtag}
                  className="absolute left-3 top-4 text-gray-400"
                />
              </div>
            </div>

            {/* BUTTON */}
            {!isOutEntry && (
              <button
                disabled={loading}
                className="bg-cyan-500 text-white w-full py-3 rounded font-bold"
              >
                {loading ? "Updating..." : "Update Entry"}
              </button>
            )}

          </form>
        </div>
      </div>
    </div>
  );
}