// "use client";

// import { useEffect, useState } from "react";
// import API from "@/lib/api";
// import Link from "next/link";

// export default function SalesHistory() {
//   const [data, setData] = useState([]);

//   const fetchSales = async () => {
//     const res = await API.get("/sales");
//     setData(res.data);
//   };

//   useEffect(() => {
//     fetchSales();
//   }, []);

//   return (
//     <div className="p-8 bg-gray-50 min-h-screen">

//       <h1 className="text-2xl font-bold mb-6">Sales History</h1>

//       <div className="bg-white rounded-xl shadow border overflow-hidden">
//         <table className="w-full">

//           <thead className="bg-gray-100">
//             <tr>
//               <th className="p-4">Date</th>
//               <th className="p-4">Items</th>
//               <th className="p-4">Total</th>
//               <th className="p-4 text-right">Action</th>
//             </tr>
//           </thead>

//           <tbody>
//             {data.map((sale) => (
//               <tr key={sale._id} className="border-t">

//                 <td className="p-4">
//                   {new Date(sale.createdAt).toLocaleString()}
//                 </td>

//                 <td className="p-4">
//                   {sale.items.length} items
//                 </td>

//                 <td className="p-4 font-bold">
//                   ₹ {sale.totalAmount}
//                 </td>

//                 <td className="p-4 text-right">
//                   <Link
//                     href={`/sales/${sale._id}`}
//                     className="text-blue-500"
//                   >
//                     View Bill
//                   </Link>
//                 </td>

//               </tr>
//             ))}
//           </tbody>

//         </table>
//       </div>
//     </div>
//   );
// }

// "use client";

// import { useEffect, useState } from "react";
// import API from "@/lib/api";
// import Link from "next/link";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { faEye, faReceipt, faCalendarAlt, faRupeeSign } from "@fortawesome/free-solid-svg-icons";
// import useAuth from "@/hooks/useAuth";

// export default function SalesHistory() {
//   useAuth(["admin", "sales"]);
//   const [data, setData] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const fetchSales = async () => {
//     try {
//       setLoading(true);
//       const res = await API.get("/sales");
//       // Backend check: Agar res.data null ya undefined ho toh empty array set karein
//       setData(Array.isArray(res.data) ? res.data : []);
//     } catch (error) {
//       console.error("Failed to fetch sales:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchSales();
//   }, []);

//   return (
//     <div className="lg:p-8 bg-[#f8fafc] min-h-screen">
//       {/* Header Section */}
//       <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
//         <div>
//           <h1 className="text-3xl font-black text-gray-900 tracking-tight italic uppercase">
//             Sales <span className="text-blue-600">History</span>
//           </h1>
//           <p className="text-gray-500 text-sm font-bold uppercase tracking-widest mt-1">
//             Manage and view all previous transactions
//           </p>
//         </div>
//         <div className="bg-blue-50 border border-blue-100 px-4 py-2 rounded-2xl flex items-center gap-3">
//           <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
//           <span className="text-blue-700 text-xs font-black uppercase tracking-tighter">
//             Total Sales: {data.length}
//           </span>
//         </div>
//       </div>

//       {/* Table Section */}
//       <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse">
//             <thead>
//               <tr className="bg-gray-50/50 border-b border-gray-100 text-gray-400">
//                 <th className="p-6 text-[10px] font-black uppercase tracking-[0.2em]">Transaction Date</th>
//                 <th className="p-6 text-[10px] font-black uppercase tracking-[0.2em]">Total Items</th>
//                 <th className="p-6 text-[10px] font-black uppercase tracking-[0.2em]">Amount</th>
//                 <th className="p-6 text-[10px] font-black uppercase tracking-[0.2em]">GST</th>
//                 <th className="p-6">Sold By</th>
//                 <th className="p-6 text-[10px] font-black uppercase tracking-[0.2em] text-right">Actions</th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-gray-50">
//               {loading ? (
//                 // Loading Skeleton
//                 [...Array(5)].map((_, i) => (
//                   <tr key={i} className="animate-pulse">
//                     <td colSpan="4" className="p-6"><div className="h-4 bg-gray-100 rounded-lg w-full"></div></td>
//                   </tr>
//                 ))
//               ) : data.length === 0 ? (
//                 <tr>
//                   <td colSpan="4" className="p-20 text-center">
//                     <div className="flex flex-col items-center gap-2 opacity-30">
//                       <FontAwesomeIcon icon={faReceipt} className="text-4xl" />
//                       <p className="font-black uppercase tracking-widest text-xs">No Sales Found</p>
//                     </div>
//                   </td>
//                 </tr>
//               ) : (
//                 data.map((sale) => (
//                   <tr key={sale._id} className="hover:bg-blue-50/30 transition-colors group">
//                     <td className="p-6">
//                       <div className="flex items-center gap-3">
//                         <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center text-gray-500 group-hover:bg-blue-100 group-hover:text-blue-600 transition-all">
//                           <FontAwesomeIcon icon={faCalendarAlt} className="text-xs" />
//                         </div>
//                         <span className="font-bold text-gray-700 text-sm italic">
//                           {new Date(sale.createdAt).toLocaleDateString('en-GB', {
//                             day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
//                           })}
//                         </span>
//                       </div>
//                     </td>
//                     <td className="p-6">
//                       <span className="px-3 py-1 rounded-full bg-gray-100 text-gray-600 text-[10px] font-black uppercase tracking-wider">
//                         {sale.items?.length || 0} Items
//                       </span>
//                     </td>
//                     <td className="p-6">
//                       <div className="flex items-center gap-1 text-gray-900 font-black text-lg">
//                         <span className="text-blue-500 text-sm">₹</span>
//                         {sale.totalAmount?.toLocaleString('en-IN')}
//                       </div>
//                     </td>
//                     <td className="p-6">
//                       ₹{sale.totalAmount} (incl. GST)
//                     </td>
//                     {/* <td className="p-6">
//                       {sale.user?.name || "N/A"}
//                     </td> */}
//                     <td className="p-6">
//                       <span className="px-3 py-1 rounded-full bg-gray-100 text-gray-600 text-[10px] font-black uppercase tracking-wider">
//                         {sale.user?.name || "N/A"}
//                       </span>
//                     </td>
//                     <td className="p-6 text-right">
//                       <Link
//                         href={`/sales/${sale._id}`}
//                         className="inline-flex items-center gap-2 px-5 py-2.5 bg-black text-white text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-blue-600 transition-all shadow-lg shadow-black/5 hover:shadow-blue-500/20 active:scale-95"
//                       >
//                         <FontAwesomeIcon icon={faEye} />
//                         View Bill
//                       </Link>
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import API from "@/lib/api";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEye,
  faReceipt,
  faCalendarAlt,
  faRupeeSign,
} from "@fortawesome/free-solid-svg-icons";
import useAuth from "@/hooks/useAuth";

export default function SalesHistory() {
  useAuth(["admin", "sales"]);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchSales = async () => {
    try {
      setLoading(true);
      const res = await API.get("/sales");
      setData(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.error("Failed to fetch sales:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSales();
  }, []);

  return (
    <div className="lg:p-8 bg-[#f8fafc] min-h-screen">

      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-black text-gray-900 tracking-tight italic uppercase">
            Sales <span className="text-blue-600">History</span>
          </h1>
          <p className="text-gray-500 text-sm font-bold uppercase tracking-widest mt-1">
            Manage and view all previous transactions
          </p>
        </div>

        <div className="bg-blue-50 border border-blue-100 px-4 py-2 rounded-2xl flex items-center gap-3">
          <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
          <span className="text-blue-700 text-xs font-black uppercase tracking-tighter">
            Total Sales: {data.length}
          </span>
        </div>
      </div>

      {/* MAIN CARD */}
      <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden">

        {/* ================= DESKTOP TABLE ================= */}
        <div className="hidden md:block">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100 text-gray-400">
                <th className="p-6 text-[10px] font-black uppercase tracking-[0.2em]">Transaction Date</th>
                <th className="p-6 text-[10px] font-black uppercase tracking-[0.2em]">Total Items</th>
                <th className="p-6 text-[10px] font-black uppercase tracking-[0.2em]">Amount</th>
                <th className="p-6 text-[10px] font-black uppercase tracking-[0.2em]">GST</th>
                <th className="p-6">Sold By</th>
                <th className="p-6 text-[10px] font-black uppercase tracking-[0.2em] text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-50">
              {loading ? (
                [...Array(5)].map((_, i) => (
                  <tr key={i} className="animate-pulse">
                    <td colSpan="6" className="p-6">
                      <div className="h-4 bg-gray-100 rounded-lg w-full"></div>
                    </td>
                  </tr>
                ))
              ) : data.length === 0 ? (
                <tr>
                  <td colSpan="6" className="p-20 text-center">
                    <div className="flex flex-col items-center gap-2 opacity-30">
                      <FontAwesomeIcon icon={faReceipt} className="text-4xl" />
                      <p className="font-black uppercase tracking-widest text-xs">
                        No Sales Found
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                data.map((sale) => (
                  <tr key={sale._id} className="hover:bg-blue-50/30 transition-colors">

                    <td className="p-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center text-gray-500">
                          <FontAwesomeIcon icon={faCalendarAlt} className="text-xs" />
                        </div>
                        <span className="font-bold text-gray-700 text-sm italic">
                          {new Date(sale.createdAt).toLocaleDateString('en-GB', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </span>
                      </div>
                    </td>

                    <td className="p-6">
                      <span className="px-3 py-1 rounded-full bg-gray-100 text-gray-600 text-[10px] font-black uppercase">
                        {sale.items?.length || 0} Items
                      </span>
                    </td>

                    <td className="p-6">
                      <div className="flex items-center gap-1 font-black text-lg text-gray-900">
                        {/* <FontAwesomeIcon icon={faRupeeSign} className="text-xs text-blue-500" /> */}
                        ₹{sale.totalAmount?.toLocaleString('en-IN')}
                      </div>
                    </td>

                    <td className="p-6">
                      ₹{sale.totalAmount} (incl. GST)
                    </td>

                    <td className="p-6">
                      <span className="px-3 py-1 rounded-full bg-gray-100 text-gray-600 text-[10px] font-black uppercase">
                        {sale.user?.name || "N/A"}
                      </span>
                    </td>

                    <td className="p-6 text-right">
                      <Link
                        href={`/sales/${sale._id}`}
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-black text-white text-[10px] font-black uppercase rounded-xl hover:bg-blue-600 transition-all"
                      >
                        <FontAwesomeIcon icon={faEye} />
                        View Bill
                      </Link>
                    </td>

                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* ================= MOBILE CARDS ================= */}
        <div className="md:hidden p-4 space-y-4">

          {loading ? (
            [...Array(3)].map((_, i) => (
              <div key={i} className="p-4 border rounded-xl animate-pulse">
                <div className="h-4 bg-gray-100 rounded w-2/3 mb-3"></div>
                <div className="h-3 bg-gray-100 rounded w-1/2"></div>
              </div>
            ))
          ) : data.length === 0 ? (
            <div className="text-center py-16 opacity-30">
              <FontAwesomeIcon icon={faReceipt} className="text-4xl mb-3" />
              <p className="font-black text-xs uppercase tracking-widest">
                No Sales Found
              </p>
            </div>
          ) : (
            data.map((sale) => (
              <div key={sale._id} className="border border-gray-100 rounded-xl p-4 shadow-sm">

                {/* DATE */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center text-gray-500">
                    <FontAwesomeIcon icon={faCalendarAlt} />
                  </div>

                  <div>
                    <p className="text-sm font-bold text-gray-700">
                      {new Date(sale.createdAt).toLocaleDateString('en-GB', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric'
                      })}
                    </p>
                    <p className="text-[10px] text-gray-400 font-bold">
                      {new Date(sale.createdAt).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                  </div>
                </div>

                {/* DETAILS */}
                <div className="grid grid-cols-2 gap-4 mt-4 text-sm">

                  <div>
                    <p className="text-xs text-gray-400">Items</p>
                    <p className="font-black">{sale.items?.length || 0}</p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-400">Sold By</p>
                    <p className="font-bold">{sale.user?.name || "N/A"}</p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-400">Amount</p>
                    <p className="font-black text-lg">
                      ₹{sale.totalAmount?.toLocaleString('en-IN')}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-400">GST</p>
                    <p className="font-bold text-gray-600">
                      ₹{sale.totalAmount} (incl.)
                    </p>
                  </div>

                </div>

                {/* ACTION */}
                <div className="mt-4">
                  <Link
                    href={`/sales/${sale._id}`}
                    className="w-full flex items-center justify-center gap-2 bg-black text-white py-3 rounded-xl text-xs font-black uppercase"
                  >
                    <FontAwesomeIcon icon={faEye} />
                    View Bill
                  </Link>
                </div>

              </div>
            ))
          )}

        </div>

      </div>
    </div>
  );
}