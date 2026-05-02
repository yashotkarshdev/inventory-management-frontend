// "use client";

// import { useState } from "react";
// import Link from "next/link";

// export default function CategoriesPage() {
//   // Logic remains identical to ensure no breaking changes
//   const [categories, setCategories] = useState([
//     { _id: "cat1", name: "Organic Cream", code: "CREM01", type: "Beauty", img: "https://via.placeholder.com/40" },
//     { _id: "cat2", name: "Rain Umbrella", code: "UM01", type: "Grocery", img: "https://via.placeholder.com/40" },
//     { _id: "cat3", name: "Serum Bottle", code: "SEM01", type: "Beauty", img: "https://via.placeholder.com/40" },
//     { _id: "cat4", name: "Coffee Beans", code: "COF01", type: "Food", img: "https://via.placeholder.com/40" },
//     { _id: "cat5", name: "Yoga Mat", code: "YOG01", type: "Fitness", img: "https://via.placeholder.com/40" },
//   ]);

//   const handleDelete = (id) => {
//     if (confirm("Are you sure you want to delete this category?")) {
//       const updated = categories.filter((c) => c._id !== id);
//       setCategories(updated);
//     }
//   };

//   return (
//     <div className="p-8 bg-gray-50 min-h-screen">
//       {/* Header Section */}
//       <div className="flex justify-between items-center mb-8">
//         <div>
//           <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Category List</h1>
//           <p className="text-sm text-slate-500">Manage your product categories and descriptions.</p>
//         </div>

//         <Link
//           href="/categories/add"
//           className="bg-[#22d3ee] hover:bg-[#0891b2] transition-all text-white px-5 py-2.5 rounded-lg flex items-center gap-2 font-semibold text-sm shadow-sm"
//         >
//           <i className="fa-solid fa-plus"></i>
//           Add Category
//         </Link>
//       </div>

//       {/* Table Container */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <table className="w-full text-left border-collapse">
//           <thead>
//             <tr className="bg-slate-50 border-b border-slate-200">
//               <th className="p-4 w-12 text-center">
//                 <input type="checkbox" className="rounded border-gray-300 accent-cyan-500 cursor-pointer" />
//               </th>
//               <th className="p-4 font-bold text-slate-600 text-[11px] uppercase tracking-wider">Image</th>
//               <th className="p-4 font-bold text-slate-600 text-[11px] uppercase tracking-wider">Code</th>
//               <th className="p-4 font-bold text-slate-600 text-[11px] uppercase tracking-wider">Category</th>
//               <th className="p-4 font-bold text-slate-600 text-[11px] uppercase tracking-wider text-right">Action</th>
//             </tr>
//           </thead>
//           <tbody className="divide-y divide-slate-100">
//             {categories.map((cat) => (
//               <tr key={cat._id} className="hover:bg-slate-50/50 transition-colors group">
//                 <td className="p-4 text-center">
//                   <input type="checkbox" className="rounded border-gray-300 accent-cyan-500 cursor-pointer" />
//                 </td>
//                 <td className="p-4">
//                   <div className="flex items-center gap-3">
//                     <img 
//                       src={cat.img} 
//                       alt={cat.name} 
//                       className="w-10 h-10 rounded-lg object-cover border border-slate-100 shadow-sm" 
//                     />
//                     <div>
//                       <div className="font-semibold text-slate-700 text-sm">{cat.name}</div>
//                       <div className="text-[11px] text-slate-400 font-medium uppercase">Test Product</div>
//                     </div>
//                   </div>
//                 </td>
//                 <td className="p-4 text-sm text-slate-600 font-mono">{cat.code}</td>
//                 <td className="p-4 text-sm text-slate-600 font-medium">{cat.type}</td>
//                 <td className="p-4">
//                   <div className="flex justify-end gap-2">
//                     {/* View */}
//                     <button className="w-8 h-8 flex items-center justify-center text-cyan-500 bg-cyan-50 hover:bg-cyan-100 rounded-md transition-all">
//                       <i className="fa-solid fa-eye text-[12px]"></i>
//                     </button>
//                     {/* Edit */}
//                     <button className="w-8 h-8 flex items-center justify-center text-emerald-500 bg-emerald-50 hover:bg-emerald-100 rounded-md transition-all">
//                       <i className="fa-solid fa-pen-to-square text-[12px]"></i>
//                     </button>
//                     {/* Delete */}
//                     <button 
//                       onClick={() => handleDelete(cat._id)}
//                       className="w-8 h-8 flex items-center justify-center text-rose-500 bg-rose-50 hover:bg-rose-100 rounded-md transition-all"
//                     >
//                       <i className="fa-solid fa-trash-can text-[12px]"></i>
//                     </button>
//                   </div>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>

//         {categories.length === 0 && (
//           <div className="p-20 text-center flex flex-col items-center gap-2">
//             <i className="fa-solid fa-inbox text-4xl text-slate-200"></i>
//             <p className="text-slate-400 text-sm font-medium">No categories found in the system.</p>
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

// export default function CategoriesPage() {
//   const [data, setData] = useState([]);
//   const [edit, setEdit] = useState(null);
//   const [preview, setPreview] = useState(null);

//   const fetchData = async () => {
//     const res = await API.get("/categories");
//     setData(res.data);
//   };

//   useEffect(() => {
//     fetchData();
//   }, []);

//   const handleDelete = async (id) => {
//     if (!confirm("Delete this category?")) return;

//     await API.delete(`/categories/${id}`);
//     fetchData();
//   };

//   const handleUpdate = async () => {
//     const formData = new FormData();

//     formData.append("name", edit.name);
//     formData.append("description", edit.description);
//     formData.append("status", edit.status);

//     if (edit.image instanceof File) {
//       formData.append("image", edit.image);
//     }

//     await API.put(`/categories/${edit._id}`, formData);

//     setEdit(null);
//     setPreview(null);
//     fetchData();
//   };

//   return (
//     <div className="p-8 bg-gray-50 min-h-screen">

//       {/* HEADER */}
//       <div className="flex justify-between mb-6">
//         <h1 className="text-2xl font-bold">Category List</h1>

//         <Link
//           href="/categories/add"
//           className="bg-cyan-500 text-white px-4 py-2 rounded"
//         >
//           + Add Category
//         </Link>
//       </div>

//       {/* TABLE */}
//       <div className="bg-white rounded-xl shadow border overflow-hidden">
//         <table className="w-full table-fixed">
//           <thead>
//             <tr className="bg-gray-100 text-left">
//               <th className="p-4">Category</th>
//               <th className="p-4">Status</th>
//               <th className="p-4 text-right">Action</th>
//             </tr>
//           </thead>

//           <tbody>
//             {data.map((cat) => (
//               <tr key={cat._id} className="border-t hover:bg-gray-50">

//                 {/* IMAGE + NAME + DESCRIPTION */}
//                 <td className="p-4">
//                   <div className="flex items-center gap-3">
//                     <img
//                       src={cat.image || "/no-image.png"}
//                       className="w-10 h-10 rounded object-cover"
//                     />

//                     <div>
//                       <div className="font-medium">{cat.name}</div>
//                       <div className="text-xs text-gray-500">
//                         {cat.description || "No description"}
//                       </div>
//                     </div>
//                   </div>
//                 </td>

//                 {/* STATUS */}
//                 <td className="p-4">
//                   <span
//                     className={`px-3 py-1 rounded text-sm font-medium ${cat.status === "active"
//                         ? "bg-green-100 text-green-600"
//                         : "bg-red-100 text-red-600"
//                       }`}
//                   >
//                     {cat.status}
//                   </span>
//                 </td>

//                 {/* ACTION */}
//                 <td className="p-4 text-right space-x-3">

//                   <Link
//                     href={`/categories/edit/${cat._id}`}
//                     className="text-blue-500"
//                   >
//                     Edit
//                   </Link>

//                   <button
//                     onClick={() => handleDelete(cat._id)}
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

// "use client";

// import { useEffect, useState } from "react";
// import Link from "next/link";
// import API from "@/lib/api";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { faPlus, faEdit, faTrashAlt, faLayerGroup } from "@fortawesome/free-solid-svg-icons";

// export default function CategoriesPage() {
//   const [data, setData] = useState([]);

//   const fetchData = async () => {
//     const res = await API.get("/categories");
//     setData(res.data);
//   };

//   useEffect(() => {
//     fetchData();
//   }, []);

//   const handleDelete = async (id) => {
//     if (!confirm("Kya aap is category ko delete karna chahte hain?")) return;
//     await API.delete(`/categories/${id}`);
//     fetchData();
//   };

//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* HEADER - Workers ke liye bade buttons aur clear title */}
//       <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
//         <div>
//           <h1 className="text-3xl font-black text-slate-900 flex items-center gap-3">
//             <FontAwesomeIcon icon={faLayerGroup} className="text-blue-600 text-2xl" />
//             Category List
//           </h1>
//           <p className="text-slate-500 font-medium">Manage your product categories here.</p>
//         </div>

//         <Link
//           href="/categories/add"
//           className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-4 rounded-xl font-bold text-lg shadow-lg shadow-blue-200 flex items-center justify-center gap-2 transition-all active:scale-95"
//         >
//           <FontAwesomeIcon icon={faPlus} />
//           Add New Category
//         </Link>
//       </div>

//       {/* TABLE CONTAINER */}
//       <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse">
//             <thead>
//               <tr className="bg-slate-900 text-white">
//                 <th className="p-5 font-bold uppercase text-sm tracking-wider">Category Details</th>
//                 <th className="p-5 font-bold uppercase text-sm tracking-wider">Status</th>
//                 <th className="p-5 font-bold uppercase text-sm tracking-wider text-right">Actions</th>
//               </tr>
//             </thead>

//             <tbody className="divide-y divide-slate-100">
//               {data.length > 0 ? (
//                 data.map((cat) => (
//                   <tr key={cat._id} className="hover:bg-slate-50 transition-colors">
//                     {/* CATEGORY INFO */}
//                     <td className="p-5">
//                       <div className="flex items-center gap-4">
//                         <div className="relative w-14 h-14 bg-slate-100 rounded-lg overflow-hidden border border-slate-200">
//                           <img
//                             src={cat.image || "/no-image.png"}
//                             alt={cat.name}
//                             className="w-full h-full object-cover"
//                           />
//                         </div>
//                         <div>
//                           <div className="font-bold text-lg text-slate-900">{cat.name}</div>
//                           <div className="text-sm text-slate-500 max-w-xs truncate">
//                             {cat.description || "No description added"}
//                           </div>
//                         </div>
//                       </div>
//                     </td>

//                     {/* STATUS - Traffic light logic */}
//                     <td className="p-5">
//                       <span
//                         className={`inline-flex items-center px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wide ${
//                           cat.status === "active"
//                             ? "bg-green-100 text-green-700"
//                             : "bg-red-100 text-red-700"
//                         }`}
//                       >
//                         <span className={`w-2 h-2 rounded-full mr-2 ${cat.status === "active" ? "bg-green-600" : "bg-red-600"}`}></span>
//                         {cat.status}
//                       </span>
//                     </td>

//                     {/* ACTIONS - Bade icons click karne ke liye */}
//                     <td className="p-5 text-right">
//                       <div className="flex justify-end gap-3">
//                         <Link
//                           href={`/categories/edit/${cat._id}`}
//                           className="bg-slate-100 hover:bg-blue-100 text-blue-600 p-3 rounded-lg transition-all"
//                           title="Edit"
//                         >
//                           <FontAwesomeIcon icon={faEdit} className="text-lg" />
//                         </Link>

//                         <button
//                           onClick={() => handleDelete(cat._id)}
//                           className="bg-slate-100 hover:bg-red-100 text-red-600 p-3 rounded-lg transition-all"
//                           title="Delete"
//                         >
//                           <FontAwesomeIcon icon={faTrashAlt} className="text-lg" />
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan="3" className="p-10 text-center text-slate-400 font-medium italic">
//                     No categories found. Click "Add New Category" to start.
//                   </td>
//                 </tr>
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
import Link from "next/link";
import API from "@/lib/api";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPlus, faEdit, faTrashAlt, faLayerGroup,
  faCircle, faSearch, faFolderOpen
} from "@fortawesome/free-solid-svg-icons";
import useAuth from "@/hooks/useAuth";

export default function CategoriesPage() {
  useAuth(["admin"]);
  const [data, setData] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await API.get("/categories");
      setData(res.data);
    } catch (err) {
      console.error("Error loading categories", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("Are you sure? This might affect products linked to this category.")) return;
    try {
      await API.delete(`/categories/${id}`);
      fetchData();
    } catch (err) {
      alert("Delete failed: Category might be in use.");
    }
  };

  const filteredData = data.filter(cat =>
    cat.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="lg:p-8 bg-[#f8fafc] min-h-screen">

      {/* TOP BAR */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 italic tracking-tighter uppercase">
            Product <span className="text-blue-600">Categories</span>
          </h1>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mt-1">
            Organize and Segment your Inventory
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative hidden sm:block">
            <FontAwesomeIcon icon={faSearch} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 text-xs" />
            <input
              type="text"
              placeholder="Search categories..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-3 bg-white border-none rounded-xl shadow-sm text-xs font-bold focus:ring-2 focus:ring-blue-500/20 w-64"
            />
          </div>
          <Link
            href="/categories/add"
            className="bg-black text-white px-6 py-4 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] shadow-xl shadow-black/10 flex items-center gap-3 hover:bg-blue-600 transition-all active:scale-95"
          >
            <FontAwesomeIcon icon={faPlus} /> Add New
          </Link>
        </div>
      </div>

      {/* STATS SUMMARY (Optional) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white p-6 rounded-[2rem] border border-gray-100 flex items-center gap-5 shadow-sm">
          <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 text-xl">
            <FontAwesomeIcon icon={faLayerGroup} />
          </div>
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Groups</p>
            <h3 className="text-2xl font-black text-slate-900 italic">{data.length}</h3>
          </div>
        </div>
      </div>

      {/* DATA TABLE */}
      {/* <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/50 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">
                <th className="p-6">Category Detail</th>
                <th className="p-6">Status</th>
                <th className="p-6 text-right">GST %</th>
                <th className="p-6 text-right">Management</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-50">
              {loading ? (
                <tr><td colSpan="4" className="p-20 text-center animate-pulse font-black text-slate-200">Loading Groups...</td></tr>
              ) : filteredData.length > 0 ? (
                filteredData.map((cat) => (
                  <tr key={cat._id} className="hover:bg-blue-50/20 transition-all group">
                    <td className="p-6">
                      <div className="flex items-center gap-5">
                        <div className="relative w-16 h-16 bg-slate-50 rounded-2xl overflow-hidden border border-gray-100 p-1 group-hover:scale-105 transition-transform">
                          <img
                            src={cat.image || "/no-image.png"}
                            alt={cat.name}
                            className="w-full h-full object-cover rounded-xl"
                          />
                        </div>
                        <div>
                          <div className="font-black text-slate-800 uppercase italic tracking-tighter text-lg">{cat.name}</div>
                          <div className="text-[10px] font-bold text-slate-400 max-w-xs truncate uppercase tracking-tighter">
                            {cat.description || "NO DESCRIPTION AVAILABLE"}
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="p-6">
                      <div className={`
                        inline-flex items-center px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-[0.2em]
                        ${cat.status === "active" ? "bg-green-100 text-green-700 shadow-sm shadow-green-100" : "bg-red-100 text-red-700 shadow-sm shadow-red-100"}
                      `}>
                        <FontAwesomeIcon icon={faCircle} className={`mr-2 text-[6px] ${cat.status === "active" ? "animate-pulse" : ""}`} />
                        {cat.status}
                      </div>
                    </td>
                    <td className="p-6 text-right">
                      <div className="font-black text-slate-800">{cat.gst || "N/A"}</div>
                    </td>

                    <td className="p-6 text-right"> */}
      {/* <div className="flex justify-end gap-3 lg:opacity-0 group-hover:opacity-100 transition-opacity"> */}
      {/* <div className="flex justify-end gap-3 opacity-100 transition-opacity">
                        <Link
                          href={`/categories/edit/${cat._id}`}
                          className="bg-white border border-gray-100 text-slate-400 hover:bg-blue-600 hover:text-white p-4 rounded-xl transition-all shadow-sm"
                        >
                          <FontAwesomeIcon icon={faEdit} />
                        </Link>
                        <button
                          onClick={() => handleDelete(cat._id)}
                          className="bg-white border border-gray-100 text-slate-400 hover:bg-red-600 hover:text-white p-4 rounded-xl transition-all shadow-sm"
                        >
                          <FontAwesomeIcon icon={faTrashAlt} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="p-24 text-center">
                    <div className="flex flex-col items-center opacity-20">
                       <FontAwesomeIcon icon={faFolderOpen} className="text-6xl mb-4" />
                       <p className="font-black uppercase tracking-[0.3em] text-xs">No matching categories found</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div> */}

      <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden">

        {/* DESKTOP TABLE */}
        <div className="hidden md:block">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">
                <th className="p-6">Category</th>
                <th className="p-6">Status</th>
                <th className="p-6 text-right">GST %</th>
                <th className="p-6 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-50">
              {filteredData.map((cat) => (
                <tr key={cat._id} className="hover:bg-blue-50/20 transition-all">
                  <td className="p-6 flex items-center gap-4">
                    <img
                      src={cat.image || "/no-image.png"}
                      className="w-14 h-14 rounded-xl object-cover border"
                    />
                    <div>
                      <div className="font-bold text-slate-800">{cat.name}</div>
                      <div className="text-xs text-gray-400 truncate max-w-xs">
                        {cat.description}
                      </div>
                    </div>
                  </td>

                  <td className="p-6">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold
                ${cat.status === "active"
                        ? "bg-green-100 text-green-600"
                        : "bg-red-100 text-red-600"
                      }`}>
                      {cat.status}
                    </span>
                  </td>

                  <td className="p-6 text-right font-bold">{cat.gst || "N/A"}</td>

                  <td className="p-6 text-right flex justify-end gap-2">
                    <div className="flex justify-end gap-3 opacity-100 transition-opacity">
                      <Link
                        href={`/categories/edit/${cat._id}`}
                        className="bg-white border border-gray-100 text-slate-400 hover:bg-blue-600 hover:text-white p-4 rounded-xl transition-all shadow-sm"
                      >
                        <FontAwesomeIcon icon={faEdit} />
                      </Link>
                      <button
                        onClick={() => handleDelete(cat._id)}
                        className="bg-white border border-gray-100 text-slate-400 hover:bg-red-600 hover:text-white p-4 rounded-xl transition-all shadow-sm"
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
          {filteredData.map((cat) => (
            <div
              key={cat._id}
              className="border border-gray-100 rounded-2xl p-4 shadow-sm bg-white"
            >
              <div className="flex items-center gap-4">
                <img
                  src={cat.image || "/no-image.png"}
                  className="w-16 h-16 rounded-xl object-cover border"
                />

                <div className="flex-1">
                  <div className="font-bold text-slate-800 text-sm">
                    {cat.name}
                  </div>
                  <div className="text-[11px] text-gray-400 line-clamp-2">
                    {cat.description || "No description"}
                  </div>
                </div>
              </div>

              <div className="flex justify-between items-center mt-4">
                <span className={`px-3 py-1 rounded-full text-[10px] font-bold
            ${cat.status === "active"
                    ? "bg-green-100 text-green-600"
                    : "bg-red-100 text-red-600"
                  }`}>
                  {cat.status}
                </span>

                <div className="text-sm font-bold text-slate-700">
                  GST: {cat.gst || "N/A"}
                </div>
              </div>

              <div className="flex justify-end gap-3 mt-4">
                <Link
                  href={`/categories/edit/${cat._id}`}
                  className="bg-blue-50 text-blue-600 px-4 py-2 rounded-lg text-xs font-bold"
                >
                  Edit
                </Link>

                <button
                  onClick={() => handleDelete(cat._id)}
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