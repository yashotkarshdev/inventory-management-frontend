// "use client";

// import { useState, useEffect } from "react";
// import { useRouter, useSearchParams } from "next/navigation";

// export default function AddUpdateStock() {
//     const router = useRouter();
//     const searchParams = useSearchParams();
//     const productId = searchParams.get("id"); // Agar ID hai toh update mode hai

//     const [formData, setFormData] = useState({
//         productName: "",
//         code: "",
//         category: "Beauty",
//         currentStock: "",
//         adjustmentType: "Addition", // Addition or Subtraction
//         quantity: "",
//         notes: ""
//     });

//     // Dummy logic to simulate fetching product data if it's an update
//     useEffect(() => {
//         if (productId) {
//             // Backend se data fetch karne ki jagah abhi demo data set kar rahe hain
//             setFormData(prev => ({
//                 ...prev,
//                 productName: "Organic Cream",
//                 code: "CREM01",
//                 currentStock: "10.0",
//             }));
//         }
//     }, [productId]);

//     const handleSubmit = (e) => {
//         e.preventDefault();

//         // Logic: Agar Addition hai toh add karo, Subtraction hai toh minus
//         const finalQty = formData.adjustmentType === "Addition"
//             ? Number(formData.currentStock) + Number(formData.quantity)
//             : Number(formData.currentStock) - Number(formData.quantity);

//         console.log(`Updating Stock for ${formData.productName}. New Qty: ${finalQty}`);

//         // Yahan tumhari API call aayegi (Axios ya Fetch)
//         router.push("/stock");
//     };

//     return (
//         <div className="p-8 bg-gray-50 min-h-screen font-sans">
//             <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">

//                 {/* Header */}
//                 <div className="p-6 border-b border-slate-100 flex justify-between items-center">
//                     <h1 className="text-xl font-bold text-slate-700">
//                         {productId ? "Update Stock Inventory" : "Add New Stock Entry"}
//                     </h1>
//                     <span className="text-[10px] bg-slate-100 text-slate-500 px-2 py-1 rounded font-bold uppercase">
//                         {productId ? `Product ID: ${productId}` : "Manual Entry"}
//                     </span>
//                 </div>

//                 <form onSubmit={handleSubmit} className="p-8 space-y-6">

//                     {/* Row 1: Product Info (Read Only if Update) */}
//                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                         <div className="space-y-2">
//                             <label className="text-sm font-semibold text-slate-600">Product Name</label>
//                             <input
//                                 type="text"
//                                 readOnly={!!productId}
//                                 value={formData.productName}
//                                 placeholder="Search or enter product"
//                                 onChange={(e) => setFormData({ ...formData, productName: e.target.value })}
//                                 className={`w-full px-4 py-2.5 rounded-lg border border-slate-200 outline-none text-sm ${productId ? 'bg-slate-50 text-slate-400 cursor-not-allowed' : 'focus:border-cyan-500'}`}
//                             />
//                         </div>
//                         <div className="space-y-2">
//                             <label className="text-sm font-semibold text-slate-600">Product Code</label>
//                             <input
//                                 type="text"
//                                 readOnly={!!productId}
//                                 value={formData.code}
//                                 placeholder="CREM01"
//                                 // onChange add karne se "Console Error" fix ho jayega
//                                 onChange={(e) => setFormData({ ...formData, code: e.target.value })}
//                                 className={`w-full px-4 py-2.5 rounded-lg border border-slate-200 outline-none text-sm ${productId ? 'bg-slate-50 text-slate-400 cursor-not-allowed' : 'focus:border-cyan-500'
//                                     }`}
//                             />
//                         </div>
//                     </div>

//                     {/* Row 2: Current Stock & Adjustment Type */}
//                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                         <div className="space-y-2">
//                             <label className="text-sm font-semibold text-slate-600">Current Stock</label>
//                             <div className="relative">
//                                 <input
//                                     type="text"
//                                     readOnly
//                                     value={formData.currentStock || "0.0"}
//                                     className="w-full px-4 py-2.5 rounded-lg border border-slate-200 bg-slate-50 text-slate-500 outline-none text-sm font-bold"
//                                 />
//                                 <i className="fa-solid fa-boxes-stacked absolute right-4 top-1/2 -translate-y-1/2 text-slate-300"></i>
//                             </div>
//                         </div>
//                         <div className="space-y-2">
//                             <label className="text-sm font-semibold text-slate-600">Adjustment Type *</label>
//                             <div className="relative">
//                                 <select
//                                     value={formData.adjustmentType}
//                                     onChange={(e) => setFormData({ ...formData, adjustmentType: e.target.value })}
//                                     className="w-full appearance-none px-4 py-2.5 rounded-lg border border-slate-200 focus:border-cyan-500 outline-none bg-white text-sm text-slate-700"
//                                 >
//                                     <option value="Addition">Addition (+)</option>
//                                     <option value="Subtraction">Subtraction (-)</option>
//                                 </select>
//                                 <i className="fa-solid fa-chevron-down absolute right-4 top-1/2 -translate-y-1/2 text-[10px] text-slate-400"></i>
//                             </div>
//                         </div>
//                     </div>

//                     {/* Row 3: Adjustment Quantity */}
//                     <div className="space-y-2">
//                         <label className="text-sm font-semibold text-slate-600">Adjustment Quantity *</label>
//                         <input
//                             type="number"
//                             required
//                             placeholder="How many units to add/remove?"
//                             value={formData.quantity}
//                             onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
//                             className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:border-cyan-500 outline-none text-sm font-semibold text-slate-700"
//                         />
//                     </div>

//                     {/* Row 4: Notes */}
//                     <div className="space-y-2">
//                         <label className="text-sm font-semibold text-slate-600">Reason / Notes</label>
//                         <textarea
//                             rows="3"
//                             placeholder="e.g. New shipment arrived, damaged items, etc."
//                             value={formData.notes}
//                             onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
//                             className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-cyan-500 outline-none text-sm resize-none"
//                         ></textarea>
//                     </div>

//                     {/* Actions */}
//                     <div className="flex gap-3 pt-4 border-t border-slate-50">
//                         <button
//                             type="submit"
//                             className="bg-[#22d3ee] hover:bg-[#0891b2] text-white px-8 py-2.5 rounded-lg font-bold text-sm transition-all shadow-sm flex items-center gap-2"
//                         >
//                             <i className={`fa-solid ${productId ? 'fa-rotate' : 'fa-plus'}`}></i>
//                             {productId ? "Update Stock" : "Add Entry"}
//                         </button>
//                         <button
//                             type="button"
//                             onClick={() => router.back()}
//                             className="bg-slate-100 hover:bg-slate-200 text-slate-500 px-8 py-2.5 rounded-lg font-bold text-sm transition-all shadow-sm"
//                         >
//                             Cancel
//                         </button>
//                     </div>
//                 </form>
//             </div>
//         </div>
//     );
// }

// "use client";

// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import API from "@/lib/api";

// export default function AddStock() {
//   const router = useRouter();

//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(false);

//   const [form, setForm] = useState({
//     product: "",
//     quantity: "",
//     type: "IN",
//   });

//   const selectedProduct = products.find(p => p._id === form.product);

//   useEffect(() => {
//     API.get("/products").then(res => setProducts(res.data));
//   }, []);

//   const submit = async (e) => {
//     e.preventDefault();

//     if (!form.product || !form.quantity) {
//       return alert("All fields required");
//     }

//     if (Number(form.quantity) <= 0) {
//       return alert("Quantity must be greater than 0");
//     }

//     try {
//       setLoading(true);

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

//         <h2 className="text-xl font-bold mb-4">Add Stock</h2>

//         <form onSubmit={submit} className="space-y-4">

//           {/* PRODUCT */}
//           <select
//             value={form.product}
//             className="border p-2 w-full"
//             onChange={(e) =>
//               setForm({ ...form, product: e.target.value })
//             }
//           >
//             <option value="">Select Product</option>

//             {products
//               .filter(p => p.status === "active")
//               .map(p => (
//                 <option key={p._id} value={p._id}>
//                   {p.name} (Stock: {p.quantity})
//                 </option>
//               ))}
//           </select>

//           {/* 🔥 LIVE STOCK INFO */}
//           {selectedProduct && (
//             <p className="text-sm text-gray-600">
//               Current Stock:{" "}
//               <span className="font-semibold text-cyan-600">
//                 {selectedProduct.quantity}
//               </span>
//             </p>
//           )}

//           {/* QUANTITY */}
//           <input
//             type="number"
//             value={form.quantity}
//             placeholder="Quantity"
//             className="border p-2 w-full"
//             onChange={(e) =>
//               setForm({ ...form, quantity: e.target.value })
//             }
//           />

//           {/* TYPE */}
//           <select
//             value={form.type}
//             className="border p-2 w-full"
//             onChange={(e) =>
//               setForm({ ...form, type: e.target.value })
//             }
//           >
//             <option value="IN">IN (Add)</option>
//             <option value="OUT">OUT (Remove)</option>
//           </select>

//           {/* 🔥 OUT WARNING */}
//           {form.type === "OUT" && selectedProduct && (
//             <p className="text-xs text-red-500">
//               Available: {selectedProduct.quantity}
//             </p>
//           )}

//           {/* BUTTON */}
//           <button
//             disabled={loading}
//             className="bg-cyan-500 hover:bg-cyan-600 text-white px-4 py-2 w-full rounded"
//           >
//             {loading ? "Saving..." : "Save"}
//           </button>

//         </form>
//       </div>
//     </div>
//   );
// }

// "use client";

// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import API from "@/lib/api";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { faArrowLeft, faPlusCircle, faBox, faHashtag, faExchangeAlt, faExclamationTriangle } from "@fortawesome/free-solid-svg-icons";

// export default function AddStock() {
//   const router = useRouter();

//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(false);

//   const [form, setForm] = useState({
//     product: "",
//     quantity: "",
//     type: "IN",
//   });

//   const selectedProduct = products.find(p => p._id === form.product);

//   useEffect(() => {
//     API.get("/products").then(res => setProducts(res.data));
//   }, []);

//   const submit = async (e) => {
//     e.preventDefault();

//     if (!form.product || !form.quantity) {
//       return alert("All fields are required!");
//     }

//     if (Number(form.quantity) <= 0) {
//       return alert("Quantity 0 se zyada honi chahiye!");
//     }

//     try {
//       setLoading(true);

//       await API.post("/stock", {
//         ...form,
//         quantity: Number(form.quantity),
//       });

//       router.push("/stock");
//     } catch (err) {
//       alert(err.response?.data?.message || "Error saving stock");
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
//           Back to Ledger
//         </button>

//         <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
          
//           {/* Form Banner */}
//           <div className="p-8 border-b border-slate-100 bg-slate-900 text-white">
//             <h2 className="text-2xl font-black uppercase tracking-tight flex items-center gap-3">
//               <FontAwesomeIcon icon={faPlusCircle} className="text-blue-500" />
//               New Movement
//             </h2>
//             <p className="text-slate-400 text-sm mt-1">Stock IN (Arrival) ya OUT (Dispatch) record karein.</p>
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
//                   {products
//                     .filter(p => p.status === "active")
//                     .map(p => (
//                       <option key={p._id} value={p._id}>
//                         {p.name}
//                       </option>
//                     ))}
//                 </select>
//                 <FontAwesomeIcon icon={faBox} className="absolute left-5 text-slate-300 pointer-events-none" />
//               </div>
              
//               {/* LIVE STOCK INFO */}
//               {selectedProduct && (
//                 <div className="mt-2 flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-lg border border-blue-100">
//                   <span className="text-[10px] font-black text-blue-400 uppercase tracking-wider">Current Inventory:</span>
//                   <span className="font-black text-blue-700">{selectedProduct.quantity} Units</span>
//                 </div>
//               )}
//             </div>

//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
//               {/* QUANTITY */}
//               <div>
//                 <label className="block text-[10px] font-black text-slate-500 uppercase mb-2 tracking-widest">Movement Quantity</label>
//                 <div className="relative flex items-center">
//                   <input
//                     type="number"
//                     min="1"
//                     placeholder="Enter Qty"
//                     className="w-full h-14 border-2 border-slate-100 pl-12 rounded-2xl focus:border-blue-600 focus:outline-none text-xl font-black text-blue-600 shadow-sm"
//                     onChange={(e) => setForm({ ...form, quantity: e.target.value })}
//                   />
//                   <FontAwesomeIcon icon={faHashtag} className="absolute left-5 text-slate-400" />
//                 </div>
//               </div>

//               {/* MOVEMENT TYPE */}
//               <div>
//                 <label className="block text-[10px] font-black text-slate-500 uppercase mb-2 tracking-widest">Type (IN/OUT)</label>
//                 <div className="relative flex items-center">
//                   <select
//                     value={form.type}
//                     className={`w-full h-14 border-2 border-slate-100 pl-12 pr-4 rounded-2xl focus:outline-none font-black appearance-none shadow-sm transition-colors ${
//                       form.type === "IN" ? "bg-green-50 border-green-200 text-green-700" : "bg-red-50 border-red-200 text-red-700"
//                     }`}
//                     onChange={(e) => setForm({ ...form, type: e.target.value })}
//                   >
//                     <option value="IN">➕ STOCK IN</option>
//                     <option value="OUT">➖ STOCK OUT</option>
//                   </select>
//                   <FontAwesomeIcon icon={faExchangeAlt} className={`absolute left-5 ${form.type === "IN" ? "text-green-400" : "text-red-400"}`} />
//                 </div>
//               </div>

//             </div>

//             {/* OUT WARNING MESSAGE */}
//             {form.type === "OUT" && selectedProduct && (
//               <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl flex items-start gap-3">
//                 <FontAwesomeIcon icon={faExclamationTriangle} className="text-amber-500 mt-1" />
//                 <div>
//                   <p className="text-xs font-black text-amber-700 uppercase tracking-wider leading-none">Caution: Dispatching Stock</p>
//                   <p className="text-sm text-amber-600 font-medium">Available balance is {selectedProduct.quantity} units. Make sure the outgoing quantity doesn't exceed this.</p>
//                 </div>
//               </div>
//             )}

//             {/* ACTION BUTTON */}
//             <div className="pt-6">
//               <button
//                 disabled={loading}
//                 className={`
//                   w-full py-5 rounded-2xl font-black text-xl transition-all flex items-center justify-center gap-4 shadow-xl
//                   ${loading ? "bg-slate-300 text-slate-500" : "bg-blue-600 hover:bg-blue-700 text-white active:scale-95"}
//                 `}
//               >
//                 <FontAwesomeIcon icon={faPlusCircle} />
//                 {loading ? "RECORDING..." : "CONFIRM MOVEMENT"}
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
import { useRouter } from "next/navigation";
import API from "@/lib/api";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faPlusCircle,
  faBox,
  faHashtag
} from "@fortawesome/free-solid-svg-icons";
import useAuth from "@/hooks/useAuth";

export default function AddStock() {
    useAuth(["admin"]);
  const router = useRouter();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    product: "",
    quantity: "",
    type: "IN", // 🔥 FIXED (Admin only IN)
  });

  const selectedProduct = products.find(p => p._id === form.product);

  useEffect(() => {
    API.get("/products")
      .then(res => setProducts(res.data))
      .catch(() => alert("Failed to load products"));
  }, []);

  const submit = async (e) => {
    e.preventDefault();

    if (!form.product || !form.quantity) {
      return alert("All fields are required!");
    }

    if (Number(form.quantity) <= 0) {
      return alert("Quantity must be greater than 0");
    }

    try {
      setLoading(true);

      await API.post("/stock", {
        product: form.product,
        quantity: Number(form.quantity),
        type: "IN", // 🔥 HARD FIX
      });

      router.push("/stock");

    } catch (err) {
      alert(err.response?.data?.message || "Error saving stock");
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

        <div className="bg-white rounded-3xl shadow border overflow-hidden">

          {/* HEADER */}
          <div className="p-8 border-b bg-slate-900 text-white">
            <h2 className="text-2xl font-black flex items-center gap-3">
              <FontAwesomeIcon icon={faPlusCircle} className="text-cyan-400" />
              Add Stock (IN)
            </h2>
            <p className="text-slate-400 text-sm mt-1">
              New stock arrival / purchase entry
            </p>
          </div>

          <form onSubmit={submit} className="p-8 space-y-6">

            {/* PRODUCT */}
            <div>
              <label className="text-xs font-bold text-slate-500 mb-2 block">
                Select Product
              </label>

              <div className="relative">
                <select
                  value={form.product}
                  onChange={(e) =>
                    setForm({ ...form, product: e.target.value })
                  }
                  className="w-full h-14 border-2 border-slate-200 pl-12 pr-4 rounded-xl focus:border-cyan-500 outline-none font-medium"
                >
                  <option value="">Choose Product</option>

                  {products
                    .filter(p => p.status === "active")
                    .map(p => (
                      <option key={p._id} value={p._id}>
                        {p.name}
                      </option>
                    ))}
                </select>

                <FontAwesomeIcon
                  icon={faBox}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />
              </div>

              {/* CURRENT STOCK */}
              {selectedProduct && (
                <p className="text-sm mt-2 text-gray-600">
                  Current Stock:{" "}
                  <span className="font-bold text-cyan-600">
                    {selectedProduct.quantity}
                  </span>
                </p>
              )}
            </div>

            {/* QUANTITY */}
            <div>
              <label className="text-xs font-bold text-slate-500 mb-2 block">
                Quantity
              </label>

              <div className="relative">
                <input
                  type="number"
                  min="1"
                  value={form.quantity}
                  onChange={(e) =>
                    setForm({ ...form, quantity: e.target.value })
                  }
                  placeholder="Enter quantity"
                  className="w-full h-14 border-2 border-slate-200 pl-12 rounded-xl focus:border-cyan-500 outline-none font-semibold"
                />

                <FontAwesomeIcon
                  icon={faHashtag}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />
              </div>
            </div>

            {/* BUTTON */}
            <button
              disabled={loading}
              className={`w-full py-4 rounded-xl font-bold text-lg transition ${
                loading
                  ? "bg-gray-300 text-gray-500"
                  : "bg-cyan-500 hover:bg-cyan-600 text-white"
              }`}
            >
              {loading ? "Saving..." : "Add Stock"}
            </button>

          </form>
        </div>
      </div>
    </div>
  );
}