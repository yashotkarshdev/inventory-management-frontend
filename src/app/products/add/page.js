// "use client";

// import { useState } from "react";
// import { useRouter } from "next/navigation";

// export default function AddProduct() {
//   const router = useRouter();
//   const [formData, setFormData] = useState({
//     productType: "Standard",
//     name: "",
//     code: "",
//     barcodeSymbology: "CREM01",
//     category: "Beauty",
//     cost: "",
//     price: "",
//     taxMethod: "Exclusive",
//     quantity: "",
//     image: null,
//     description: "",
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log("Submitting Product:", formData);
//     // Logic to save data to backend
//     router.push("/products");
//   };

//   return (
//     <div className="p-8 bg-gray-50 min-h-screen">
//       <div className="max-w-7xl mx-auto bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         {/* Header */}
//         <div className="p-6 border-b border-slate-100">
//           <h1 className="text-xl font-bold text-slate-700">Add Product</h1>
//         </div>

//         <form onSubmit={handleSubmit} className="p-8 space-y-5">

//           {/* Row 1: Product Type (Full Width) */}
//           <div className="space-y-2">
//             <label className="text-sm font-semibold text-slate-600">Product Type *</label>
//             <div className="relative">
//               <select 
//                 name="productType"
//                 value={formData.productType}
//                 onChange={handleChange}
//                 className="w-full appearance-none px-4 py-2.5 rounded-lg border border-slate-200 focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 outline-none text-slate-700 bg-white"
//               >
//                 <option>Standard</option>
//                 <option>Digital</option>
//                 <option>Service</option>
//               </select>
//               <i className="fa-solid fa-chevron-down absolute right-4 top-1/2 -translate-y-1/2 text-[10px] text-slate-400"></i>
//             </div>
//           </div>

//           {/* Row 2: Name & Code */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <div className="space-y-2">
//               <label className="text-sm font-semibold text-slate-600">Name *</label>
//               <input
//                 type="text"
//                 name="name"
//                 placeholder="Enter Name"
//                 onChange={handleChange}
//                 className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:border-cyan-500 outline-none text-sm"
//               />
//             </div>
//             <div className="space-y-2">
//               <label className="text-sm font-semibold text-slate-600">Code *</label>
//               <input
//                 type="text"
//                 name="code"
//                 placeholder="Enter Code"
//                 onChange={handleChange}
//                 className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:border-cyan-500 outline-none text-sm"
//               />
//             </div>
//           </div>

//           {/* Row 3: Barcode & Category */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <div className="space-y-2">
//               <label className="text-sm font-semibold text-slate-600">Barcode Symbology *</label>
//               <div className="relative">
//                 <select name="barcodeSymbology" onChange={handleChange} className="w-full appearance-none px-4 py-2.5 rounded-lg border border-slate-200 focus:border-cyan-500 outline-none bg-white text-sm">
//                   <option>CREM01</option>
//                   <option>EAN-13</option>
//                 </select>
//                 <i className="fa-solid fa-chevron-down absolute right-4 top-1/2 -translate-y-1/2 text-[10px] text-slate-400"></i>
//               </div>
//             </div>
//             <div className="space-y-2">
//               <label className="text-sm font-semibold text-slate-600">Category *</label>
//               <div className="relative">
//                 <select name="category" onChange={handleChange} className="w-full appearance-none px-4 py-2.5 rounded-lg border border-slate-200 focus:border-cyan-500 outline-none bg-white text-sm">
//                   <option>Beauty</option>
//                   <option>Grocery</option>
//                   <option>Electronics</option>
//                 </select>
//                 <i className="fa-solid fa-chevron-down absolute right-4 top-1/2 -translate-y-1/2 text-[10px] text-slate-400"></i>
//               </div>
//             </div>
//           </div>

//           {/* Row 4: Cost & Price */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <div className="space-y-2">
//               <label className="text-sm font-semibold text-slate-600">Cost *</label>
//               <input type="number" name="cost" placeholder="Enter Cost" onChange={handleChange} className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:border-cyan-500 outline-none text-sm" />
//             </div>
//             <div className="space-y-2">
//               <label className="text-sm font-semibold text-slate-600">Price *</label>
//               <input type="number" name="price" placeholder="Enter Price" onChange={handleChange} className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:border-cyan-500 outline-none text-sm" />
//             </div>
//           </div>

//           {/* Row 5: Tax Method */}
//           <div className="space-y-2">
//             <label className="text-sm font-semibold text-slate-600">Tax Method *</label>
//             <div className="relative">
//               <select name="taxMethod" onChange={handleChange} className="w-full appearance-none px-4 py-2.5 rounded-lg border border-slate-200 focus:border-cyan-500 outline-none bg-white text-sm">
//                 <option>Exclusive</option>
//                 <option>Inclusive</option>
//               </select>
//               <i className="fa-solid fa-chevron-down absolute right-4 top-1/2 -translate-y-1/2 text-[10px] text-slate-400"></i>
//             </div>
//           </div>

//           {/* Row 6: Quantity */}
//           <div className="space-y-2">
//             <label className="text-sm font-semibold text-slate-600">Quantity *</label>
//             <input type="number" name="quantity" placeholder="Enter Quantity" onChange={handleChange} className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:border-cyan-500 outline-none text-sm" />
//           </div>

//           {/* Row 7: Image Upload */}
//           <div className="space-y-2">
//             <label className="text-sm font-semibold text-slate-600">Image</label>
//             <div className="flex items-center w-full h-12 border border-slate-200 rounded-lg px-4 gap-3 cursor-pointer hover:bg-gray-50 transition-all">
//               <span className="bg-white border border-slate-300 text-[12px] px-3 py-1 rounded shadow-sm text-slate-600 font-medium">Choose File</span>
//               <span className="text-slate-400 text-sm">{formData.image ? formData.image.name : "No file chosen"}</span>
//               <input type="file" className="hidden" onChange={(e) => setFormData({...formData, image: e.target.files[0]})} />
//             </div>
//           </div>

//           {/* Row 8: Description */}
//           <div className="space-y-2">
//             <label className="text-sm font-semibold text-slate-600">Description / Product Details</label>
//             <textarea
//               name="description"
//               rows="4"
//               className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-cyan-500 outline-none text-sm resize-none"
//               placeholder="Enter product details..."
//               onChange={handleChange}
//             ></textarea>
//           </div>

//           {/* Actions */}
//           <div className="flex gap-3 pt-4">
//             <button type="submit" className="bg-[#22d3ee] hover:bg-[#0891b2] text-white px-6 py-2.5 rounded-lg font-bold text-sm transition-all shadow-sm">
//               Add Product
//             </button>
//             <button type="button" onClick={() => window.location.reload()} className="bg-[#e79ebc] hover:bg-[#d887a7] text-white px-8 py-2.5 rounded-lg font-bold text-sm transition-all shadow-sm">
//               Reset
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// }

// "use client";

// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import API from "@/lib/api";

// export default function AddProduct() {
//   const router = useRouter();

//   const [categories, setCategories] = useState([]);
//   const [loading, setLoading] = useState(false);

//   const [form, setForm] = useState({
//     name: "",
//     category: "",
//     price: "",
//     brand: "",
//     description: "",
//     status: "active",
//     image: null,
//   });

//   const [preview, setPreview] = useState(null);

//   useEffect(() => {
//     API.get("/categories").then((res) => setCategories(res.data));
//   }, []);

//   const submit = async (e) => {
//     e.preventDefault();

//     if (!form.name || !form.category) {
//       return alert("Name & Category required");
//     }

//     try {
//       setLoading(true);

//       const data = new FormData();
//       Object.entries(form).forEach(([key, value]) => {
//         if (value !== null && value !== undefined && value !== "") {
//           data.append(key, value);
//         }
//       });

//       await API.post("/products", data);

//       router.push("/products");
//     } catch (err) {
//       alert(err.response?.data?.message || "Error");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="p-8 bg-gray-100 min-h-screen">
//       <form onSubmit={submit} className="bg-white p-6 rounded-xl space-y-4">

//         <input
//           placeholder="Product Name"
//           className="border p-2 w-full"
//           onChange={(e) => setForm({ ...form, name: e.target.value })}
//         />

//         <select
//           className="border p-2 w-full"
//           onChange={(e) => setForm({ ...form, category: e.target.value })}
//         >
//           <option value="">Select Category</option>

//           {categories
//             .filter(c => c.status === "active")
//             .map(c => (
//               <option key={c._id} value={c._id}>{c.name}</option>
//             ))}
//         </select>

//         <input
//           type="number"
//           placeholder="Price"
//           className="border p-2 w-full"
//           onChange={(e) => setForm({ ...form, price: e.target.value })}
//         />

//         <input
//           placeholder="Brand"
//           className="border p-2 w-full"
//           onChange={(e) => setForm({ ...form, brand: e.target.value })}
//         />

//         <textarea
//           placeholder="Description"
//           className="border p-2 w-full"
//           onChange={(e) => setForm({ ...form, description: e.target.value })}
//         />

//         <select
//           className="border p-2 w-full"
//           onChange={(e) => setForm({ ...form, status: e.target.value })}
//         >
//           <option value="active">Active</option>
//           <option value="inactive">Inactive</option>
//         </select>

//         <input
//           type="file"
//           onChange={(e) => {
//             const file = e.target.files[0];
//             setForm({ ...form, image: file });
//             setPreview(URL.createObjectURL(file));
//           }}
//         />

//         {preview && (
//           <img src={preview} className="w-20 h-20 rounded" />
//         )}

//         <button
//           disabled={loading}
//           className="bg-cyan-500 text-white px-4 py-2 w-full"
//         >
//           {loading ? "Saving..." : "Save"}
//         </button>
//       </form>
//     </div>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import API from "@/lib/api";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faPlusCircle, faCloudUploadAlt, faTags, faIndianRupeeSign, faIdBadge, faPercent } from "@fortawesome/free-solid-svg-icons";
import useAuth from "@/hooks/useAuth";

export default function AddProduct() {
  useAuth(["admin"]);
  const router = useRouter();

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState(null);

  const [form, setForm] = useState({
    name: "",
    category: "",
    price: "",
    gst: "",
    brand: "",
    description: "",
    status: "active",
    image: null,
  });

  // 🔥 FETCH CATEGORIES (Logic preserved)
  useEffect(() => {
    API.get("/categories").then((res) => setCategories(res.data));

  }, []);
  console.log("Available Categories:", categories);

  // 🔥 SUBMIT (Logic preserved)
  const submit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.category) {
      return alert("Name & Category zaroori hain!");
    }

    try {
      setLoading(true);

      const data = new FormData();
      Object.entries(form).forEach(([key, value]) => {
        if (value !== null && value !== undefined && value !== "") {
          data.append(key, value);
        }
      });

      await API.post("/products", data);
      router.push("/products");
    } catch (err) {
      alert(err.response?.data?.message || "Error aayi hai!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 md:p-10 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto">

        {/* Header Navigation */}
        <button
          onClick={() => router.back()}
          className="mb-6 flex items-center gap-2 text-slate-500 hover:text-slate-900 font-bold transition-all"
        >
          <FontAwesomeIcon icon={faArrowLeft} />
          Back to List
        </button>

        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
          {/* Form Banner */}
          <div className="p-8 border-b border-slate-100 bg-slate-900 text-white">
            <h2 className="text-2xl font-black uppercase tracking-tight flex items-center gap-3">
              <FontAwesomeIcon icon={faPlusCircle} className="text-blue-500" />
              Add New Product
            </h2>
            <p className="text-slate-400 text-sm mt-1">Inventory mein naya item jodne ke liye details bharein.</p>
          </div>

          <form onSubmit={submit} className="p-8 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

              {/* Product Name */}
              <div className="md:col-span-2">
                <label className="block text-xs font-black text-slate-500 uppercase mb-2 tracking-widest">Product Full Name</label>
                <div className="relative">
                  <input
                    placeholder="e.g. Wireless Bluetooth Headphones"
                    className="w-full border-2 border-slate-100 p-4 pl-12 rounded-2xl focus:border-blue-600 focus:outline-none transition-all text-lg font-medium shadow-sm"
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                  <FontAwesomeIcon icon={faIdBadge} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" />
                </div>
              </div>

              {/* Category Select */}
              <div>
                <label className="block text-xs font-black text-slate-500 uppercase mb-2 tracking-widest">Select Category</label>
                <div className="relative">
                  <select
                    className="w-full border-2 border-slate-100 p-4 rounded-2xl focus:border-blue-600 focus:outline-none appearance-none bg-white font-bold cursor-pointer shadow-sm"
                    // onChange={(e) => setForm({ ...form, category: e.target.value })}
                    onChange={(e) => {
                      const selectedCategoryId = e.target.value;

                      const selectedCategory = categories.find(
                        c => c._id === selectedCategoryId
                      );

                      setForm({
                        ...form,
                        category: selectedCategoryId,
                        gst: selectedCategory?.gst || 0
                      });
                    }}
                  >
                    <option value="">Select Category</option>
                    {categories
                      .filter(c => c.status === "active")
                      .map(c => (
                        <option key={c._id} value={c._id}>{c.name}</option>
                      ))}
                  </select>
                  <FontAwesomeIcon icon={faTags} className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-300 pointer-events-none" />
                </div>
              </div>

              {/* Status Select */}
              <div>
                <label className="block text-xs font-black text-slate-500 uppercase mb-2 tracking-widest">Initial Status</label>
                <select
                  className="w-full border-2 border-slate-100 p-4 rounded-2xl focus:border-blue-600 focus:outline-none font-bold bg-white shadow-sm"
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                >
                  <option value="active">✅ ACTIVE (Show in Store)</option>
                  <option value="inactive">❌ INACTIVE (Draft)</option>
                </select>
              </div>

              {/* Price Input Section */}
              <div className="relative">
                <input
                  type="number"
                  min="0" // Browser restriction
                  value={form.price}
                  placeholder="0.00"
                  className="w-full border-2 border-slate-100 p-4 pl-12 rounded-2xl focus:border-blue-600 focus:outline-none text-xl font-black text-blue-600 shadow-sm"
                  onChange={(e) => {
                    const val = e.target.value;
                    // Sirf positive values allow karne ke liye logic:
                    setForm({ ...form, price: val < 0 ? 0 : val });
                  }}
                />
                <FontAwesomeIcon icon={faIndianRupeeSign} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" />
              </div>
              {/* Gst Input Section */}
              <div className="relative">
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={form.gst}
                  disabled
                  placeholder="GST %"
                  className="w-full border-2 border-slate-100 p-4 pl-12 rounded-2xl focus:border-blue-600 focus:outline-none text-xl font-black text-blue-600 shadow-sm"
                  // onChange={(e) => {
                  //   const val = e.target.value || categories.find(c => c._id === form.category)?.gst || 0;
                  //   setForm({ ...form, gst: val < 0 ? 0 : val > 100 ? 100 : val });
                  // }}

                  onChange={(e) => {
                    let val = Number(e.target.value);

                    if (val < 0) val = 0;
                    if (val > 100) val = 100;

                    setForm({ ...form, gst: val });
                  }}
                />
                <FontAwesomeIcon icon={faPercent} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" />
              </div>

              {/* Brand */}
              <div>
                <label className="block text-xs font-black text-slate-500 uppercase mb-2 tracking-widest">Brand / Manufacturer</label>
                <input
                  placeholder="e.g. Samsung, Sony"
                  className="w-full border-2 border-slate-100 p-4 rounded-2xl focus:border-blue-600 focus:outline-none text-lg font-medium shadow-sm"
                  onChange={(e) => setForm({ ...form, brand: e.target.value })}
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-xs font-black text-slate-500 uppercase mb-2 tracking-widest">Product Description</label>
              <textarea
                placeholder="Product ke specifications ya features yahan likhein..."
                rows="4"
                className="w-full border-2 border-slate-100 p-4 rounded-2xl focus:border-blue-600 focus:outline-none text-lg font-medium shadow-sm"
                onChange={(e) => setForm({ ...form, description: e.target.value })}
              />
            </div>

            {/* Image Upload Area */}
            <div>
              <label className="block text-xs font-black text-slate-500 uppercase mb-4 tracking-widest">Upload Product Photo</label>
              <div className="group relative border-4 border-dashed border-slate-100 rounded-3xl p-10 flex flex-col items-center justify-center hover:bg-blue-50/50 hover:border-blue-200 transition-all cursor-pointer overflow-hidden">
                <input
                  type="file"
                  className="absolute inset-0 opacity-0 cursor-pointer z-10"
                  onChange={(e) => {
                    const file = e.target.files[0];
                    if (file) {
                      setForm({ ...form, image: file });
                      setPreview(URL.createObjectURL(file));
                    }
                  }}
                />

                {preview ? (
                  <div className="relative">
                    <img src={preview} className="w-48 h-48 rounded-2xl object-cover shadow-2xl border-4 border-white" />
                    <div className="absolute -bottom-2 -right-2 bg-blue-600 text-white p-2 rounded-full shadow-lg">
                      <FontAwesomeIcon icon={faCloudUploadAlt} />
                    </div>
                  </div>
                ) : (
                  <div className="text-center text-slate-400">
                    <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                      <FontAwesomeIcon icon={faCloudUploadAlt} size="2x" className="text-slate-300 group-hover:text-blue-500" />
                    </div>
                    <p className="font-black text-slate-600 uppercase text-sm">Click to select photo</p>
                    <p className="text-[10px] mt-1 font-bold">Recommended: Square Image (1000x1000px)</p>
                  </div>
                )}
              </div>
            </div>

            {/* Save Button */}
            <div className="pt-6">
              <button
                disabled={loading}
                className={`
                  w-full py-5 rounded-2xl font-black text-xl transition-all flex items-center justify-center gap-4 shadow-2xl
                  ${loading ? "bg-slate-300 text-slate-500 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700 text-white shadow-blue-200 active:scale-95"}
                `}
              >
                <FontAwesomeIcon icon={faPlusCircle} />
                {loading ? "SAVING TO DATABASE..." : "SAVE PRODUCT"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}