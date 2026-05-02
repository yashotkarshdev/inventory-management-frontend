// "use client";

// import { useState } from "react";
// import Link from "next/link";
// import { useRouter } from "next/navigation";

// export default function StockPage() {
//   const router = useRouter();
//   const [stockItems, setStockItems] = useState([
//     { _id: "s1", name: "Organic Cream", category: "Beauty", code: "CREM01", quantity: 10.0, unit: "pc", img: "https://via.placeholder.com/40" },
//     { _id: "s2", name: "Rain Umbrella", category: "Grocery", code: "UM01", quantity: 2.0, unit: "pc", img: "https://via.placeholder.com/40" },
//     { _id: "s3", name: "Serum Bottle", category: "Beauty", code: "SEM01", quantity: 0.0, unit: "pc", img: "https://via.placeholder.com/40" },
//     { _id: "s4", name: "Coffee Beans", category: "Food", code: "COF01", quantity: 50.0, unit: "kg", img: "https://via.placeholder.com/40" },
//   ]);

//   // Status Badge with previous premium styling
//   const getStockBadge = (qty) => {
//     if (qty <= 0) return <span className="bg-rose-50 text-rose-500 px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider border border-rose-100">Out of Stock</span>;
//     if (qty <= 5) return <span className="bg-amber-50 text-amber-500 px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider border border-amber-100">Low Stock</span>;
//     return <span className="bg-emerald-50 text-emerald-500 px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider border border-emerald-100">In Stock</span>;
//   };

//   return (
//     <div className="p-8 bg-gray-50 min-h-screen">
//       {/* Header Section match with Product List */}
//       <div className="flex justify-between items-start mb-8">
//         <div>
//           <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Stock Inventory</h1>
//           <p className="text-sm text-slate-500 mt-1">Monitor and manage your real-time product stock levels.</p>
//         </div>
//         <Link
//           href="/stock/add"
//           className="bg-[#22d3ee] hover:bg-[#0891b2] text-white px-5 py-2.5 rounded-lg flex items-center gap-2 font-bold text-sm shadow-sm transition-all"
//         >
//           <i className="fa-solid fa-plus"></i>
//           Manual Adjustment
//         </Link>
//       </div>

//       {/* Stats Cards with soft shadows */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
//         <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
//           <div className="w-12 h-12 bg-cyan-50 rounded-full flex items-center justify-center text-cyan-500">
//             <i className="fa-solid fa-boxes-stacked text-xl"></i>
//           </div>
//           <div>
//             <p className="text-[11px] text-slate-400 font-bold uppercase tracking-widest">Total SKU</p>
//             <h3 className="text-2xl font-bold text-slate-800">{stockItems.length}</h3>
//           </div>
//         </div>
//         <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
//           <div className="w-12 h-12 bg-rose-50 rounded-full flex items-center justify-center text-rose-500">
//             <i className="fa-solid fa-triangle-exclamation text-xl"></i>
//           </div>
//           <div>
//             <p className="text-[11px] text-slate-400 font-bold uppercase tracking-widest">Critical Alert</p>
//             <h3 className="text-2xl font-bold text-slate-800">
//               {stockItems.filter(i => i.quantity <= 5).length}
//             </h3>
//           </div>
//         </div>
//       </div>

//       {/* Premium Table Container */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <table className="w-full text-left border-collapse">
//           <thead>
//             <tr className="bg-slate-50 border-b border-slate-200">
//               <th className="p-4 font-bold text-slate-600 text-[11px] uppercase tracking-wider">
//                 <div className="flex items-center gap-2">Product <i className="fa-solid fa-sort text-[10px] text-slate-300"></i></div>
//               </th>
//               <th className="p-4 font-bold text-slate-600 text-[11px] uppercase tracking-wider">Category</th>
//               <th className="p-4 font-bold text-slate-600 text-[11px] uppercase tracking-wider">Code</th>
//               <th className="p-4 font-bold text-slate-600 text-[11px] uppercase tracking-wider">
//                  <div className="flex items-center gap-2">Quantity <i className="fa-solid fa-sort text-[10px] text-slate-300"></i></div>
//               </th>
//               <th className="p-4 font-bold text-slate-600 text-[11px] uppercase tracking-wider">Status</th>
//               <th className="p-4 font-bold text-slate-600 text-[11px] uppercase tracking-wider text-right">Action</th>
//             </tr>
//           </thead>
//           <tbody className="divide-y divide-slate-100">
//             {stockItems.map((item) => (
//               <tr key={item._id} className="hover:bg-slate-50/50 transition-colors group">
//                 <td className="p-4">
//                   <div className="flex items-center gap-3">
//                     <img src={item.img} className="w-10 h-10 rounded-lg object-cover border border-slate-100 shadow-sm" alt="" />
//                     <div>
//                       <div className="font-bold text-slate-700 text-sm">{item.name}</div>
//                       <div className="text-[10px] text-slate-400 uppercase font-medium">Test Product</div>
//                     </div>
//                   </div>
//                 </td>
//                 <td className="p-4 text-sm text-slate-500 font-medium">{item.category}</td>
//                 <td className="p-4 text-sm font-mono text-slate-400">{item.code}</td>
//                 <td className={`p-4 text-sm font-bold ${item.quantity <= 5 ? 'text-rose-500' : 'text-slate-700'}`}>
//                   {item.quantity.toFixed(1)} <span className="text-[10px] text-slate-400 font-normal uppercase">{item.unit}</span>
//                 </td>
//                 <td className="p-4">
//                   {getStockBadge(item.quantity)}
//                 </td>
//                 <td className="p-4 text-right">
//                   <button 
//                     onClick={() => router.push(`/stock/add?id=${item._id}`)}
//                     className="bg-cyan-50 text-cyan-500 hover:bg-cyan-100 px-3 py-1.5 rounded-md text-[11px] font-bold uppercase transition-all shadow-sm border border-cyan-100"
//                   >
//                     <i className="fa-solid fa-pen-to-square mr-1"></i> Update
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>

//         {stockItems.length === 0 && (
//           <div className="p-20 text-center flex flex-col items-center gap-3">
//             <i className="fa-solid fa-layer-group text-4xl text-slate-200"></i>
//             <p className="text-slate-400 text-sm font-medium">No stock data available.</p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// "use client";

// import { useEffect, useState } from "react";
// import Link from "next/link";
// import API from "@/lib/api";

// export default function StockPage() {
//   const [data, setData] = useState([]);

//   const fetchData = async () => {
//     try {
//       const res = await API.get("/stock");
//       setData(res.data);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   useEffect(() => {
//     fetchData();
//   }, []);

//   const handleDelete = async (id) => {
//     if (!confirm("Delete this entry?")) return;

//     try {
//       await API.delete(`/stock/${id}`);
//       fetchData();
//     } catch (err) {
//       alert(err.response?.data?.message || "Error deleting");
//     }
//   };

//   return (
//     <div className="p-8 bg-gray-50 min-h-screen">

//       {/* HEADER */}
//       <div className="flex justify-between items-center mb-8">
//         <div>
//           <h1 className="text-2xl font-bold text-slate-800">
//             Stock History
//           </h1>
//           <p className="text-sm text-slate-500">
//             Track all inventory movements (IN / OUT)
//           </p>
//         </div>

//         <Link
//           href="/stock/add"
//           className="bg-[#22d3ee] hover:bg-[#0891b2] text-white px-5 py-2.5 rounded-lg"
//         >
//           + Add Stock
//         </Link>
//       </div>

//       {/* SUMMARY */}
//       <div className="mb-4 text-sm text-gray-600">
//         Total Entries: {data.length}
//       </div>

//       {/* TABLE */}
//       <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
//         <table className="w-full table-fixed">

//           <thead>
//             <tr className="bg-slate-50 text-left">
//               <th className="p-4 w-[35%]">Product</th>
//               <th className="p-4 w-[10%]">Qty</th>
//               <th className="p-4 w-[15%]">Type</th>
//               <th className="p-4 w-[20%]">Date</th>
//               <th className="p-4 w-[20%] text-right">Action</th>
//             </tr>
//           </thead>

//           <tbody>
//             {data.map((s) => (
//               <tr key={s._id} className="border-t hover:bg-gray-50">

//                 {/* PRODUCT */}
//                 <td className="p-4">
//                   <div className="flex items-center gap-3">

//                     <img
//                       src={s.product?.image || "/no-image.png"}
//                       className="w-12 h-12 rounded object-cover"
//                     />

//                     <div className="min-w-0">
//                       <p className="font-medium truncate">
//                         {s.product?.name}
//                       </p>

//                       {/* 🔥 CURRENT STOCK */}
//                       <p className="text-xs text-gray-500">
//                         Current: {s.product?.quantity || 0}
//                       </p>
//                     </div>

//                   </div>
//                 </td>

//                 {/* QTY */}
//                 <td className="p-4 font-semibold text-sm">
//                   {s.quantity}
//                 </td>

//                 {/* TYPE */}
//                 <td className="p-4">
//                   <span
//                     className={`px-3 py-1 rounded-full text-xs font-semibold ${
//                       s.type === "IN"
//                         ? "bg-green-100 text-green-700"
//                         : "bg-red-100 text-red-700"
//                     }`}
//                   >
//                     {s.type}
//                   </span>
//                 </td>

//                 {/* DATE */}
//                 <td className="p-4 text-sm text-gray-500">
//                   {new Date(s.createdAt).toLocaleDateString()}
//                 </td>

//                 {/* ACTION */}
//                 <td className="p-4 text-right space-x-3 whitespace-nowrap">

//                   <Link
//                     href={`/stock/edit/${s._id}`}
//                     className="text-blue-500"
//                   >
//                     Edit
//                   </Link>

//                   <button
//                     onClick={() => handleDelete(s._id)}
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
//             No stock history found
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// "use client";

// import { useEffect, useState } from "react";
// import Link from "next/link";
// import API from "@/lib/api";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { faPlus, faHistory, faTrashAlt, faEdit, faArrowCircleUp, faArrowCircleDown } from "@fortawesome/free-solid-svg-icons";

// export default function StockPage() {
//   const [data, setData] = useState([]);

//   const [summary, setSummary] = useState([]);

//   const fetchSummary = async () => {
//     const res = await API.get("/stock/summary");
//     setSummary(res.data);
//   };

//   const fetchData = async () => {
//     try {
//       const res = await API.get("/stock");
//       setData(res.data);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   useEffect(() => {
//     fetchData();
//     fetchSummary();
//   }, []);

//   const handleDelete = async (id) => {
//     if (!confirm("Kya aap is stock entry ko delete karna chahte hain?")) return;
//     try {
//       await API.delete(`/stock/${id}`);
//       fetchData();
//     } catch (err) {
//       alert(err.response?.data?.message || "Error deleting");
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* HEADER SECTION */}
//       <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
//         <div>
//           <h1 className="text-3xl font-black text-slate-900 flex items-center gap-3">
//             <FontAwesomeIcon icon={faHistory} className="text-blue-600" />
//             Stock Ledger
//           </h1>
//           <p className="text-slate-500 font-medium">Monitoring all inventory IN/OUT movements</p>
//         </div>

//         <Link
//           href="/stock/add"
//           className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-4 rounded-xl font-bold text-lg shadow-lg shadow-blue-200 flex items-center justify-center gap-2 transition-all active:scale-95"
//         >
//           <FontAwesomeIcon icon={faPlus} />
//           Record Movement
//         </Link>
//       </div>

//       {/* QUICK SUMMARY CARDS */}
//       <div className="mb-6 flex gap-4">
//         <div className="bg-white border border-slate-200 px-4 py-2 rounded-lg text-sm font-bold text-slate-600 shadow-sm">
//           Total Movements: <span className="text-blue-600">{data.length}</span>
//         </div>
//       </div>

// <div className="bg-white rounded-2xl shadow border overflow-auto">
//   <table className="w-full border-collapse min-w-[850px]">

//     <thead>
//       <tr className="bg-slate-900 text-white text-left">
//         <th className="p-4">Product</th>
//         <th className="p-4 text-green-400">IN</th>
//         <th className="p-4 text-red-400">OUT</th>
//         <th className="p-4">Available</th>
//         <th className="p-4 text-right">Action</th>
//       </tr>
//     </thead>

//     <tbody>
//       {summary.map((s, i) => (
//         <tr key={i} className="border-t hover:bg-gray-50">

//           {/* PRODUCT */}
//           <td className="p-4 flex items-center gap-3">
//             <img src={s.product.image} className="w-10 h-10 rounded" />
//             {s.product.name}
//           </td>

//           {/* IN */}
//           <td className="p-4 font-bold text-green-600">
//             +{s.totalIn}
//           </td>

//           {/* OUT */}
//           <td className="p-4 font-bold text-red-600">
//             -{s.totalOut}
//           </td>

//           {/* AVAILABLE */}
//           <td className="p-4 font-bold text-blue-600">
//             {s.product.quantity}
//           </td>

//           {/* ACTION */}
//           <td className="p-4 text-right">
//             <Link
//               href={`/stock/add?product=${s.product._id}`}
//               className="text-blue-600 font-bold"
//             >
//               Add Stock
//             </Link>
//           </td>

//         </tr>
//       ))}
//     </tbody>

//   </table>
// </div>

//       {/* TABLE CONTAINER */}
//       <div className="bg-white rounded-2xl mt-10 shadow-sm border border-slate-200 overflow-hidden font-sans">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[850px]">
//             <thead>
//               <tr className="bg-slate-900 text-white">
//                 <th className="p-5 font-bold uppercase text-xs tracking-wider w-[35%]">Product Details</th>
//                 <th className="p-5 font-bold uppercase text-xs tracking-wider text-center">Qty</th>
//                 <th className="p-5 font-bold uppercase text-xs tracking-wider">Type</th>
//                 <th className="p-5 font-bold uppercase text-xs tracking-wider">Timestamp</th>
//                 <th className="p-5 font-bold uppercase text-xs tracking-wider text-right">Action</th>
//               </tr>
//             </thead>

//             <tbody className="divide-y divide-slate-100">
//               {data.map((s) => (
//                 <tr key={s._id} className="hover:bg-slate-50 transition-colors">

//                   {/* PRODUCT INFO */}
//                   <td className="p-5">
//                     <div className="flex items-center gap-4">
//                       <div className="w-12 h-12 rounded-lg bg-slate-100 border border-slate-200 overflow-hidden flex-shrink-0">
//                         <img
//                           src={s.product?.image || "/no-image.png"}
//                           className="w-full h-full object-cover"
//                           alt={s.product?.name}
//                         />
//                       </div>
//                       <div className="overflow-hidden">
//                         <p className="font-bold text-slate-900 truncate uppercase">{s.product?.name || "Unknown Product"}</p>
//                         <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">
//                           Current Stock: {s.product?.quantity || 0}
//                         </p>
//                       </div>
//                     </div>
//                   </td>

//                   {/* QUANTITY */}
//                   <td className="p-5 text-center">
//                     <span className="text-lg font-black text-slate-900">
//                       {s.quantity}
//                     </span>
//                   </td>

//                   {/* MOVEMENT TYPE (IN/OUT) */}
//                   <td className="p-5">
//                     <div className={`
//                       inline-flex items-center gap-2 px-3 py-1.5 rounded-lg font-black text-xs uppercase tracking-widest
//                       ${s.type === "IN" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}
//                     `}>
//                       <FontAwesomeIcon icon={s.type === "IN" ? faArrowCircleUp : faArrowCircleDown} />
//                       {s.type}
//                     </div>
//                   </td>

//                   {/* DATE & TIME */}
//                   <td className="p-5 text-sm font-semibold text-slate-500">
//                     {new Date(s.createdAt).toLocaleDateString('en-IN', {
//                       day: '2-digit',
//                       month: 'short',
//                       year: 'numeric'
//                     })}
//                   </td>

//                   {/* ACTIONS */}
//                   <td className="p-5 text-right">
//                     <div className="flex justify-end gap-2">
//                       <Link
//                         href={`/stock/edit/${s._id}`}
//                         className="bg-slate-100 hover:bg-blue-100 text-blue-600 p-3 rounded-lg transition-all"
//                       >
//                         <FontAwesomeIcon icon={faEdit} />
//                       </Link>
//                       <button
//                         onClick={() => handleDelete(s._id)}
//                         className="bg-slate-100 hover:bg-red-100 text-red-600 p-3 rounded-lg transition-all"
//                       >
//                         <FontAwesomeIcon icon={faTrashAlt} />
//                       </button>
//                     </div>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>

//         {data.length === 0 && (
//           <div className="p-20 text-center">
//             <FontAwesomeIcon icon={faHistory} size="3x" className="text-slate-200 mb-4" />
//             <p className="text-slate-400 font-bold uppercase tracking-widest text-sm">No transaction history found</p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import API from "@/lib/api";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPlus, faHistory, faTrashAlt, faEdit,
  faArrowUp, faArrowDown, faBoxes, faExclamationTriangle
} from "@fortawesome/free-solid-svg-icons";
import useAuth from "@/hooks/useAuth";

export default function StockPage() {
  useAuth(["admin"]);
  const [data, setData] = useState([]);
  const [summary, setSummary] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [resStock, resSummary] = await Promise.all([
        API.get("/stock"),
        API.get("/stock/summary")
      ]);
      setData(resStock.data);
      setSummary(resSummary.data);
    } catch (err) {
      console.error("Fetch Error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("Delete this entry? It might affect current stock levels.")) return;
    try {
      await API.delete(`/stock/${id}`);
      fetchData();
    } catch (err) {
      alert(err.response?.data?.message || "Error deleting");
    }
  };

  return (
    <div className="lg:p-8 bg-[#f8fafc] min-h-screen">

      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 italic tracking-tighter uppercase">
            Stock <span className="text-blue-600">Ledger</span>
          </h1>
          <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.3em] mt-1">
            Inventory Inflow & Outflow Monitor
          </p>
        </div>

        <Link
          href="/stock/add"
          className="bg-black text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-2xl shadow-black/20 flex items-center justify-center gap-3 transition-all hover:bg-blue-600 active:scale-95"
        >
          <FontAwesomeIcon icon={faPlus} /> Record Movement
        </Link>
      </div>

      {/* QUICK SUMMARY GRID (Instead of 2nd table) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {summary.slice(0, 4).map((s, i) => (
          <div key={i} className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-20 transition-opacity">
              <FontAwesomeIcon icon={faBoxes} size="3x" />
            </div>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1 truncate">{s.product.name}</p>
            <h3 className="text-2xl font-black text-slate-900 italic">Qty: {s.product.quantity}</h3>
            <div className="mt-4 flex gap-4">
              <span className="text-[10px] font-bold text-green-600 bg-green-50 px-2 py-1 rounded-lg">IN: {s.totalIn}</span>
              <span className="text-[10px] font-bold text-red-600 bg-red-50 px-2 py-1 rounded-lg">OUT: {s.totalOut}</span>
            </div>
          </div>
        ))}
        {summary.length > 4 && (
          <Link href="/products" className="bg-blue-600 p-6 rounded-[2rem] flex flex-col justify-center items-center text-white text-center cursor-pointer hover:bg-black transition-all">
            <p className="font-black text-[10px] uppercase tracking-widest">View All</p>
            <h3 className="text-xl font-black italic">{summary.length} Products</h3>
          </Link >
        )}
      </div>

      {/* DETAILED LOG TABLE */}
      <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-8 border-b border-gray-50 flex justify-between items-center">
          <h2 className="font-black text-xs uppercase tracking-[0.3em] text-gray-400">Movement History</h2>
          <div className="px-4 py-1 bg-gray-100 rounded-full text-[10px] font-black text-gray-500 uppercase tracking-tighter">
            {data.length} Logs Found
          </div>
        </div>

        {/* <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/50 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">
                <th className="p-6">Product Item</th>
                <th className="p-6 text-center">Qty</th>
                <th className="p-6">Type</th>
                <th className="p-6">Time & Date</th>
                <th className="p-6 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-50">
              {loading ? (
                <tr><td colSpan="5" className="p-20 text-center animate-pulse font-black text-gray-300">Syncing Data...</td></tr>
              ) : data.map((s) => (
                <tr key={s._id} className="hover:bg-blue-50/20 transition-all group">
                  <td className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-gray-100 overflow-hidden p-1 border border-gray-100 group-hover:scale-110 transition-transform">
                        <img src={s.product?.image || "/no-image.png"} className="w-full h-full object-cover rounded-xl" alt="" />
                      </div>
                      <div>
                        <p className="font-black text-slate-800 text-sm italic uppercase tracking-tighter">{s.product?.name || "N/A"}</p>
                        <p className="text-[9px] font-bold text-blue-500">REF: #{s._id.slice(-6).toUpperCase()}</p>
                      </div>
                    </div>
                  </td>

                  <td className="p-6 text-center">
                    <span className="text-lg font-black text-slate-900 italic">
                      {s.quantity}
                    </span>
                  </td>

                  <td className="p-6">
                    <div className={`
                      inline-flex items-center gap-2 px-4 py-1.5 rounded-full font-black text-[9px] uppercase tracking-widest
                      ${s.type === "IN" ? "bg-green-100 text-green-700 shadow-sm shadow-green-200/50" : "bg-red-100 text-red-700 shadow-sm shadow-red-200/50"}
                    `}>
                      <FontAwesomeIcon icon={s.type === "IN" ? faArrowUp : faArrowDown} className="text-[10px]" />
                      {s.type}
                    </div>
                  </td>

                  <td className="p-6">
                    <p className="text-sm font-bold text-slate-700 italic">
                        {new Date(s.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}
                    </p>
                    <p className="text-[9px] text-gray-400 font-black uppercase">{new Date(s.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                  </td>

                  <td className="p-6 text-right"> */}
        {/* <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity"> */}
        {/* <div className="flex justify-end gap-2">

                      <Link
                        href={`/stock/edit/${s._id}`}
                        className="bg-white border border-gray-100 hover:bg-blue-600 hover:text-white text-gray-400 p-3 rounded-xl transition-all shadow-sm"
                      >
                        <FontAwesomeIcon icon={faEdit} />
                      </Link>
                      <button
                        onClick={() => handleDelete(s._id)}
                        className="bg-white border border-gray-100 hover:bg-red-600 hover:text-white text-gray-400 p-3 rounded-xl transition-all shadow-sm"
                      >
                        <FontAwesomeIcon icon={faTrashAlt} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div> */}

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">

          {/* DESKTOP TABLE */}
          <div className="hidden md:block">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">
                  <th className="p-6">Product Item</th>
                  <th className="p-6 text-center">Qty</th>
                  <th className="p-6">Type</th>
                  <th className="p-6">Time & Date</th>
                  <th className="p-6 text-right">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-50">
                {data.map((s) => (
                  <tr key={s._id} className="hover:bg-blue-50/20">

                    <td className="p-6 flex items-center gap-4">
                      <img
                        src={s.product?.image || "/no-image.png"}
                        className="w-12 h-12 rounded-xl object-cover border"
                      />
                      <div>
                        <p className="font-bold text-sm">{s.product?.name}</p>
                        <p className="text-[10px] text-blue-500 font-bold">
                          REF: #{s._id.slice(-6).toUpperCase()}
                        </p>
                      </div>
                    </td>

                    <td className="p-6 text-center font-black">
                      {s.quantity}
                    </td>

                    <td className="p-6">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold
                ${s.type === "IN" ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"}`}>
                        <FontAwesomeIcon icon={s.type === "IN" ? faArrowUp : faArrowDown} className="mr-1" />
                        {s.type}
                      </span>
                    </td>

                    <td className="p-6 text-sm">
                      {new Date(s.createdAt).toLocaleString()}
                    </td>

                    <td className="p-6 text-right flex justify-end gap-2">
                      <Link href={`/stock/edit/${s._id}`} className="btn-edit">
                        <FontAwesomeIcon icon={faEdit} />
                      </Link>
                      <button onClick={() => handleDelete(s._id)} className="btn-delete">
                        <FontAwesomeIcon icon={faTrashAlt} />
                      </button>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* MOBILE TIMELINE CARDS */}
          <div className="md:hidden p-4 space-y-4">
            {data.map((s) => (
              <div key={s._id} className="border border-gray-100 rounded-xl p-4 shadow-sm">

                {/* TOP */}
                <div className="flex gap-3">
                  <img
                    src={s.product?.image || "/no-image.png"}
                    className="w-14 h-14 rounded-lg object-cover border"
                  />

                  <div className="flex-1">
                    <p className="font-bold text-sm text-slate-800">
                      {s.product?.name || "N/A"}
                    </p>
                    <p className="text-[10px] text-blue-500 font-bold">
                      REF: #{s._id.slice(-6).toUpperCase()}
                    </p>
                  </div>
                </div>

                {/* TYPE + QTY */}
                <div className="flex justify-between items-center mt-4">

                  <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold
            ${s.type === "IN" ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"}`}>
                    <FontAwesomeIcon icon={s.type === "IN" ? faArrowUp : faArrowDown} />
                    {s.type}
                  </div>

                  <div className="text-lg font-black text-slate-900">
                    {s.quantity}
                  </div>
                </div>

                {/* DATE */}
                <div className="mt-3 text-xs text-gray-500 font-semibold">
                  {new Date(s.createdAt).toLocaleDateString('en-IN', {
                    day: '2-digit',
                    month: 'short'
                  })} •{" "}
                  {new Date(s.createdAt).toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </div>

                {/* ACTIONS */}
                <div className="flex justify-end gap-3 mt-4">
                  <Link
                    href={`/stock/edit/${s._id}`}
                    className="bg-blue-50 text-blue-600 px-4 py-2 rounded-lg text-xs font-bold"
                  >
                    <FontAwesomeIcon icon={faEdit} />
                  </Link>

                  <button
                    onClick={() => handleDelete(s._id)}
                    className="bg-red-50 text-red-600 px-4 py-2 rounded-lg text-xs font-bold"
                  >
                    <FontAwesomeIcon icon={faTrashAlt} />
                  </button>
                </div>

              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}