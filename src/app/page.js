// "use client";

// import { useEffect, useState } from "react";
// import API from "@/lib/api";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { 
//   faBox, faBoxesStacked, faIndianRupeeSign, 
//   faExclamationTriangle, faArrowTrendUp, faArrowTrendDown,
//   faFilePdf, faFileCsv // Naye icons
// } from "@fortawesome/free-solid-svg-icons";

// // PDF Libraries import karein
// import jsPDF from "jspdf";
// import autoTable from "jspdf-autotable";

// export default function Dashboard() {
//   const [data, setData] = useState(null);

//   useEffect(() => {
//     API.get("/dashboard").then((res) => setData(res.data));
//   }, []);

//   // --- CSV Export Logic ---
//   const exportToCSV = () => {
//     if (!data) return;
//     const headers = ["Metric", "Value"];
//     const rows = [
//       ["Total Products", data.totalProducts],
//       ["Total Stock", data.totalQuantity],
//       ["Inventory Value", `INR ${data.totalValue}`],
//       ["Low Stock", data.lowStockCount],
//       ["Today IN", data.todayIn],
//       ["Today OUT", data.todayOut],
//     ];
//     let csvContent = "data:text/csv;charset=utf-8," + headers.join(",") + "\n" + rows.map(e => e.join(",")).join("\n");
//     const link = document.createElement("a");
//     link.setAttribute("href", encodeURI(csvContent));
//     link.setAttribute("download", "inventory_report.csv");
//     document.body.appendChild(link);
//     link.click();
//     document.body.removeChild(link);
//   };

//   // --- PDF Export Logic ---
//   const exportToPDF = () => {
//     if (!data) return;

//     const doc = new jsPDF();
    
//     // PDF Header
//     doc.setFontSize(18);
//     doc.text("Inventory Dashboard Report", 14, 20);
//     doc.setFontSize(10);
//     doc.setTextColor(100);
//     doc.text(`Generated on: ${new Date().toLocaleString()}`, 14, 28);

//     // Table Data
//     const tableColumn = ["Metric", "Details"];
//     const tableRows = [
//       ["Total Products", data.totalProducts],
//       ["Total Stock", data.totalQuantity],
//       ["Inventory Value", `Rs. ${data.totalValue}`],
//       ["Low Stock Items", data.lowStockCount],
//       ["Today's Stock In", data.todayIn],
//       ["Today's Stock Out", data.todayOut],
//     ];

//     // Table Style
//     autoTable(doc, {
//       startY: 35,
//       head: [tableColumn],
//       body: tableRows,
//       theme: 'striped',
//       headStyles: { fillStyle: [37, 99, 235] }, // Blue color
//     });

//     doc.save("inventory_report.pdf");
//   };

//   if (!data) return <div className="p-10">Loading...</div>;

//   const cards = [
//     { title: "Total Products", value: data.totalProducts, icon: faBox, color: "text-blue-600", bg: "bg-blue-100" },
//     { title: "Total Stock", value: data.totalQuantity, icon: faBoxesStacked, color: "text-purple-600", bg: "bg-purple-100" },
//     { title: "Inventory Value", value: `₹${data.totalValue}`, icon: faIndianRupeeSign, color: "text-emerald-600", bg: "bg-emerald-100" },
//     { title: "Low Stock", value: data.lowStockCount, icon: faExclamationTriangle, color: "text-amber-600", bg: "bg-amber-100" },
//     { title: "Today IN", value: data.todayIn, icon: faArrowTrendUp, color: "text-cyan-600", bg: "bg-cyan-100" },
//     { title: "Today OUT", value: data.todayOut, icon: faArrowTrendDown, color: "text-rose-600", bg: "bg-rose-100" },
//   ];

//   return (
//     <div className="p-6 md:p-10 bg-[#fbfcfd] min-h-screen text-slate-800">
//       <div className="max-w-7xl mx-auto">
//         <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
//           <div>
//             <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Inventory Dashboard</h1>
//             <p className="text-slate-500 mt-1">Status as of today.</p>
//           </div>
          
//           <div className="flex flex-wrap gap-3">
//             <button 
//               onClick={exportToCSV}
//               className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-semibold hover:bg-slate-50 transition-all shadow-sm"
//             >
//               <FontAwesomeIcon icon={faFileCsv} className="text-green-600" />
//               CSV
//             </button>
            
//             <button 
//               onClick={exportToPDF}
//               className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-semibold hover:bg-slate-50 transition-all shadow-sm"
//             >
//               <FontAwesomeIcon icon={faFilePdf} className="text-red-600" />
//               PDF
//             </button>
//           </div>
//         </div>

//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//           {cards.map((c, i) => (
//             <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all">
//               <div className="flex items-start justify-between">
//                 <div>
//                   <p className="text-xs font-bold text-slate-400 uppercase mb-1">{c.title}</p>
//                   <h2 className="text-3xl font-black text-slate-900">{c.value}</h2>
//                 </div>
//                 <div className={`w-12 h-12 flex items-center justify-center rounded-xl ${c.bg} ${c.color}`}>
//                   <FontAwesomeIcon icon={c.icon} className="text-xl" />
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import API from "@/lib/api";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBox, faBoxesStacked, faIndianRupeeSign,
  faExclamationTriangle, faArrowTrendUp, faArrowTrendDown,
  faMoneyBillTrendUp
} from "@fortawesome/free-solid-svg-icons";
import useAuth from "@/hooks/useAuth";

export default function Dashboard() {
  useAuth(["admin"]);
  const [data, setData] = useState(null);

  const fetchData = async () => {
    const res = await API.get("/dashboard");
    setData(res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (!data) return <div className="p-10">Loading...</div>;

  const cards = [
    { title: "Total Products", value: data.totalProducts, icon: faBox, color: "text-blue-600", bg: "bg-blue-100" },
    { title: "Total Stock", value: data.totalQuantity, icon: faBoxesStacked, color: "text-purple-600", bg: "bg-purple-100" },
    { title: "Inventory Value", value: `₹${data.totalValue}`, icon: faIndianRupeeSign, color: "text-emerald-600", bg: "bg-emerald-100" },
    { title: "Low Stock", value: data.lowStockCount, icon: faExclamationTriangle, color: "text-amber-600", bg: "bg-amber-100" },
    { title: "Today IN", value: data.todayIn, icon: faArrowTrendUp, color: "text-cyan-600", bg: "bg-cyan-100" },
    { title: "Today OUT", value: data.todayOut, icon: faArrowTrendDown, color: "text-rose-600", bg: "bg-rose-100" },
    { title: "Total Sales ₹", value: `₹${data.totalSales}`, icon: faMoneyBillTrendUp, color: "text-green-600", bg: "bg-green-100" },
    { title: "Today Revenue ₹", value: `₹${data.todaySales}`, icon: faMoneyBillTrendUp, color: "text-indigo-600", bg: "bg-indigo-100" },
  ];

  return (
    <div className="p-6 md:p-10 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">

        <div className="mb-10">
          <h1 className="text-3xl font-extrabold">Dashboard</h1>
          <p className="text-gray-500">Real-time inventory & sales overview</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((c, i) => (
            <div key={i} className="bg-white p-6 rounded-xl shadow border">

              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm text-gray-400">{c.title}</p>
                  <h2 className="text-2xl font-bold">{c.value}</h2>
                </div>

                <div className={`w-10 h-10 flex items-center justify-center rounded ${c.bg}`}>
                  <FontAwesomeIcon icon={c.icon} className={c.color} />
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
}