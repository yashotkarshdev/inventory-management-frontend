// "use client";

// import { useState } from "react";
// import { useRouter } from "next/navigation";

// export default function AddCategory() {
//   const router = useRouter();

//   // State for all fields based on the image
//   const [formData, setFormData] = useState({
//     name: "",
//     category: "Beauty",
//     code: "",
//     image: null,
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!formData.name || !formData.code) {
//       alert("Please fill in all required fields");
//       return;
//     }
//     console.log("Saving Category:", formData);
//     router.push("/categories");
//   };

//   const handleReset = () => {
//     setFormData({ name: "", category: "Beauty", code: "", image: null });
//   };

//   return (
//     <div className="p-8 bg-gray-50 min-h-screen">
//       {/* Form Card */}
//       <div className="max-w-7xl mx-auto bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="p-6 border-b border-slate-100">
//           <h1 className="text-xl font-bold text-slate-700 tracking-tight">Add category</h1>
//         </div>

//         <form onSubmit={handleSubmit} className="p-8 space-y-6">

//           {/* Image Upload Field */}
//           <div className="space-y-2">
//             <label className="text-sm font-semibold text-slate-600">Image</label>
//             <div className="flex items-center w-full">
//               <label className="flex flex-col w-full h-12 border border-slate-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
//                 <div className="flex items-center px-4 h-full gap-3">
//                   <span className="bg-white border border-slate-300 text-slate-600 text-[13px] px-3 py-1 rounded shadow-sm hover:bg-slate-50 transition-all">
//                     Choose File
//                   </span>
//                   <span className="text-slate-400 text-sm">
//                     {formData.image ? formData.image.name : "No file chosen"}
//                   </span>
//                 </div>
//                 <input 
//                   type="file" 
//                   className="hidden" 
//                   onChange={(e) => setFormData({...formData, image: e.target.files[0]})} 
//                 />
//               </label>
//             </div>
//           </div>

//           {/* Product Name Field */}
//           <div className="space-y-2">
//             <label className="text-sm font-semibold text-slate-600">Product Name *</label>
//             <input
//               type="text"
//               name="name"
//               placeholder="Enter Product Name"
//               value={formData.name}
//               onChange={handleChange}
//               className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 transition-all placeholder:text-slate-300 text-slate-700"
//             />
//           </div>

//           {/* Category Dropdown (Fake Dropdown style) */}
//           <div className="space-y-2 relative">
//             <label className="text-sm font-semibold text-slate-600">Category *</label>
//             <div className="relative group">
//               <select
//                 name="category"
//                 value={formData.category}
//                 onChange={handleChange}
//                 className="w-full appearance-none px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 transition-all text-slate-700 bg-white"
//               >
//                 <option value="Beauty">Beauty</option>
//                 <option value="Grocery">Grocery</option>
//                 <option value="Food">Food</option>
//                 <option value="Furniture">Furniture</option>
//               </select>
//               <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-slate-400">
//                 <i className="fa-solid fa-chevron-down text-[10px]"></i>
//               </div>
//             </div>
//           </div>

//           {/* Code Field */}
//           <div className="space-y-2">
//             <label className="text-sm font-semibold text-slate-600">Code *</label>
//             <input
//               type="text"
//               name="code"
//               placeholder="Enter Code"
//               value={formData.code}
//               onChange={handleChange}
//               className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 transition-all placeholder:text-slate-300 text-slate-700"
//             />
//           </div>

//           {/* Action Buttons */}
//           <div className="flex gap-3 pt-4">
//             <button
//               type="submit"
//               className="bg-[#22d3ee] hover:bg-[#0891b2] text-white px-6 py-2.5 rounded-lg font-bold text-sm shadow-sm transition-all"
//             >
//               Add category
//             </button>
//             <button
//               type="button"
//               onClick={handleReset}
//               className="bg-[#e79ebc] hover:bg-[#d887a7] text-white px-8 py-2.5 rounded-lg font-bold text-sm shadow-sm transition-all"
//             >
//               Reset
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// }

// "use client";

// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import API from "@/lib/api";

// export default function AddCategory() {
//   const router = useRouter();

//   const [form, setForm] = useState({
//     name: "",
//     description: "",
//     status: "active",
//     image: null,
//   });

//   const [preview, setPreview] = useState(null);
//   const [loading, setLoading] = useState(false);

//   const submit = async (e) => {
//     e.preventDefault();

//     if (!form.name) return alert("Category name required");

//     try {
//       setLoading(true);

//       const data = new FormData();
//       data.append("name", form.name);
//       data.append("description", form.description);
//       data.append("status", form.status);
//       if (form.image) data.append("image", form.image);

//       await API.post("/categories", data);

//       router.push("/categories");
//     } catch (err) {
//       alert(err.response?.data?.message || "Error");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="p-8 bg-gray-100 min-h-screen flex justify-center">
//       <div className="bg-white w-full max-w-3xl p-6 rounded-xl shadow">

//         <h2 className="text-xl font-semibold mb-6">Add Category</h2>

//         <form onSubmit={submit} className="space-y-5">

//           {/* NAME */}
//           <div>
//             <label className="block text-sm mb-1">Category Name</label>
//             <input
//               className="w-full border p-2 rounded"
//               placeholder="Enter category name"
//               onChange={(e) =>
//                 setForm({ ...form, name: e.target.value })
//               }
//             />
//           </div>

//           {/* DESCRIPTION */}
//           <div>
//             <label className="block text-sm mb-1">Description</label>
//             <textarea
//               className="w-full border p-2 rounded"
//               rows={3}
//               placeholder="Enter description"
//               onChange={(e) =>
//                 setForm({ ...form, description: e.target.value })
//               }
//             />
//           </div>

//           {/* STATUS */}
//           <div>
//             <label className="block text-sm mb-1">Status</label>
//             <select
//               className="w-full border p-2 rounded"
//               value={form.status}
//               onChange={(e) =>
//                 setForm({ ...form, status: e.target.value })
//               }
//             >
//               <option value="active">Active</option>
//               <option value="inactive">Inactive</option>
//             </select>
//           </div>

//           {/* IMAGE */}
//           <div>
//             <label className="block text-sm mb-1">Image</label>
//             <input
//               type="file"
//               onChange={(e) => {
//                 const file = e.target.files[0];
//                 setForm({ ...form, image: file });
//                 setPreview(URL.createObjectURL(file));
//               }}
//             />

//             {preview && (
//               <img
//                 src={preview}
//                 className="mt-3 w-20 h-20 rounded object-cover"
//               />
//             )}
//           </div>

//           {/* BUTTON */}
//           <div className="flex justify-end">
//             <button
//               disabled={loading}
//               className="bg-cyan-500 hover:bg-cyan-600 text-white px-6 py-2 rounded"
//             >
//               {loading ? "Saving..." : "Save"}
//             </button>
//           </div>

//         </form>
//       </div>
//     </div>
//   );
// }

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import API from "@/lib/api";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faCloudUploadAlt, faPercent, faPlusCircle } from "@fortawesome/free-solid-svg-icons";
import useAuth from "@/hooks/useAuth";

export default function AddCategory() {
  useAuth(["admin"]);
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    description: "",
    gst: "",
    status: "active",
    image: null,
  });

  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name) return alert("Category name zaroori hai!");

    try {
      setLoading(true);
      const data = new FormData();
      data.append("name", form.name);
      data.append("description", form.description);
      data.append("status", form.status);
      data.append("gst", form.gst);
      if (form.image) data.append("image", form.image);

      await API.post("/categories", data);
      router.push("/categories");
    } catch (err) {
      alert(err.response?.data?.message || "Kuch galti hui hai!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="lg:p-10 bg-gray-50 min-h-screen">
      <div className="max-w-3xl mx-auto">

        {/* Back Button */}
        <button
          onClick={() => router.back()}
          className="mb-6 flex items-center gap-2 text-slate-500 hover:text-slate-900 font-bold transition-all"
        >
          <FontAwesomeIcon icon={faArrowLeft} />
          Back to List
        </button>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          {/* Form Header */}
          <div className="p-6 border-b border-slate-100 bg-slate-50 text-center sm:text-left">
            <h2 className="text-2xl font-black text-slate-900 uppercase">Create New Category</h2>
            <p className="text-slate-500 text-sm">Nayi category ki details yahan bharein.</p>
          </div>

          <form onSubmit={submit} className="p-8 space-y-6">

            {/* Category Name */}
            <div>
              <label className="block text-sm font-bold text-slate-700 uppercase mb-2">Category Name</label>
              <input
                placeholder="Enter Category Name (e.g. Footwear)"
                className="w-full border-2 border-slate-100 p-4 rounded-xl focus:border-blue-500 focus:outline-none transition-all text-lg font-medium"
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-bold text-slate-700 uppercase mb-2">Short Description</label>
              <textarea
                rows="3"
                placeholder="Is category ke baare mein kuch likhein..."
                className="w-full border-2 border-slate-100 p-4 rounded-xl focus:border-blue-500 focus:outline-none transition-all text-lg font-medium"
                onChange={(e) => setForm({ ...form, description: e.target.value })}
              />
            </div>

            {/* Gst Input Section */}
            <div className="relative">
              <input
                type="number"
                min="0"
                max="100"
                value={form.gst}
                placeholder="GST %"
                className="w-full border-2 border-slate-100 p-4 pl-12 rounded-2xl focus:border-blue-600 focus:outline-none text-xl font-black text-blue-600 shadow-sm"
                onChange={(e) => {
                  const val = e.target.value;
                  setForm({ ...form, gst: val < 0 ? 0 : val > 100 ? 100 : val });
                }}
              />
              <FontAwesomeIcon icon={faPercent} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" />
            </div>

            {/* Status Select */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 uppercase mb-2">Set Status</label>
                <select
                  className="w-full border-2 border-slate-100 p-4 rounded-xl focus:border-blue-500 focus:outline-none transition-all text-lg font-bold bg-white cursor-pointer"
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                >
                  <option value="active">✅ ACTIVE (Chalu)</option>
                  <option value="inactive">❌ INACTIVE (Band)</option>
                </select>
              </div>
            </div>

            {/* Image Upload Area */}
            <div>
              <label className="block text-sm font-bold text-slate-700 uppercase mb-2">Upload Image</label>
              <div className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50 hover:bg-slate-100 transition-all cursor-pointer relative">
                <input
                  type="file"
                  id="category-img"
                  className="absolute inset-0 opacity-0 cursor-pointer"
                  onChange={(e) => {
                    const file = e.target.files[0];
                    if (file) {
                      setForm({ ...form, image: file });
                      setPreview(URL.createObjectURL(file));
                    }
                  }}
                />

                {preview ? (
                  <div className="text-center">
                    <img src={preview} className="w-32 h-32 rounded-xl object-cover shadow-md border-4 border-white mx-auto" />
                    <p className="mt-2 text-blue-600 font-bold text-sm">Change Image</p>
                  </div>
                ) : (
                  <div className="text-center text-slate-400">
                    <FontAwesomeIcon icon={faCloudUploadAlt} className="text-4xl mb-2" />
                    <p className="font-bold">Click to Upload Photo</p>
                    <p className="text-xs">JPG, PNG format (Max 2MB)</p>
                  </div>
                )}
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-6 border-t border-slate-100">
              <button
                disabled={loading}
                className={`
                  w-full py-4 rounded-xl font-black text-lg transition-all flex items-center justify-center gap-3 shadow-lg
                  ${loading ? "bg-slate-300 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700 text-white shadow-blue-200 active:scale-95"}
                `}
              >
                <FontAwesomeIcon icon={faPlusCircle} />
                {loading ? "SAVING DATA..." : "SAVE CATEGORY"}
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
}