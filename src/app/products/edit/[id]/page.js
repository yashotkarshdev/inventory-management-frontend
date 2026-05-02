// "use client";

// import { useEffect, useState } from "react";
// import { useParams, useRouter } from "next/navigation";
// import API from "@/lib/api";

// export default function EditProduct() {
//   const { id } = useParams();
//   const router = useRouter();

//   const [categories, setCategories] = useState([]);
//   const [preview, setPreview] = useState(null);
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

//   useEffect(() => {
//     const fetchData = async () => {
//       const [productRes, categoryRes] = await Promise.all([
//         API.get(`/products/${id}`),
//         API.get("/categories"),
//       ]);

//       const p = productRes.data;

//       setForm({
//         name: p.name || "",
//         category: p.category?._id || "",
//         price: p.price || "",
//         brand: p.brand || "",
//         description: p.description || "",
//         status: p.status || "active",
//         image: null,
//       });

//       setPreview(p.image);
//       setCategories(categoryRes.data);
//     };

//     if (id) fetchData();
//   }, [id]);

//   const submit = async (e) => {
//     e.preventDefault();

//     try {
//       setLoading(true);

//       const data = new FormData();

//       Object.entries(form).forEach(([key, value]) => {
//         if (value !== null && value !== undefined) {
//           data.append(key, value);
//         }
//       });

//       await API.put(`/products/${id}`, data);

//       router.push("/products");
//     } catch (err) {
//       alert(err.response?.data?.message || "Update failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="p-8 bg-gray-100 min-h-screen flex justify-center">
//       <div className="bg-white w-full max-w-3xl p-6 rounded-xl shadow">

//         <h2 className="text-xl font-semibold mb-6">Edit Product</h2>

//         <form onSubmit={submit} className="space-y-5">

//           <input
//             value={form.name}
//             className="border p-2 w-full"
//             onChange={(e) => setForm({ ...form, name: e.target.value })}
//           />

//           <select
//             value={form.category}
//             className="border p-2 w-full"
//             onChange={(e) => setForm({ ...form, category: e.target.value })}
//           >
//             <option value="">Select Category</option>
//             {categories.map(c => (
//               <option key={c._id} value={c._id}>
//                 {c.name}
//               </option>
//             ))}
//           </select>

//           <input
//             value={form.price}
//             className="border p-2 w-full"
//             onChange={(e) => setForm({ ...form, price: e.target.value })}
//           />

//           <input
//             value={form.brand}
//             className="border p-2 w-full"
//             onChange={(e) => setForm({ ...form, brand: e.target.value })}
//           />

//           <textarea
//             value={form.description}
//             className="border p-2 w-full"
//             onChange={(e) => setForm({ ...form, description: e.target.value })}
//           />

//           <select
//             value={form.status}
//             className="border p-2 w-full"
//             onChange={(e) => setForm({ ...form, status: e.target.value })}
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

//           {preview && <img src={preview} className="w-24 h-24 rounded" />}

//           <button className="bg-cyan-500 text-white px-5 py-2">
//             {loading ? "Updating..." : "Update"}
//           </button>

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
import { faArrowLeft, faSave, faImage, faTags, faBoxes, faIndianRupeeSign } from "@fortawesome/free-solid-svg-icons";
import useAuth from "@/hooks/useAuth";

export default function EditProduct() {
    useAuth(["admin"]);
    const { id } = useParams();
    const router = useRouter();

    const [categories, setCategories] = useState([]);
    const [preview, setPreview] = useState(null);
    const [loading, setLoading] = useState(false);

    const [form, setForm] = useState({
        name: "",
        category: "",
        price: "",
        gst: 0,
        brand: "",
        description: "",
        status: "active",
        image: null,
    });

    // 🔥 FETCH DATA (Logic untouched)
    useEffect(() => {
        const fetchData = async () => {
            try {
                const [productRes, categoryRes] = await Promise.all([
                    API.get(`/products/${id}`),
                    API.get("/categories"),
                ]);

                const p = productRes.data;

                setForm({
                    name: p.name || "",
                    category: p.category?._id || "",
                    price: p.price || "",
                    gst: p.gst || 0, // 🔥 IMPORTANT
                    brand: p.brand || "",
                    description: p.description || "",
                    status: p.status || "active",
                    image: null,
                });

                setPreview(p.image);
                setCategories(categoryRes.data);
            } catch (error) {
                console.error("Data fetch failed", error);
            }
        };

        if (id) fetchData();
    }, [id]);

    // 🔥 UPDATE (Logic untouched)
    const submit = async (e) => {
        e.preventDefault();
        try {
            setLoading(true);
            const data = new FormData();
            Object.entries(form).forEach(([key, value]) => {
                if (value !== null && value !== undefined) {
                    data.append(key, value);
                }
            });

            await API.put(`/products/${id}`, data);
            router.push("/products");
        } catch (err) {
            alert(err.response?.data?.message || "Update failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-4 md:p-10 bg-gray-50 min-h-screen">
            <div className="max-w-4xl mx-auto">

                {/* Navigation */}
                <button
                    onClick={() => router.back()}
                    className="mb-6 flex items-center gap-2 text-slate-500 hover:text-slate-900 font-bold transition-all"
                >
                    <FontAwesomeIcon icon={faArrowLeft} />
                    Back to Products
                </button>

                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                    <div className="p-6 border-b border-slate-100 bg-slate-50">
                        <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Edit Product Details</h2>
                        <p className="text-slate-500 text-sm">Update inventory information for this item.</p>
                    </div>

                    <form onSubmit={submit} className="p-8 space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                            {/* Product Name */}
                            <div className="md:col-span-2">
                                <label className="block text-xs font-black text-slate-400 uppercase mb-2 tracking-widest">Product Title</label>
                                <input
                                    value={form.name}
                                    placeholder="Enter Product Name"
                                    className="w-full border-2 border-slate-100 p-4 rounded-xl focus:border-blue-500 focus:outline-none transition-all text-lg font-medium"
                                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                                    required
                                />
                            </div>

                            {/* Category Select */}
                            {/* <div>
                                <label className="block text-xs font-black text-slate-400 uppercase mb-2 tracking-widest">Category</label>
                                <div className="relative">
                                    <select
                                        value={form.category}
                                        className="w-full border-2 border-slate-100 p-4 rounded-xl focus:border-blue-500 focus:outline-none appearance-none bg-white font-bold"
                                        onChange={(e) => setForm({ ...form, category: e.target.value })}
                                    >
                                        <option value="">Select Category</option>
                                        {categories.map(c => (
                                            <option key={c._id} value={c._id}>{c.name}</option>
                                        ))}
                                    </select>
                                    <FontAwesomeIcon icon={faTags} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 pointer-events-none" />
                                </div>
                            </div> */}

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
                                <label className="block text-xs font-black text-slate-400 uppercase mb-2 tracking-widest">Availability Status</label>
                                <select
                                    value={form.status}
                                    className="w-full border-2 border-slate-100 p-4 rounded-xl focus:border-blue-500 focus:outline-none font-bold bg-white"
                                    onChange={(e) => setForm({ ...form, status: e.target.value })}
                                >
                                    <option value="active">✅ ACTIVE (Available)</option>
                                    <option value="inactive">❌ INACTIVE (Hidden)</option>
                                </select>
                            </div>

                            {/* Price Input Section */}
                            <div className="relative">
                                <label className="block text-xs font-black text-slate-400 uppercase mb-2 tracking-widest">Product Price</label>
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
                                <FontAwesomeIcon icon={faIndianRupeeSign} className="absolute left-5 top-[65%] -translate-y-1/2 text-slate-400" />
                            </div>

                            {/* Gst Input Section */}
                            <div className="relative">
                                <label className="block text-xs font-black text-slate-400 uppercase mb-2 tracking-widest">GST (%)</label>
                                <input
                                    type="number"
                                    min="0"
                                    max="100"
                                    value={form.gst}
                                    placeholder="0"
                                    className="w-full border-2 border-slate-100 p-4 pl-12 rounded-2xl focus:border-blue-600 focus:outline-none text-xl font-black text-blue-600 shadow-sm"
                                    onChange={(e) => {
                                        const val = e.target.value;
                                        // 0-100 ke beech values allow karne ke liye logic:
                                        setForm({ ...form, gst: val < 0 ? 0 : val > 100 ? 100 : val });
                                    }}
                                />
                                <span className="absolute left-5 top-[65%] -translate-y-1/2 text-slate-400">%</span>
                            </div>

                            {/* Brand */}
                            <div>
                                <label className="block text-xs font-black text-slate-400 uppercase mb-2 tracking-widest">Brand Name</label>
                                <input
                                    value={form.brand}
                                    placeholder="e.g. Nike, Apple"
                                    className="w-full border-2 border-slate-100 p-4 rounded-xl focus:border-blue-500 focus:outline-none text-lg font-medium"
                                    onChange={(e) => setForm({ ...form, brand: e.target.value })}
                                />
                            </div>
                        </div>

                        {/* Description */}
                        <div>
                            <label className="block text-xs font-black text-slate-400 uppercase mb-2 tracking-widest">Product Description</label>
                            <textarea
                                value={form.description}
                                rows="3"
                                className="w-full border-2 border-slate-100 p-4 rounded-xl focus:border-blue-500 focus:outline-none text-lg font-medium"
                                onChange={(e) => setForm({ ...form, description: e.target.value })}
                            />
                        </div>

                        {/* Image Section */}
                        <div className="pt-4">
                            <label className="block text-xs font-black text-slate-400 uppercase mb-4 tracking-widest">Product Image</label>
                            <div className="flex flex-col sm:flex-row items-center gap-8 p-6 border-2 border-dashed border-slate-100 rounded-2xl bg-slate-50/50">
                                <div className="relative group shrink-0">
                                    {preview ? (
                                        <img src={preview} className="w-40 h-40 rounded-xl object-cover border-4 border-white shadow-xl" />
                                    ) : (
                                        <div className="w-40 h-40 bg-slate-200 rounded-xl flex items-center justify-center text-slate-400">
                                            <FontAwesomeIcon icon={faImage} size="3x" />
                                        </div>
                                    )}
                                </div>

                                <div className="flex-1 space-y-3">
                                    <p className="text-sm text-slate-600 font-medium">Change the product display image.</p>
                                    <input
                                        type="file"
                                        id="product-img"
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
                                        htmlFor="product-img"
                                        className="cursor-pointer bg-white border-2 border-slate-200 px-6 py-3 rounded-xl font-bold text-slate-700 hover:border-blue-600 hover:text-blue-600 transition-all inline-block shadow-sm"
                                    >
                                        Select New File
                                    </label>
                                </div>
                            </div>
                        </div>

                        {/* Action Button */}
                        <div className="pt-8 border-t border-slate-100">
                            <button
                                disabled={loading}
                                className={`
                  w-full py-5 rounded-2xl font-black text-xl transition-all flex items-center justify-center gap-4 shadow-xl
                  ${loading ? "bg-slate-300 cursor-not-allowed text-slate-500" : "bg-blue-600 hover:bg-blue-700 text-white shadow-blue-200 active:scale-95"}
                `}
                            >
                                <FontAwesomeIcon icon={faSave} />
                                {loading ? "UPDATING SYSTEM..." : "UPDATE PRODUCT"}
                            </button>
                        </div>

                    </form>
                </div>
            </div>
        </div>
    );
}