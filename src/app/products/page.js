// "use client";

// import { useState } from "react";
// import Link from "next/link";

// export default function ProductListPage() {
//   const [products, setProducts] = useState([
//     { _id: "p1", name: "Organic Cream", code: "CREM01", category: "Beauty", price: 25.00, brand: "Lakme", cost: 10.00, qty: 10.0, img: "https://via.placeholder.com/40" },
//     { _id: "p2", name: "Rain Umbrella", code: "UM01", category: "Grocery", price: 30.00, brand: "Sun", cost: 20.00, qty: 15.0, img: "https://via.placeholder.com/40" },
//     { _id: "p3", name: "Serum Bottle", code: "SEM01", category: "Beauty", price: 50.00, brand: "Blushing", cost: 25.00, qty: 50.0, img: "https://via.placeholder.com/40" },
//   ]);

//   const handleDelete = (id) => {
//     if (confirm("Delete this product?")) {
//       setProducts(products.filter((p) => p._id !== id));
//     }
//   };

//   return (
//     <div className="p-8 bg-gray-50 min-h-screen">
//       {/* Header Area */}
//       <div className="flex justify-between items-start mb-6">
//         <div>
//           <h1 className="text-2xl font-bold text-slate-800">Product List</h1>
//           <p className="text-sm text-slate-500 mt-1 max-w-2xl">
//             The product list effectively dictates product presentation and provides space to list your products and offering in the most appealing way.
//           </p>
//         </div>
//         <Link
//           href="/products/add"
//           className="bg-[#22d3ee] hover:bg-[#0891b2] text-white px-5 py-2.5 rounded-lg flex items-center gap-2 font-semibold text-sm shadow-sm transition-all"
//         >
//           <i className="fa-solid fa-plus"></i>
//           Add Product
//         </Link>
//       </div>

//       {/* Filter & Search Bar */}
//       <div className="flex justify-between items-center mb-4 text-sm text-slate-600">
//         <div className="flex items-center gap-2">
//           <span>Show</span>
//           <select className="border border-slate-200 rounded px-2 py-1 outline-none">
//             <option>10</option>
//             <option>25</option>
//             <option>50</option>
//           </select>
//           <span>entries</span>
//         </div>
//         <div className="flex items-center gap-2">
//           <span>Search:</span>
//           <input type="text" className="border border-slate-200 rounded-lg px-3 py-1 outline-none focus:border-cyan-400" />
//         </div>
//       </div>

//       {/* Product Table */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse">
//             <thead>
//               <tr className="bg-slate-50 border-b border-slate-200">
//                 <th className="p-4 w-10"><input type="checkbox" className="accent-cyan-500" /></th>
//                 {["Product", "Code", "Category", "Price", "Brand Name", "Cost", "Quantity"].map((head) => (
//                   <th key={head} className="p-4 font-bold text-slate-600 text-[12px] uppercase tracking-wider">
//                     <div className="flex items-center gap-2">
//                       {head}
//                       <i className="fa-solid fa-sort text-[10px] text-slate-300"></i>
//                     </div>
//                   </th>
//                 ))}
//                 <th className="p-4 font-bold text-slate-600 text-[12px] uppercase tracking-wider text-right">Action</th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-slate-100">
//               {products.map((item) => (
//                 <tr key={item._id} className="hover:bg-slate-50/50 transition-colors">
//                   <td className="p-4 text-center"><input type="checkbox" className="accent-cyan-500" /></td>
//                   <td className="p-4">
//                     <div className="flex items-center gap-3">
//                       <img src={item.img} alt="" className="w-10 h-10 rounded-lg shadow-sm border border-slate-100" />
//                       <div>
//                         <div className="font-bold text-slate-700 text-sm">{item.name}</div>
//                         <div className="text-[11px] text-slate-400">This is test Product</div>
//                       </div>
//                     </div>
//                   </td>
//                   <td className="p-4 text-sm text-slate-600 font-medium">{item.code}</td>
//                   <td className="p-4 text-sm text-slate-600">{item.category}</td>
//                   <td className="p-4 text-sm text-slate-600">${item.price.toFixed(2)}</td>
//                   <td className="p-4 text-sm text-slate-600">{item.brand}</td>
//                   <td className="p-4 text-sm text-slate-600">${item.cost.toFixed(2)}</td>
//                   <td className="p-4 text-sm text-slate-600 font-semibold">{item.qty.toFixed(1)}</td>
//                   <td className="p-4">
//                     <div className="flex justify-end gap-2">
//                       <button className="w-7 h-7 flex items-center justify-center text-cyan-400 bg-cyan-50 hover:bg-cyan-100 rounded transition-all">
//                         <i className="fa-solid fa-eye text-[11px]"></i>
//                       </button>
//                       <button className="w-7 h-7 flex items-center justify-center text-emerald-400 bg-emerald-50 hover:bg-emerald-100 rounded transition-all">
//                         <i className="fa-solid fa-pen text-[11px]"></i>
//                       </button>
//                       <button onClick={() => handleDelete(item._id)} className="w-7 h-7 flex items-center justify-center text-rose-400 bg-rose-50 hover:bg-rose-100 rounded transition-all">
//                         <i className="fa-solid fa-trash-can text-[11px]"></i>
//                       </button>
//                     </div>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// }

// "use client";

// import { useEffect, useState } from "react";
// import Link from "next/link";
// import API from "@/lib/api";

// export default function ProductsPage() {
//   const [data, setData] = useState([]);

//   const fetchData = async () => {
//     const res = await API.get("/products");
//     setData(res.data);
//   };

//   useEffect(() => {
//     fetchData();
//   }, []);

//   const handleDelete = async (id) => {
//     if (!confirm("Delete this product?")) return;
//     await API.delete(`/products/${id}`);
//     fetchData();
//   };

//   return (
//     <div className="p-8 bg-gray-50 min-h-screen">

//       {/* HEADER */}
//       <div className="flex justify-between items-center mb-8">
//         <h1 className="text-2xl font-bold">Products</h1>

//         <Link
//           href="/products/add"
//           className="bg-[#22d3ee] text-white px-5 py-2 rounded"
//         >
//           + Add Product
//         </Link>
//       </div>

//       {/* TABLE */}
//       <div className="bg-white rounded-xl shadow border overflow-hidden">
//         <table className="w-full table-fixed">

//           <thead>
//             <tr className="bg-gray-100 text-left">
//               <th className="p-4 w-[30%]">Product</th>
//               <th className="p-4">Category</th>
//               <th className="p-4">Price</th>
//               <th className="p-4">Qty</th>
//               <th className="p-4">Value</th>
//               <th className="p-4">Status</th>
//               <th className="p-4 text-right">Action</th>
//             </tr>
//           </thead>

//           <tbody>
//             {data.map((p) => (
//               <tr key={p._id} className="border-t">

//                 {/* PRODUCT */}
//                 <td className="p-4 flex gap-3">
//                   <img src={p.image} className="w-10 h-10 rounded" />

//                   <div>
//                     <p className="font-medium">{p.name}</p>
//                     <p className="text-xs text-gray-500">
//                       {p.description}
//                     </p>
//                   </div>
//                 </td>

//                 <td className="p-4">{p.category?.name}</td>

//                 <td className="p-4">₹ {p.price}</td>

//                 {/* 🔥 STOCK */}
//                 <td className="p-4 font-bold">
//                   {p.quantity || 0}
//                 </td>

//                 {/* 🔥 VALUE */}
//                 <td className="p-4 font-bold text-green-600">
//                   ₹ {(p.price || 0) * (p.quantity || 0)}
//                 </td>

//                 <td className="p-4">
//                   <span className={
//                     p.status === "active"
//                       ? "text-green-600"
//                       : "text-red-500"
//                   }>
//                     {p.status}
//                   </span>
//                 </td>

//                 <td className="p-4 text-right space-x-3">
//                   <Link href={`/products/edit/${p._id}`} className="text-blue-500">
//                     Edit
//                   </Link>

//                   <button
//                     onClick={() => handleDelete(p._id)}
//                     className="text-red-500"
//                   >
//                     Delete
//                   </button>
//                 </td>

//               </tr>
//             ))}
//           </tbody>

//         </table>
//       </div>
//     </div>
//   );
// } 

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import API from "@/lib/api";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faEdit, faTrashAlt, faBox, faIndianRupeeSign } from "@fortawesome/free-solid-svg-icons";
import useAuth from "@/hooks/useAuth";

export default function ProductsPage() {
  useAuth(["admin"]);
  const [data, setData] = useState([]);

  const fetchData = async () => {
    try {
      const res = await API.get("/products");
      setData(res.data);
    } catch (error) {
      console.error("Fetch error:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("Kya aap is product ko delete karna chahte hain?")) return;
    await API.delete(`/products/${id}`);
    fetchData();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 flex items-center gap-3">
            <FontAwesomeIcon icon={faBox} className="text-blue-600" />
            Products Inventory
          </h1>
          <p className="text-slate-500 font-medium font-sans">Manage your items, stock, and pricing.</p>
        </div>

        <Link
          href="/products/add"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-4 rounded-xl font-bold text-lg shadow-lg shadow-blue-200 flex items-center justify-center gap-2 transition-all active:scale-95"
        >
          <FontAwesomeIcon icon={faPlus} />
          Add Product
        </Link>
      </div>

      {/* TABLE CONTAINER */}
      {/* <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden font-sans">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-slate-900 text-white">
                <th className="p-5 font-bold uppercase text-xs tracking-wider w-[30%]">Product Details</th>
                <th className="p-5 font-bold uppercase text-xs tracking-wider">Category</th>
                <th className="p-5 font-bold uppercase text-xs tracking-wider">Price</th>
                <th className="p-5 font-bold uppercase text-xs tracking-wider">GST</th>
                <th className="p-5 font-bold uppercase text-xs tracking-wider text-center">Stock</th>
                <th className="p-5 font-bold uppercase text-xs tracking-wider">Total Value</th>
                <th className="p-5 font-bold uppercase text-xs tracking-wider text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {data.map((p) => (
                <tr key={p._id} className="hover:bg-slate-50 transition-colors"> */}

      {/* PRODUCT INFO */}
      {/* <td className="p-5">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-slate-100 border border-slate-200 overflow-hidden flex-shrink-0">
                        <img src={p.image || "/no-image.png"} className="w-full h-full object-cover" alt={p.name} />
                      </div>
                      <div className="overflow-hidden">
                        <p className="font-bold text-slate-900 truncate uppercase">{p.name}</p>
                        <p className="text-xs text-slate-500 truncate">{p.description || "No description"}</p>
                      </div>
                    </div>
                  </td> */}

      {/* CATEGORY */}
      {/* <td className="p-5 text-sm font-semibold text-slate-600">
                    <span className="bg-slate-100 px-3 py-1 rounded-md">
                      {p.category?.name || "Uncategorized"}
                    </span>
                  </td> */}

      {/* PRICE */}
      {/* <td className="p-5 font-bold text-slate-900">
                    <FontAwesomeIcon icon={faIndianRupeeSign} className="text-[10px] mr-1" />
                    {p.price}
                  </td> */}
      {/* GST */}
      {/* <td className="p-5 font-bold text-slate-900">
                    {p.gst ? `${p.gst}%` : "N/A"}
                  </td> */}

      {/* STOCK (Highlighting low stock for workers) */}
      {/* <td className="p-5 text-center">
                    <span className={`text-lg font-black ${(p.quantity || 0) < 5 ? 'text-red-600' : 'text-slate-900'}`}>
                      {p.quantity || 0}
                    </span>
                  </td> */}

      {/* TOTAL VALUE */}
      {/* <td className="p-5 font-bold text-green-600">
                    <FontAwesomeIcon icon={faIndianRupeeSign} className="text-[10px] mr-1" />
                    {(p.price || 0) * (p.quantity || 0)}
                  </td> */}

      {/* ACTIONS */}
      {/* <td className="p-5 text-right">
                    <div className="flex justify-end gap-2">
                      <Link
                        href={`/products/edit/${p._id}`}
                        className="bg-slate-100 hover:bg-blue-100 text-blue-600 p-3 rounded-lg transition-all"
                      >
                        <FontAwesomeIcon icon={faEdit} />
                      </Link>
                      <button
                        onClick={() => handleDelete(p._id)}
                        className="bg-slate-100 hover:bg-red-100 text-red-600 p-3 rounded-lg transition-all"
                      >
                        <FontAwesomeIcon icon={faTrashAlt} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div> */}

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">

        {/* DESKTOP TABLE */}
        <div className="hidden md:block">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-900 text-white">
                <th className="p-5 text-xs font-bold uppercase">Product</th>
                <th className="p-5 text-xs font-bold uppercase">Category</th>
                <th className="p-5 text-xs font-bold uppercase">Price</th>
                <th className="p-5 text-xs font-bold uppercase">GST</th>
                <th className="p-5 text-xs font-bold uppercase text-center">Stock</th>
                <th className="p-5 text-xs font-bold uppercase">Value</th>
                <th className="p-5 text-xs font-bold uppercase text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {data.map((p) => (
                <tr key={p._id} className="hover:bg-slate-50">

                  <td className="p-5 flex items-center gap-3">
                    <img src={p.image || "/no-image.png"} className="w-12 h-12 rounded-lg object-cover border" />
                    <div>
                      <p className="font-bold text-slate-900">{p.name}</p>
                      <p className="text-xs text-slate-500">{p.description}</p>
                    </div>
                  </td>

                  <td className="p-5 text-sm">{p.category?.name}</td>

                  <td className="p-5 font-bold">₹{p.price}</td>

                  <td className="p-5">{p.gst ? `${p.gst}%` : "N/A"}</td>

                  <td className="p-5 text-center font-bold">
                    {p.quantity}
                  </td>

                  <td className="p-5 font-bold text-green-600">
                    ₹{(p.price || 0) * (p.quantity || 0)}
                  </td>

                  <td className="p-5 text-right flex justify-end gap-2">
                    <div className="flex justify-end gap-2">
                      <Link
                        href={`/products/edit/${p._id}`}
                        className="bg-slate-100 hover:bg-blue-100 text-blue-600 p-3 rounded-lg transition-all"
                      >
                        <FontAwesomeIcon icon={faEdit} />
                      </Link>
                      <button
                        onClick={() => handleDelete(p._id)}
                        className="bg-slate-100 hover:bg-red-100 text-red-600 p-3 rounded-lg transition-all"
                      >
                        <FontAwesomeIcon icon={faTrashAlt} />
                      </button>
                    </div>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* MOBILE CARDS */}
        <div className="md:hidden p-4 space-y-4">
          {data.map((p) => (
            <div key={p._id} className="border border-slate-200 rounded-xl p-4 shadow-sm">

              {/* TOP */}
              <div className="flex gap-3">
                <img
                  src={p.image || "/no-image.png"}
                  className="w-16 h-16 rounded-lg object-cover border"
                />

                <div className="flex-1">
                  <p className="font-bold text-slate-900 text-sm">{p.name}</p>
                  <p className="text-xs text-slate-500 line-clamp-2">
                    {p.description || "No description"}
                  </p>
                </div>
              </div>

              {/* CATEGORY */}
              <div className="mt-3">
                <span className="text-[10px] font-bold bg-slate-100 px-2 py-1 rounded">
                  {p.category?.name || "Uncategorized"}
                </span>
              </div>

              {/* DETAILS GRID */}
              <div className="grid grid-cols-2 gap-3 mt-4 text-sm">

                <div>
                  <p className="text-xs text-slate-400">Price</p>
                  <p className="font-bold">₹{p.price}</p>
                </div>

                <div>
                  <p className="text-xs text-slate-400">GST</p>
                  <p className="font-bold">{p.gst ? `${p.gst}%` : "N/A"}</p>
                </div>

                <div>
                  <p className="text-xs text-slate-400">Stock</p>
                  <p className={`font-black ${(p.quantity || 0) < 5 ? "text-red-600" : ""}`}>
                    {p.quantity || 0}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-400">Total</p>
                  <p className="font-bold text-green-600">
                    ₹{(p.price || 0) * (p.quantity || 0)}
                  </p>
                </div>

              </div>

              {/* ACTIONS */}
              <div className="flex justify-end gap-3 mt-4">
                <Link
                  href={`/products/edit/${p._id}`}
                  className="bg-blue-50 text-blue-600 px-4 py-2 rounded-lg text-xs font-bold"
                >
                  Edit
                </Link>

                <button
                  onClick={() => handleDelete(p._id)}
                  className="bg-red-50 text-red-600 px-4 py-2 rounded-lg text-xs font-bold"
                >
                  Delete
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>

    </div>
  );
}