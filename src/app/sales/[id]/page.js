// "use client";

// import { useEffect, useState } from "react";
// import { useParams } from "next/navigation";
// import API from "@/lib/api";

// export default function InvoicePage() {
//   const { id } = useParams();
//   const [sale, setSale] = useState(null);

//   useEffect(() => {
//     API.get("/sales").then(res => {
//       const found = res.data.find(s => s._id === id);
//       setSale(found);
//     });
//   }, [id]);

//   if (!sale) return <p className="p-10">Loading...</p>;

//   return (
//     <div className="p-8 bg-gray-100 min-h-screen flex justify-center">

//       <div className="bg-white w-full max-w-2xl p-6 rounded shadow">

//         <h2 className="text-xl font-bold mb-4">Invoice</h2>

//         <p className="text-sm text-gray-500 mb-4">
//           {new Date(sale.createdAt).toLocaleString()}
//         </p>

//         <table className="w-full mb-4">
//           <thead>
//             <tr className="border-b">
//               <th className="text-left">Item</th>
//               <th>Qty</th>
//               <th>Price</th>
//               <th>Total</th>
//             </tr>
//           </thead>

//           <tbody>
//             {sale.items.map((i, idx) => (
//               <tr key={idx} className="border-b text-center">

//                 <td className="text-left">{i.name}</td>
//                 <td>{i.quantity}</td>
//                 <td>₹ {i.price}</td>
//                 <td>₹ {i.total}</td>

//               </tr>
//             ))}
//           </tbody>
//         </table>

//         <div className="text-right font-bold text-lg">
//           Total: ₹ {sale.totalAmount}
//         </div>

//         {/* PRINT BUTTON */}
//         <button
//           onClick={() => window.print()}
//           className="mt-6 bg-black text-white px-4 py-2 rounded"
//         >
//           Print Bill
//         </button>

//       </div>
//     </div>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import API from "@/lib/api";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPrint, faChevronLeft, faFileInvoice } from "@fortawesome/free-solid-svg-icons";
import useAuth from "@/hooks/useAuth";

export default function InvoicePage() {
  useAuth(["admin", "sales"]);
  const { id } = useParams();
  const router = useRouter();
  const [sale, setSale] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Recommendation: Backend mein "/sales/:id" route banayein
    // Filhal aapke logic ke hisaab se optimize kiya hai:
    const fetchInvoice = async () => {
      try {
        const res = await API.get("/sales");
        const found = res.data.find(s => s._id === id);
        setSale(found);
      } catch (err) {
        console.error("Error fetching invoice:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchInvoice();
  }, [id]);

  if (loading) return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-50">
      <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      <p className="mt-4 font-black uppercase tracking-widest text-[10px] text-gray-400">Loading Invoice...</p>
    </div>
  );

  if (!sale) return <p className="p-10 text-center font-bold">Invoice not found!</p>;

  return (
    <div className="p-4 lg:p-8 bg-[#f1f5f9] min-h-screen flex flex-col items-center">

      {/* ACTION BUTTONS (Hidden during print) */}
      <div className="w-full max-w-2xl flex justify-between mb-6 print:hidden">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-gray-500 font-bold text-xs uppercase tracking-widest hover:text-black transition-colors"
        >
          <FontAwesomeIcon icon={faChevronLeft} /> Back
        </button>
        <button
          onClick={() => window.print()}
          className="flex items-center gap-2 bg-blue-600 text-white px-6 py-2.5 rounded-xl font-black text-[10px] uppercase tracking-widest shadow-lg shadow-blue-600/20 hover:bg-blue-700 active:scale-95 transition-all"
        >
          <FontAwesomeIcon icon={faPrint} /> Print Invoice
        </button>
      </div>

      {/* INVOICE CARD */}
      <div className="bg-white w-full max-w-2xl p-8 lg:p-12 rounded-[2.5rem] shadow-2xl border border-gray-100 relative overflow-hidden print:shadow-none print:border-none print:p-0">

        {/* Subtle Decorative element */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-full -mr-16 -mt-16 z-0 print:hidden"></div>

        <div className="relative z-10">
          <div className="flex justify-between items-start mb-10">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <FontAwesomeIcon icon={faFileInvoice} className="text-blue-600 text-xl" />
                <h2 className="text-2xl font-black italic tracking-tighter">INVOICE</h2>
              </div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em]">Official Sale Receipt</p>
            </div>
            <div className="text-right">
              <h3 className="font-black text-lg italic">IMS <span className="text-blue-600 text-sm">V2</span></h3>
              <p className="text-[9px] text-gray-500 font-bold leading-tight">Jaipur, Rajasthan<br />support@ims.v2</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 mb-10 pb-8 border-b border-gray-100">
            <div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Bill To</p>
              <p className="font-bold text-gray-800">Customer Receipt</p>
              <p className="text-xs text-gray-500 mt-1">Transaction ID: <span className="text-blue-600 uppercase">#{sale._id.slice(-6)}</span></p>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Date & Time</p>
              <p className="font-bold text-gray-800 italic">
                {new Date(sale.createdAt).toLocaleDateString('en-GB', {
                  day: '2-digit', month: 'long', year: 'numeric'
                })}
              </p>
              <p className="text-xs text-gray-500">{new Date(sale.createdAt).toLocaleTimeString()}</p>
            </div>
          </div>

          {/* ITEMS TABLE */}
          <table className="w-full mb-10">
            <thead>
              <tr className="text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">
                <th className="py-4 text-left">Description</th>
                <th className="py-4 text-center">Qty</th>
                <th className="py-4 text-right">Price</th>
                <th className="p-4">GST %</th>
                <th className="p-4">GST ₹</th>
                <th className="py-4 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {sale.items.map((item, idx) => (
                <tr key={idx} className="text-sm">
                  <td className="py-5 font-bold text-gray-800 italic">{item.name}</td>
                  <td className="py-5 text-center font-bold text-gray-500">{item.quantity}</td>
                  <td className="py-5 text-right font-bold text-gray-500">₹{item.price}</td>
                  <td className="py-5 text-center font-bold text-gray-500">{item.gst || 0}%</td>
                  <td className="py-5 text-center font-bold text-gray-500">₹{item.gstAmount?.toFixed(2) || 0}</td>
                  <td className="py-5 text-right font-black text-gray-900">₹{item.total}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* TOTALS */}
          {/* <div className="flex justify-end">
            <div className="w-64 bg-gray-50 rounded-3xl p-6">
              <div className="flex justify-between mb-2">
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Subtotal</span>
                <span className="font-bold text-gray-700 italic">₹{sale.totalAmount}</span>
              </div>
              <div className="flex justify-between pt-4 border-t border-gray-200">
                <span className="text-xs font-black text-gray-900 uppercase tracking-widest">Grand Total</span>
                <span className="text-xl font-black text-blue-600">₹{sale.totalAmount}</span>
              </div>
            </div>
          </div> */}
          <div className="space-y-2 mt-6">

            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>
                ₹{
                  sale.items.reduce(
                    (sum, i) => sum + i.price * i.quantity,
                    0
                  ).toFixed(2)
                }
              </span>
            </div>

            <div className="flex justify-between text-sm text-gray-500">
              <span>Total GST</span>
              <span>
                ₹{
                  sale.items.reduce(
                    (sum, i) => sum + (i.gstAmount || 0),
                    0
                  ).toFixed(2)
                }
              </span>
            </div>

            <div className="flex justify-between font-bold text-lg border-t pt-2">
              <span>Grand Total</span>
              <span>₹{sale.totalAmount.toFixed(2)}</span>
            </div>

          </div>

          <div className="mt-12 pt-8 border-t border-gray-100 text-center">
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.4em]">Thank You For Your Business</p>
          </div>
        </div>
      </div>

      {/* PRINT STYLES */}
      <style jsx global>{`
        @media print {
          body { background: white !important; }
          .print\:hidden { display: none !important; }
          .min-h-screen { min-height: auto !important; padding: 0 !important; }
          .max-w-2xl { max-width: 100% !important; }
          @page { margin: 20mm; }
        }
      `}</style>

    </div>
  );
}