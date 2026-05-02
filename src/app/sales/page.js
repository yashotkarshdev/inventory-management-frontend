// "use client";

// import { useEffect, useState } from "react";
// import API from "@/lib/api";

// export default function SalesPage() {
//   const [products, setProducts] = useState([]);
//   const [cart, setCart] = useState([]);
//   const [loading, setLoading] = useState(false);

//   useEffect(() => {
//     fetchProducts();
//   }, []);

//   const fetchProducts = async () => {
//     const res = await API.get("/products");
//     setProducts(res.data);
//   };

//   // ADD TO CART
//   const addToCart = (p) => {
//     const exist = cart.find(i => i.product === p._id);

//     if (exist) {
//       setCart(cart.map(i =>
//         i.product === p._id
//           ? { ...i, quantity: i.quantity + 1 }
//           : i
//       ));
//     } else {
//       setCart([
//         ...cart,
//         {
//           product: p._id,
//           name: p.name,
//           price: p.price,
//           quantity: 1,
//         }
//       ]);
//     }
//   };

//   // UPDATE QTY
//   const updateQty = (id, qty) => {
//     if (qty < 1) return;

//     setCart(cart.map(i =>
//       i.product === id ? { ...i, quantity: Number(qty) } : i
//     ));
//   };

//   // REMOVE
//   const removeItem = (id) => {
//     setCart(cart.filter(i => i.product !== id));
//   };

//   // TOTAL
//   const total = cart.reduce(
//     (sum, i) => sum + i.price * i.quantity,
//     0
//   );

//   // CHECKOUT
//   const checkout = async () => {
//     if (cart.length === 0) return alert("Cart empty");

//     try {
//       setLoading(true);

//       await API.post("/sales", { items: cart });

//       alert("Bill Generated ✅");

//       setCart([]);

//       fetchProducts(); // 🔥 stock refresh

//     } catch (err) {
//       alert(err.response?.data?.message || "Error");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="p-6 bg-gray-50 min-h-screen grid grid-cols-2 gap-6">

//       {/* PRODUCTS */}
//       <div className="bg-white rounded-xl shadow p-4">
//         <h2 className="text-xl font-bold mb-4">Products</h2>

//         {products.map(p => (
//           <div key={p._id} className="flex justify-between border-b py-3">

//             <div>
//               <p className="font-medium">{p.name}</p>
//               <p className="text-sm text-gray-500">
//                 ₹ {p.price} | Stock: {p.quantity}
//               </p>
//             </div>

//             <button
//               onClick={() => addToCart(p)}
//               disabled={p.quantity === 0}
//               className={`px-3 py-1 rounded text-white ${
//                 p.quantity === 0
//                   ? "bg-gray-400"
//                   : "bg-cyan-500 hover:bg-cyan-600"
//               }`}
//             >
//               Add
//             </button>

//           </div>
//         ))}
//       </div>

//       {/* CART */}
//       <div className="bg-white rounded-xl shadow p-4">
//         <h2 className="text-xl font-bold mb-4">Cart</h2>

//         {cart.length === 0 && (
//           <p className="text-gray-400">No items</p>
//         )}

//         {cart.map(item => (
//           <div key={item.product} className="flex justify-between mb-3">

//             <div>
//               <p>{item.name}</p>
//               <p className="text-sm text-gray-500">
//                 ₹ {item.price}
//               </p>
//             </div>

//             <input
//               type="number"
//               value={item.quantity}
//               min="1"
//               onChange={(e) => updateQty(item.product, e.target.value)}
//               className="w-16 border px-2 rounded"
//             />

//             <button
//               onClick={() => removeItem(item.product)}
//               className="text-red-500 font-bold"
//             >
//               X
//             </button>

//           </div>
//         ))}

//         <div className="mt-4 text-lg font-bold">
//           Total: ₹ {total}
//         </div>

//         <button
//           onClick={checkout}
//           disabled={loading}
//           className="mt-4 w-full bg-green-500 hover:bg-green-600 text-white py-2 rounded font-bold"
//         >
//           {loading ? "Processing..." : "Generate Bill"}
//         </button>
//       </div>
//     </div>
//   );
// }

// "use client";

// import { useEffect, useState } from "react";
// import API from "@/lib/api";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { faPlus, faTrash, faReceipt, faSearch, faShoppingBag } from "@fortawesome/free-solid-svg-icons";

// export default function SalesPage() {
//   const [products, setProducts] = useState([]);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [cart, setCart] = useState([]);
//   const [loading, setLoading] = useState(false);

//   useEffect(() => {
//     fetchProducts();
//   }, []);

//   const fetchProducts = async () => {
//     const res = await API.get("/products");
//     setProducts(res.data);
//   };

//   // Filtered Products for Search
//   const filteredProducts = products.filter(p => 
//     p.name.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   const addToCart = (p) => {
//     const exist = cart.find(i => i.product === p._id);

//     // Stock Validation
//     if (exist && exist.quantity >= p.quantity) {
//       return alert("Out of stock!");
//     }

//     if (exist) {
//       setCart(cart.map(i =>
//         i.product === p._id ? { ...i, quantity: i.quantity + 1 } : i
//       ));
//     } else {
//       setCart([...cart, { product: p._id, name: p.name, price: p.price, quantity: 1 }]);
//     }
//   };

//   const updateQty = (id, qty, maxStock) => {
//     const val = Number(qty);
//     if (val < 1) return;
//     if (val > maxStock) return alert(`Only ${maxStock} items available`);

//     setCart(cart.map(i => i.product === id ? { ...i, quantity: val } : i));
//   };

//   const removeItem = (id) => setCart(cart.filter(i => i.product !== id));

//   const total = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);

//   const checkout = async () => {
//     if (cart.length === 0) return;
//     try {
//       setLoading(true);
//       await API.post("/sales", { items: cart });
//       alert("Bill Generated Successfully! ✅");
//       setCart([]);
//       fetchProducts(); 
//     } catch (err) {
//       alert(err.response?.data?.message || "Checkout Failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="p-4 lg:p-8 bg-[#f8fafc] min-h-screen grid grid-cols-1 lg:grid-cols-12 gap-8">

//       {/* LEFT: PRODUCT SELECTION (Col 7) */}
//       <div className="lg:col-span-7 flex flex-col gap-6">
//         <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
//           <h1 className="text-3xl font-black italic tracking-tighter uppercase text-gray-900">
//             Create <span className="text-blue-600">Sale</span>
//           </h1>
//           <div className="relative group w-full md:w-72">
//             <FontAwesomeIcon icon={faSearch} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
//             <input 
//               type="text" 
//               placeholder="Search products..." 
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//               className="w-full pl-12 pr-4 py-3 bg-white border border-gray-100 rounded-2xl shadow-sm focus:outline-none focus:ring-4 focus:ring-blue-500/10 font-bold text-sm"
//             />
//           </div>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4 overflow-y-auto max-h-[70vh] pr-2">
//           {filteredProducts.map(p => (
//             <div key={p._id} className="bg-white p-5 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-blue-500/5 transition-all group">
//               <div className="flex justify-between items-start mb-4">
//                 <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all">
//                   <FontAwesomeIcon icon={faShoppingBag} />
//                 </div>
//                 <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest ${p.quantity > 0 ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
//                   Stock: {p.quantity}
//                 </span>
//               </div>
//               <h3 className="font-black text-gray-800 italic uppercase tracking-tighter">{p.name}</h3>
//               <div className="mt-4 flex items-center justify-between">
//                 <span className="text-xl font-black text-gray-900 italic">₹{p.price}</span>
//                 <button
//                   onClick={() => addToCart(p)}
//                   disabled={p.quantity === 0}
//                   className="bg-black text-white px-6 py-2.5 rounded-xl font-black text-[10px] uppercase tracking-[0.2em] hover:bg-blue-600 disabled:bg-gray-200 transition-all active:scale-95"
//                 >
//                   <FontAwesomeIcon icon={faPlus} className="mr-2" /> Add
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* RIGHT: CART / BILLING (Col 5) */}
//       <div className="lg:col-span-5">
//         <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-2xl p-8 sticky top-8 flex flex-col h-[85vh]">
//           <h2 className="text-xl font-black italic tracking-tighter uppercase mb-6 flex items-center gap-3">
//             <div className="w-2 h-6 bg-blue-600 rounded-full"></div> Current Cart
//           </h2>

//           <div className="flex-1 overflow-y-auto space-y-4 pr-2">
//             {cart.length === 0 ? (
//               <div className="h-full flex flex-col items-center justify-center text-gray-300 gap-4 opacity-50">
//                 <FontAwesomeIcon icon={faReceipt} className="text-6xl" />
//                 <p className="font-black uppercase tracking-[0.3em] text-xs">Cart is empty</p>
//               </div>
//             ) : (
//               cart.map(item => (
//                 <div key={item.product} className="flex items-center justify-between bg-gray-50/50 p-4 rounded-2xl border border-gray-100">
//                   <div className="flex-1">
//                     <p className="font-black text-gray-800 text-sm italic uppercase leading-none">{item.name}</p>
//                     <p className="text-[10px] font-bold text-blue-600 mt-1">₹{item.price} each</p>
//                   </div>
//                   <div className="flex items-center gap-4">
//                     <input
//                       type="number"
//                       value={item.quantity}
//                       onChange={(e) => updateQty(item.product, e.target.value, products.find(p => p._id === item.product)?.quantity)}
//                       className="w-14 bg-white border border-gray-200 rounded-lg py-1 px-2 text-center font-black text-xs focus:ring-2 focus:ring-blue-500/20"
//                     />
//                     <button onClick={() => removeItem(item.product)} className="text-gray-300 hover:text-red-500 transition-colors">
//                       <FontAwesomeIcon icon={faTrash} />
//                     </button>
//                   </div>
//                 </div>
//               ))
//             )}
//           </div>

//           <div className="mt-8 pt-8 border-t-2 border-dashed border-gray-100">
//             <div className="flex justify-between items-end mb-6">
//               <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em]">Payable Amount</span>
//               <span className="text-3xl font-black text-gray-900 italic tracking-tighter">₹{total}</span>
//             </div>
//             <button
//               onClick={checkout}
//               disabled={loading || cart.length === 0}
//               className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black uppercase tracking-[0.3em] text-xs shadow-xl shadow-blue-600/20 hover:bg-black transition-all active:scale-[0.98] disabled:bg-gray-100 disabled:text-gray-400 disabled:shadow-none"
//             >
//               {loading ? "Processing..." : "Generate & Print Bill"}
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// "use client";

// import { useEffect, useState } from "react";
// import API from "@/lib/api";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import {
//     faPlus, faTrash, faReceipt, faSearch,
//     faShoppingBag, faCheckCircle, faSpinner
// } from "@fortawesome/free-solid-svg-icons";
// import useAuth from "@/hooks/useAuth";

// export default function SalesPage() {
//     useAuth(["admin", "sales"]);
//     const [products, setProducts] = useState([]);
//     const [searchTerm, setSearchTerm] = useState("");
//     const [cart, setCart] = useState([]);
//     const [loading, setLoading] = useState(false);
//     const [selectedCategory, setSelectedCategory] = useState("All");
//     const categories = [
//         "All",
//         ...new Set(
//             products
//                 .map(p => p.category?.name) // 👈 IMPORTANT FIX
//                 .filter(Boolean)
//         )
//     ];

//     useEffect(() => {
//         fetchProducts();
//     }, []);

//     const fetchProducts = async () => {
//         try {
//             const res = await API.get("/products");
//             setProducts(res.data);
//         } catch (err) {
//             console.error("Failed to fetch products", err);
//         }
//     };

//     //   const filteredProducts = products.filter(p => 
//     //     p.name.toLowerCase().includes(searchTerm.toLowerCase())
//     //   );

//     const filteredProducts = products.filter(p => {
//         const matchSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
//         const matchCategory =
//             selectedCategory === "All" || p.category?.name === selectedCategory;

//         return matchSearch && matchCategory;
//     });

//     const addToCart = (p) => {
//         const exist = cart.find(i => i.product === p._id);

//         // Stock Validation: Product bacha hai ya nahi
//         if (p.quantity <= 0) return alert("Product out of stock!");
//         if (exist && exist.quantity >= p.quantity) return alert("Limit reached based on available stock!");

//         if (exist) {
//             setCart(cart.map(i =>
//                 i.product === p._id ? { ...i, quantity: i.quantity + 1 } : i
//             ));
//         } else {
//             setCart([...cart, {
//                 product: p._id,
//                 name: p.name,
//                 price: p.price,
//                 quantity: 1
//             }]);
//         }
//     };

//     const updateQty = (id, qty, maxStock) => {
//         const val = parseInt(qty);
//         if (isNaN(val) || val < 1) return;
//         if (val > maxStock) return alert(`Humaare paas sirf ${maxStock} items hain.`);

//         setCart(cart.map(i => i.product === id ? { ...i, quantity: val } : i));
//     };

//     const removeItem = (id) => setCart(cart.filter(i => i.product !== id));

//     const total = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);

//     const checkout = async () => {
//         if (cart.length === 0) return;
//         try {
//             setLoading(true);
//             // Backend ko items array bhej rahe hain
//             await API.post("/sales", {
//                 items: cart,
//                 totalAmount: total // Optional: Backend total calculate kare toh best hai
//             });

//             alert("Bill Generated! Printing mode on... ✅");
//             setCart([]);
//             fetchProducts(); // Refresh stock
//         } catch (err) {
//             alert(err.response?.data?.message || "Checkout Failed. Please try again.");
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <div className="lg:p-8 bg-[#f8fafc] min-h-screen grid grid-cols-1 lg:grid-cols-12 gap-8 font-sans">

//             {/* LEFT: PRODUCT GRID */}
//             <div className="lg:col-span-7 flex flex-col gap-6">
//                 <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
//                     <div>
//                         <h1 className="text-4xl font-black italic tracking-tighter uppercase text-slate-900">
//                             New <span className="text-blue-600">Sale</span>
//                         </h1>
//                         <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">POS Terminal v2.1</p>
//                     </div>

//                     <div className="relative w-full md:w-80">
//                         <FontAwesomeIcon icon={faSearch} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" />
//                         <input
//                             type="text"
//                             placeholder="Quick search products..."
//                             value={searchTerm}
//                             onChange={(e) => setSearchTerm(e.target.value)}
//                             className="w-full pl-12 pr-4 py-4 bg-white border-none rounded-2xl shadow-sm focus:ring-4 focus:ring-blue-500/10 font-bold text-sm"
//                         />
//                     </div>
//                     <div className="relative w-full md:w-60">
//                         <select
//                             value={selectedCategory}
//                             onChange={(e) => setSelectedCategory(e.target.value)}
//                             className="w-full px-4 py-4 bg-white rounded-2xl shadow-sm font-bold text-sm border-none focus:ring-4 focus:ring-blue-500/10"
//                         >
//                             {categories.map(cat => (
//                                 <option key={cat} value={cat}>
//                                     {cat}
//                                 </option>
//                             ))}
//                         </select>
//                     </div>
//                 </div>

//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 overflow-y-auto max-h-[72vh] pr-2 custom-scrollbar">
//                     {filteredProducts.map(p => (
//                         <div key={p._id} className="bg-white p-6 rounded-[2.5rem] border border-gray-50 shadow-sm hover:shadow-2xl hover:shadow-blue-500/10 transition-all group">
//                             <div className="flex justify-between items-start mb-6">
//                                 <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-inner">
//                                     <FontAwesomeIcon icon={faShoppingBag} />
//                                 </div>
//                                 <span className={`text-[9px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest ${p.quantity > 5 ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600 animate-pulse'}`}>
//                                     {p.quantity} In Stock
//                                 </span>
//                             </div>
//                             <h3 className="font-black text-slate-800 italic uppercase tracking-tighter text-lg leading-tight mb-1">{p.name}</h3>
//                             <p className="text-[10px] text-slate-400 font-bold mb-4">PRICE PER UNIT</p>

//                             <div className="flex items-center justify-between border-t border-gray-50 pt-4">
//                                 <span className="text-2xl font-black text-slate-900 italic">₹{p.price}</span>
//                                 <button
//                                     onClick={() => addToCart(p)}
//                                     disabled={p.quantity === 0}
//                                     className="bg-slate-900 text-white w-12 h-12 rounded-2xl flex items-center justify-center hover:bg-blue-600 disabled:bg-slate-100 disabled:text-slate-300 transition-all active:scale-90 shadow-lg shadow-slate-200"
//                                 >
//                                     <FontAwesomeIcon icon={faPlus} />
//                                 </button>
//                             </div>
//                         </div>
//                     ))}
//                 </div>
//             </div>

//             {/* RIGHT: CART SYSTEM */}
//             <div className="lg:col-span-5">
//                 <div className="bg-white rounded-[3rem] border border-gray-50 shadow-2xl p-8 sticky top-8 flex flex-col h-[85vh]">
//                     <div className="flex items-center justify-between mb-8">
//                         <h2 className="text-xl font-black italic tracking-tighter uppercase flex items-center gap-3">
//                             Cart Summary
//                         </h2>
//                         <span className="bg-blue-50 text-blue-600 px-4 py-1 rounded-full font-black text-[10px] uppercase">{cart.length} Items</span>
//                     </div>

//                     <div className="flex-1 overflow-y-auto space-y-3 pr-2 custom-scrollbar">
//                         {cart.length === 0 ? (
//                             <div className="h-full flex flex-col items-center justify-center text-slate-200 gap-4 opacity-40">
//                                 <FontAwesomeIcon icon={faReceipt} className="text-7xl" />
//                                 <p className="font-black uppercase tracking-[0.4em] text-[10px]">Add products to start</p>
//                             </div>
//                         ) : (
//                             cart.map(item => (
//                                 <div key={item.product} className="group flex items-center justify-between bg-slate-50/50 hover:bg-white hover:shadow-md p-4 rounded-3xl border border-transparent hover:border-gray-100 transition-all">
//                                     <div className="flex-1">
//                                         <p className="font-black text-slate-800 text-sm italic uppercase leading-none mb-1">{item.name}</p>
//                                         <p className="text-[10px] font-bold text-blue-500 uppercase tracking-tighter">₹{item.price} x {item.quantity}</p>
//                                     </div>
//                                     <div className="flex items-center gap-3">
//                                         <input
//                                             type="number"
//                                             value={item.quantity}
//                                             onChange={(e) => updateQty(item.product, e.target.value, products.find(p => p._id === item.product)?.quantity)}
//                                             className="w-12 bg-white border border-slate-200 rounded-xl py-2 px-1 text-center font-black text-xs focus:ring-4 focus:ring-blue-500/10 outline-none"
//                                         />
//                                         <button onClick={() => removeItem(item.product)} className="w-10 h-10 flex items-center justify-center text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all">
//                                             <FontAwesomeIcon icon={faTrash} />
//                                         </button>
//                                     </div>
//                                 </div>
//                             ))
//                         )}
//                     </div>

//                     <div className="mt-8 pt-8 border-t-2 border-dashed border-slate-100">
//                         <div className="flex justify-between items-center mb-6 px-2">
//                             <div>
//                                 <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Total Payable</p>
//                                 <p className="text-xs font-bold text-green-500">Tax Included (GST 0%)</p>
//                             </div>
//                             <span className="text-4xl font-black text-slate-900 italic tracking-tighter">₹{total.toLocaleString('en-IN')}</span>
//                         </div>
//                         <button
//                             onClick={checkout}
//                             disabled={loading || cart.length === 0}
//                             className="w-full bg-blue-600 text-white py-6 rounded-[2rem] font-black uppercase tracking-[0.3em] text-[11px] shadow-2xl shadow-blue-600/30 hover:bg-black transition-all active:scale-[0.96] flex items-center justify-center gap-3 disabled:bg-slate-100 disabled:text-slate-400 disabled:shadow-none"
//                         >
//                             {loading ? (
//                                 <FontAwesomeIcon icon={faSpinner} className="animate-spin" />
//                             ) : (
//                                 <>
//                                     <FontAwesomeIcon icon={faCheckCircle} />
//                                     Complete Transaction
//                                 </>
//                             )}
//                         </button>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// }

"use client";

import { useEffect, useState } from "react";
import API from "@/lib/api";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPlus, faTrash, faReceipt, faSearch,
  faShoppingBag, faCheckCircle, faSpinner
} from "@fortawesome/free-solid-svg-icons";
import useAuth from "@/hooks/useAuth";

export default function SalesPage() {
  useAuth(["admin", "sales"]);

  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");

  // ✅ SAFE category extraction (handles object)
  const categories = [
    "All",
    ...new Set(
      products.map(p => p.category?.name).filter(Boolean)
    )
  ];

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await API.get("/products");
      setProducts(res.data);
    } catch (err) {
      console.error("Failed to fetch products", err);
    }
  };

  // ✅ Filter logic safe
  const filteredProducts = products.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchCategory =
      selectedCategory === "All" || p.category?.name === selectedCategory;

    return matchSearch && matchCategory;
  });

  const addToCart = (p) => {
    const exist = cart.find(i => i.product === p._id);

    if (p.quantity <= 0) return alert("Product out of stock!");
    if (exist && exist.quantity >= p.quantity)
      return alert("Limit reached based on available stock!");

    if (exist) {
      setCart(cart.map(i =>
        i.product === p._id ? { ...i, quantity: i.quantity + 1 } : i
      ));
    } else {
      // setCart([...cart, {
      //   product: p._id,
      //   name: p.name,
      //   price: p.price,
      //   quantity: 1
      // }]);
      setCart([...cart, {
        product: p._id,
        name: p.name,
        price: p.price,
        gst: p.gst || 0, // 🔥 ADD
        quantity: 1
      }]);
    }
  };

  const updateQty = (id, qty, maxStock) => {
    const val = parseInt(qty);
    if (isNaN(val) || val < 1) return;
    if (val > maxStock)
      return alert(`Humaare paas sirf ${maxStock} items hain.`);

    setCart(cart.map(i =>
      i.product === id ? { ...i, quantity: val } : i
    ));
  };

  const removeItem = (id) =>
    setCart(cart.filter(i => i.product !== id));

  // const total = cart.reduce(
  //   (sum, i) => sum + i.price * i.quantity,
  //   0
  // );
  // const total = cart.reduce((sum, i) => {
  //   const product = products.find(p => p._id === i.product);

  //   const gst = product?.gst || 0;

  //   const base = i.price * i.quantity;
  //   const gstAmount = (base * gst) / 100;

  //   return sum + base + gstAmount;
  // }, 0);
  const summary = cart.reduce(
    (acc, i) => {
      const base = i.price * i.quantity;
      const gstAmount = (base * i.gst) / 100;

      acc.subtotal += base;
      acc.gst += gstAmount;
      acc.total += base + gstAmount;

      return acc;
    },
    { subtotal: 0, gst: 0, total: 0 }
  );

  const checkout = async () => {
    if (cart.length === 0) return;
    try {
      setLoading(true);
      await API.post("/sales", {
        items: cart,
        totalAmount: summary.total
      });

      alert("Bill Generated! Printing mode on... ✅");
      setCart([]);
      fetchProducts();
    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Checkout Failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="lg:p-8 max-w-[1600px] mx-auto bg-[#f8fafc] min-h-screen grid grid-cols-1 lg:grid-cols-12 gap-8 font-sans">

      {/* LEFT */}
      <div className="lg:col-span-7 flex flex-col gap-6">

        {/* HEADER + CONTROLS */}
        <div className="flex flex-col gap-6">

          {/* Heading */}
          <div>
            <h1 className="text-4xl font-black italic tracking-tighter uppercase text-slate-900">
              New <span className="text-blue-600">Sale</span>
            </h1>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">
              POS Terminal v2.1
            </p>
          </div>

          {/* Search + Filter */}
          <div className="flex flex-col md:flex-row gap-4">

            {/* Search */}
            <div className="relative flex-1">
              <FontAwesomeIcon
                icon={faSearch}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300"
              />
              <input
                type="text"
                placeholder="Quick search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-white rounded-2xl shadow-sm focus:ring-4 focus:ring-blue-500/10 font-bold text-sm"
              />
            </div>

            {/* Dropdown */}
            <div className="w-full md:w-64">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-4 bg-white rounded-2xl shadow-sm font-bold text-sm focus:ring-4 focus:ring-blue-500/10"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

          </div>
        </div>

        {/* PRODUCT GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 overflow-y-auto max-h-[72vh] pr-2 custom-scrollbar">
          {filteredProducts.map(p => (
            <div key={p._id} className="bg-white p-5 rounded-[2.2rem] border border-gray-50 shadow-sm hover:shadow-2xl hover:shadow-blue-500/10 transition-all group">

              <div className="flex justify-between items-start mb-6">
                <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-inner">
                  <FontAwesomeIcon icon={faShoppingBag} />
                </div>
                <span className={`text-[9px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest ${p.quantity > 5
                  ? 'bg-green-50 text-green-600'
                  : 'bg-red-50 text-red-600 animate-pulse'
                  }`}>
                  {p.quantity} In Stock
                </span>
              </div>

              <h3 className="font-black text-slate-800 italic uppercase tracking-tighter text-lg mb-1">
                {p.name}
              </h3>

              <p className="text-[10px] text-slate-400 font-bold mb-4">
                PRICE PER UNIT
              </p>

              <div className="flex items-center justify-between border-t border-gray-50 pt-4">
                <span className="text-2xl font-black text-slate-900 italic">
                  ₹{p.price}
                </span>

                <button
                  onClick={() => addToCart(p)}
                  disabled={p.quantity === 0}
                  className="bg-slate-900 text-white w-12 h-12 rounded-2xl flex items-center justify-center hover:bg-blue-600 disabled:bg-slate-100 disabled:text-slate-300 transition-all active:scale-90 shadow-lg shadow-slate-200"
                >
                  <FontAwesomeIcon icon={faPlus} />
                </button>
              </div>

            </div>
          ))}
        </div>
      </div>

      {/* RIGHT CART */}
      <div className="lg:col-span-5">
        <div className="bg-white rounded-[3rem] border border-gray-50 shadow-2xl p-8 sticky top-8 flex flex-col h-[85vh]">

          <div className="flex justify-between mb-8">
            <h2 className="text-xl font-black italic uppercase">
              Cart Summary
            </h2>
            <span className="bg-blue-50 text-blue-600 px-4 py-1 rounded-full text-[10px] font-black">
              {cart.length} Items
            </span>
          </div>

          <div className="flex-1 overflow-y-auto space-y-3 pr-2 custom-scrollbar">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-slate-200 gap-4 opacity-40">
                <FontAwesomeIcon icon={faReceipt} className="text-7xl" />
                <p className="text-[10px] font-black uppercase tracking-[0.4em]">
                  Add products to start
                </p>
              </div>
            ) : (
              cart.map(item => (
                <div key={item.product} className="flex justify-between bg-slate-50/50 p-4 rounded-3xl">

                  <div>
                    <p className="font-black text-sm uppercase">
                      {item.name}
                    </p>
                    <p className="text-xs text-blue-500">
                      ₹{item.price} x {item.quantity}
                    </p>
                    <p className="text-[10px] text-gray-400">
                      GST: {item.gst}%
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      value={item.quantity}
                      onChange={(e) =>
                        updateQty(
                          item.product,
                          e.target.value,
                          products.find(p => p._id === item.product)?.quantity
                        )
                      }
                      className="w-12 text-center border rounded-lg"
                    />
                    <button onClick={() => removeItem(item.product)}>
                      <FontAwesomeIcon icon={faTrash} />
                    </button>
                  </div>

                </div>
              ))
            )}
          </div>

          <div className="mt-6">
            {/* <div className="flex justify-between mb-4">
              <span>Total</span>
              <span className="font-bold">
                ₹{total.toLocaleString("en-IN")}
              </span>
            </div> */}
            <div className="mt-4 space-y-2">

              <div className="flex justify-between text-sm">
                <span>Subtotal</span>
                <span>₹{summary.subtotal.toFixed(2)}</span>
              </div>

              <div className="flex justify-between text-sm text-gray-500">
                <span>GST</span>
                <span>₹{summary.gst.toFixed(2)}</span>
              </div>

              <div className="flex justify-between font-bold text-lg border-t pt-2">
                <span>Total</span>
                <span>₹{summary.total.toFixed(2)}</span>
              </div>

            </div>
            <button
              onClick={checkout}
              disabled={loading || cart.length === 0}
              className="w-full bg-blue-600 text-white py-4 rounded-2xl"
            >
              {loading ? "Processing..." : "Complete Transaction"}
            </button>
          </div>

        </div>
      </div>

    </div>
  );
}