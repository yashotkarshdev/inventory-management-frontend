// "use client";

// import { useEffect, useState } from "react";
// import { useParams, useRouter } from "next/navigation";
// import API from "@/lib/api";

// export default function EditCategory() {
//   const { id } = useParams();
//   const router = useRouter();

//   const [form, setForm] = useState({
//     name: "",
//     description: "",
//     status: "active",
//     image: null,
//   });

//   const [preview, setPreview] = useState(null);

//   // 🔥 FETCH DATA
//   useEffect(() => {
//     const fetchCategory = async () => {
//       const res = await API.get("/categories");
//       const cat = res.data.find((c) => c._id === id);

//       if (cat) {
//         setForm(cat);
//         setPreview(cat.image);
//       }
//     };

//     fetchCategory();
//   }, [id]);

//   // 🔥 UPDATE
//   const submit = async (e) => {
//     e.preventDefault();

//     const data = new FormData();
//     data.append("name", form.name);
//     data.append("description", form.description);
//     data.append("status", form.status);

//     if (form.image instanceof File) {
//       data.append("image", form.image);
//     }

//     await API.put(`/categories/${id}`, data);

//     router.push("/categories");
//   };

//   return (
//     <div className="p-8 bg-gray-100 min-h-screen flex justify-center">
//       <div className="bg-white w-full max-w-3xl p-6 rounded-xl shadow">

//         <h2 className="text-xl font-semibold mb-6">Edit Category</h2>

//         <form onSubmit={submit} className="space-y-5">

//           <input
//             value={form.name}
//             className="w-full border p-2 rounded"
//             onChange={(e) =>
//               setForm({ ...form, name: e.target.value })
//             }
//           />

//           <textarea
//             value={form.description}
//             className="w-full border p-2 rounded"
//             onChange={(e) =>
//               setForm({ ...form, description: e.target.value })
//             }
//           />

//           <select
//             value={form.status}
//             className="w-full border p-2 rounded"
//             onChange={(e) =>
//               setForm({ ...form, status: e.target.value })
//             }
//           >
//             <option value="active">Active</option>
//             <option value="inactive">Inactive</option>
//           </select>

//           <input
//             type="file"
//             onChange={(e) => {
//               const file = e.target.files[0];
//               setForm({ ...form, image: file });
//               setPreview(URL.createObjectURL(file));
//             }}
//           />

//           {preview && (
//             <img src={preview} className="w-20 h-20 rounded" />
//           )}

//           <div className="flex justify-end">
//             <button className="bg-cyan-500 text-white px-5 py-2 rounded">
//               Update
//             </button>
//           </div>

//         </form>
//       </div>
//     </div>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import API from "@/lib/api";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faSave, faImage, faCheckCircle, faPercent } from "@fortawesome/free-solid-svg-icons";
import useAuth from "@/hooks/useAuth";

export default function EditCategory() {
    useAuth(["admin"]);
  const { id } = useParams();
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

  // 🔥 FETCH DATA (Logic remains identical)
  useEffect(() => {
    const fetchCategory = async () => {
      try {
        const res = await API.get("/categories");
        const cat = res.data.find((c) => c._id === id);

        if (cat) {
          setForm(cat);
          setPreview(cat.image);
        }
      } catch (error) {
        console.error("Error fetching category:", error);
      }
    };

    fetchCategory();
  }, [id]);

  // 🔥 UPDATE
  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const data = new FormData();
    data.append("name", form.name);
    data.append("description", form.description);
    data.append("gst", form.gst || 0);
    data.append("status", form.status);

    if (form.image instanceof File) {
      data.append("image", form.image);
    }

    try {
      await API.put(`/categories/${id}`, data);
      router.push("/categories");
    } catch (error) {
      alert("Update failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 md:p-10 bg-gray-50 min-h-screen">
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
          <div className="p-6 border-b border-slate-100 bg-slate-50">
            <h2 className="text-2xl font-black text-slate-900">Edit Category</h2>
            <p className="text-slate-500 text-sm">Update the details below for this category.</p>
          </div>

          <form onSubmit={submit} className="p-8 space-y-6">
            
            {/* Category Name */}
            <div>
              <label className="block text-sm font-bold text-slate-700 uppercase mb-2">Category Name</label>
              <input
                value={form.name}
                placeholder="e.g. Electronics"
                className="w-full border-2 border-slate-100 p-4 rounded-xl focus:border-blue-500 focus:outline-none transition-all text-lg font-medium"
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-bold text-slate-700 uppercase mb-2">Description</label>
              <textarea
                value={form.description}
                placeholder="Briefly explain what's in this category..."
                rows="3"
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
            <div>
              <label className="block text-sm font-bold text-slate-700 uppercase mb-2">Availability Status</label>
              <select
                value={form.status}
                className="w-full border-2 border-slate-100 p-4 rounded-xl focus:border-blue-500 focus:outline-none transition-all text-lg font-bold bg-white cursor-pointer"
                onChange={(e) => setForm({ ...form, status: e.target.value })}
              >
                <option value="active" className="text-green-600">✅ Active (Show in Store)</option>
                <option value="inactive" className="text-red-600">❌ Inactive (Hide from Store)</option>
              </select>
            </div>

            {/* Image Upload Area */}
            <div>
              <label className="block text-sm font-bold text-slate-700 uppercase mb-2">Category Image</label>
              <div className="flex flex-col sm:flex-row items-center gap-6 p-4 border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50">
                {preview ? (
                  <div className="relative group">
                    <img src={preview} className="w-32 h-32 rounded-xl object-cover border-4 border-white shadow-md" />
                    <div className="absolute inset-0 bg-black/40 rounded-xl opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all">
                      <FontAwesomeIcon icon={faCheckCircle} className="text-white text-2xl" />
                    </div>
                  </div>
                ) : (
                  <div className="w-32 h-32 rounded-xl bg-slate-200 flex flex-col items-center justify-center text-slate-400">
                    <FontAwesomeIcon icon={faImage} className="text-3xl" />
                    <span className="text-[10px] mt-2 font-bold uppercase">No Image</span>
                  </div>
                )}
                
                <div className="flex-1 text-center sm:text-left">
                  <input
                    type="file"
                    id="file-upload"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files[0];
                      if (file) {
                        setForm({ ...form, image: file });
                        setPreview(URL.createObjectURL(file));
                      }
                    }}
                  />
                  <label 
                    htmlFor="file-upload" 
                    className="cursor-pointer bg-white border-2 border-blue-600 text-blue-600 px-6 py-2 rounded-lg font-bold hover:bg-blue-600 hover:text-white transition-all inline-block"
                  >
                    Choose New Photo
                  </label>
                  <p className="text-xs text-slate-400 mt-2 font-medium italic">Max size: 2MB. Format: JPG, PNG.</p>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-6 border-t border-slate-100 flex justify-end">
              <button 
                disabled={loading}
                className={`
                  w-full sm:w-auto px-10 py-4 rounded-xl font-black text-lg transition-all flex items-center justify-center gap-3 shadow-lg
                  ${loading ? "bg-slate-300 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700 text-white shadow-blue-200 active:scale-95"}
                `}
              >
                <FontAwesomeIcon icon={faSave} />
                {loading ? "SAVING..." : "UPDATE CATEGORY"}
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
}