// "use client";

// import Link from "next/link";
// import { usePathname } from "next/navigation";

// export default function Sidebar() {
//   const path = usePathname();

//   const links = [
//     { name: "Dashboard", href: "/" },
//     { name: "Categories", href: "/categories" },
//     { name: "Products", href: "/products" },
//     // { name: "Stock Summary", href: "/stock/summary" },
//     { name: "Stock", href: "/stock" },
//   ];

//   return (
//     <div className="w-64 h-screen bg-black text-white p-5">
//       <h1 className="text-xl font-bold mb-6">Admin Panel</h1>

//       {links.map((link) => {
//         const isActive =
//           link.href === "/"
//             ? path === "/"
//             : path.startsWith(link.href);

//         return (
//           <Link
//             key={link.href}
//             href={link.href}
//             className={`block p-2 mb-2 rounded ${
//               isActive ? "bg-gray-700" : ""
//             }`}
//           >
//             {link.name}
//           </Link>
//         );
//       })}
//     </div>
//   );
// }

// "use client";

// import { useState } from "react";
// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { 
//   faChartPie, 
//   faLayerGroup, 
//   faBoxOpen, 
//   faWarehouse, 
//   faBars, 
//   faTimes 
// } from "@fortawesome/free-solid-svg-icons";

// export default function Sidebar() {
//   const path = usePathname();
//   const [isOpen, setIsOpen] = useState(false); // Mobile menu state

//   const links = [
//     { name: "Dashboard", href: "/", icon: faChartPie },
//     { name: "Categories", href: "/categories", icon: faLayerGroup },
//     { name: "Products", href: "/products", icon: faBoxOpen },
//     { name: "Stock", href: "/stock", icon: faWarehouse },
//   ];

//   const toggleSidebar = () => setIsOpen(!isOpen);

//   return (
//     <>
//       {/* Mobile Header (Sirf mobile par dikhega) */}
//       <div className="lg:hidden flex items-center justify-between bg-[#0f172a] text-white p-4 sticky top-0 z-50 shadow-md">
//         <h1 className="text-lg font-black tracking-tighter">ADMIN PANEL</h1>
//         <button onClick={toggleSidebar} className="p-2 focus:outline-none">
//           <FontAwesomeIcon icon={isOpen ? faTimes : faBars} className="text-xl" />
//         </button>
//       </div>

//       {/* Sidebar Overlay (Mobile par jab sidebar khule toh background dark ho jaye) */}
//       {isOpen && (
//         <div 
//           className="fixed inset-0 bg-black/50 z-40 lg:hidden" 
//           onClick={toggleSidebar}
//         ></div>
//       )}

//       {/* Main Sidebar */}
//       <div className={`
//   fixed lg:static top-0 left-0 h-screen z-50
//   ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
//   w-64 bg-[#000000] text-white p-6 flex flex-col transition-transform duration-200
// `}>
//   {/* Logo */}
//   <div className="mb-10 text-xl font-bold border-b border-gray-800 pb-4 text-blue-500">
//     STORE ADMIN
//   </div>

//   {/* Links */}
//   <nav className="flex-1 space-y-4">
//     {links.map((link) => {
//       const isActive = path === link.href;
//       return (
//         <Link
//           key={link.href}
//           href={link.href}
//           className={`flex items-center gap-4 px-4 py-4 rounded-lg font-bold text-lg ${
//             isActive ? "bg-blue-600 text-white" : "text-gray-400 hover:bg-gray-900"
//           }`}
//         >
//           <FontAwesomeIcon icon={link.icon} className="w-5 h-5" />
//           {link.name}
//         </Link>
//       );
//     })}
//   </nav>
// </div>
//     </>
//   );
// }

// "use client";

// import { useState, useEffect } from "react";
// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { 
//   faChartPie, 
//   faLayerGroup, 
//   faBoxOpen, 
//   faWarehouse, 
//   faBars, 
//   faTimes 
// } from "@fortawesome/free-solid-svg-icons";

// export default function Sidebar() {
//   const path = usePathname();
//   const [isOpen, setIsOpen] = useState(false);
//   const [mounted, setMounted] = useState(false);

//   // 1. Hydration Error Fix: Wait for client-side mount
//   useEffect(() => {
//     setMounted(true);
//   }, []);

//   // 2. Prevent scroll when mobile menu is open
//   useEffect(() => {
//     if (isOpen) {
//       document.body.style.overflow = "hidden";
//     } else {
//       document.body.style.overflow = "auto";
//     }
//   }, [isOpen]);

//   const links = [
//     { name: "Dashboard", href: "/", icon: faChartPie },
//     { name: "Categories", href: "/categories", icon: faLayerGroup },
//     { name: "Products", href: "/products", icon: faBoxOpen },
//     { name: "Sales", href: "/sales", icon: faChartPie },
//     {name:"Sales History", href:"/sales/history", icon:faChartPie},
//     { name: "Stock", href: "/stock", icon: faWarehouse },
//   ];

//   // Server-side rendering ke waqt null return karein mismatch se bachne ke liye
//   if (!mounted) return null;

//   return (
//     <>
//       {/* MOBILE TOP BAR */}
//       <div className="lg:hidden flex items-center justify-between bg-black text-white p-4 sticky top-0 z-[60] border-b border-gray-800 shadow-md w-full">
//         <h1 className="font-black tracking-tighter text-xl italic">
//           IMS <span className="text-blue-500 text-sm">v2</span>
//         </h1>
//         <button 
//           onClick={() => setIsOpen(!isOpen)} 
//           className="p-2 h-10 w-24 border-2 border-blue-600/30 bg-blue-600/10 rounded-xl text-[10px] font-black flex items-center justify-center gap-2 transition-all active:scale-95"
//         >
//           <FontAwesomeIcon icon={isOpen ? faTimes : faBars} className="text-blue-500" />
//           <span>{isOpen ? "CLOSE" : "MENU"}</span>
//         </button>
//       </div>

//       {/* BACKDROP OVERLAY */}
//       {isOpen && (
//         <div 
//           className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[50] lg:hidden"
//           onClick={() => setIsOpen(false)}
//         />
//       )}

//       {/* SIDEBAR CONTAINER */}
//       <div className={`
//         fixed top-0 left-0 h-screen z-[55]
//         bg-black text-white w-72 
//         transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]
//         border-r border-gray-800 shadow-2xl flex flex-col
//         ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
//       `}>

//         {/* LOGO AREA */}
//         <div className="p-8 pb-10 hidden lg:block">
//           <div className="flex items-center gap-3">
//             <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/20">
//                <FontAwesomeIcon icon={faWarehouse} className="text-white text-sm" />
//             </div>
//             <div>
//               <h1 className="text-2xl font-black text-white italic tracking-tighter leading-none">
//                 IMS <span className="text-blue-500">V2</span>
//               </h1>
//               <p className="text-[8px] text-gray-500 font-black uppercase tracking-[0.3em] mt-1">Admin Control</p>
//             </div>
//           </div>
//         </div>

//         {/* Logo for mobile view inside sidebar */}
//         <div className="p-8 lg:hidden">
//             <h1 className="text-xl font-black italic">IMS <span className="text-blue-500 text-xs uppercase not-italic tracking-widest ml-1">Panel</span></h1>
//         </div>

//         {/* NAVIGATION */}
//         <nav className="flex-1 px-4 space-y-2 overflow-y-auto pt-2">
//           {links.map((link) => {
//             // Precise active matching for Dashboard vs Sub-pages
//             const isActive = link.href === "/" ? path === "/" : path.startsWith(link.href);

//             return (
//               <Link
//                 key={link.href}
//                 href={link.href}
//                 onClick={() => setIsOpen(false)}
//                 className={`
//                   group flex items-center gap-4 px-5 py-4 rounded-2xl font-black text-[13px] transition-all duration-200
//                   ${isActive 
//                     ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30 translate-x-1" 
//                     : "text-gray-500 hover:bg-gray-900 hover:text-white"}
//                 `}
//               >
//                 <FontAwesomeIcon 
//                   icon={link.icon} 
//                   className={`w-5 h-5 transition-colors ${isActive ? "text-white" : "text-gray-600 group-hover:text-blue-400"}`} 
//                 />
//                 <span className="uppercase tracking-widest">{link.name}</span>
//               </Link>
//             );
//           })}
//         </nav>

//         {/* SYSTEM STATUS */}
//         <div className="p-6 mt-auto">
//           <div className="p-4 bg-gray-950/50 rounded-2xl border border-gray-900/50 flex items-center gap-4">
//             <div className="relative flex h-3 w-3">
//               <div className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></div>
//               <div className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></div>
//             </div>
//             <div className="flex flex-col">
//                <span className="text-[10px] font-black text-white uppercase tracking-tighter italic">Live Connection</span>
//                <span className="text-[8px] text-gray-600 font-bold uppercase tracking-[0.2em]">System v2.0.4</span>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

// "use client";

// import { useState, useEffect } from "react";
// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import {
//   faChartPie,
//   faLayerGroup,
//   faBoxOpen,
//   faWarehouse,
//   faBars,
//   faTimes,
//   faReceipt,
//   faList
// } from "@fortawesome/free-solid-svg-icons";

// export default function Sidebar() {
//   const path = usePathname();
//   const [isOpen, setIsOpen] = useState(false);
//   const [mounted, setMounted] = useState(false);

//   useEffect(() => {
//     setMounted(true);
//   }, []);

//   useEffect(() => {
//     document.body.style.overflow = isOpen ? "hidden" : "auto";
//   }, [isOpen]);

//   const links = [
//     { name: "Dashboard", href: "/", icon: faChartPie },
//     { name: "Categories", href: "/categories", icon: faLayerGroup },
//     { name: "Products", href: "/products", icon: faBoxOpen },
//     { name: "Sales", href: "/sales", icon: faReceipt },
//     { name: "Sales History", href: "/sales/history", icon: faList },
//     { name: "Stock", href: "/stock", icon: faWarehouse },
//   ];

//   if (!mounted) return null;

//   // 🔥 FIXED ACTIVE LOGIC
//   const checkActive = (href) => {
//     if (href === "/") return path === "/";

//     // 🔥 exact match for sales
//     if (href === "/sales") return path === "/sales";

//     return path.startsWith(href);
//   };

//   return (
//     <>
//       {/* MOBILE TOP BAR */}
//       <div className="lg:hidden flex items-center justify-between bg-black text-white p-4 sticky top-0 z-[60] border-b border-gray-800 shadow-md w-full">
//         <h1 className="font-black tracking-tighter text-xl italic">
//           IMS <span className="text-blue-500 text-sm">v2</span>
//         </h1>

//         <button
//           onClick={() => setIsOpen(!isOpen)}
//           className="p-2 h-10 w-24 border-2 border-blue-600/30 bg-blue-600/10 rounded-xl text-[10px] font-black flex items-center justify-center gap-2 active:scale-95"
//         >
//           <FontAwesomeIcon icon={isOpen ? faTimes : faBars} />
//           <span>{isOpen ? "CLOSE" : "MENU"}</span>
//         </button>
//       </div>

//       {/* BACKDROP */}
//       {isOpen && (
//         <div
//           className="fixed inset-0 bg-black/70 z-[50] lg:hidden"
//           onClick={() => setIsOpen(false)}
//         />
//       )}

//       {/* SIDEBAR */}
//       <div
//         className={`fixed top-0 left-0 h-screen z-[55] bg-black text-white w-72 transition-transform duration-300 border-r border-gray-800 shadow-2xl flex flex-col
//         ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
//       >

//         {/* LOGO */}
//         <div className="p-8 hidden lg:block">
//           <h1 className="text-2xl font-black italic">
//             IMS <span className="text-blue-500">V2</span>
//           </h1>
//         </div>

//         {/* NAV */}
//         <nav className="flex-1 px-4 space-y-2 overflow-y-auto">
//           {links.map((link) => {
//             const isActive = checkActive(link.href);

//             return (
//               <Link
//                 key={link.href}
//                 href={link.href}
//                 onClick={() => setIsOpen(false)}
//                 className={`flex items-center gap-4 px-5 py-4 rounded-2xl font-bold text-sm transition
//                 ${
//                   isActive
//                     ? "bg-blue-600 text-white shadow-lg"
//                     : "text-gray-400 hover:bg-gray-900 hover:text-white"
//                 }`}
//               >
//                 <FontAwesomeIcon icon={link.icon} />
//                 {link.name}
//               </Link>
//             );
//           })}
//         </nav>

//         {/* FOOTER */}
//         <div className="p-6">
//           <div className="text-xs text-gray-500">
//             System Active
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChartPie,
  faLayerGroup,
  faBoxOpen,
  faWarehouse,
  faBars,
  faTimes,
  faReceipt,
  faList,
  faUser
} from "@fortawesome/free-solid-svg-icons";

export default function Sidebar() {
  const path = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [role, setRole] = useState(null);

  useEffect(() => {
    setMounted(true);

    const r = localStorage.getItem("role");
    setRole(r);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "auto";
  }, [isOpen]);

  // 🔥 ROLE BASED LINKS
  const links = [
    { name: "Dashboard", href: "/", icon: faChartPie, roles: ["admin"] },
    { name: "Categories", href: "/categories", icon: faLayerGroup, roles: ["admin"] },
    { name: "Products", href: "/products", icon: faBoxOpen, roles: ["admin"] },
    { name: "Stock", href: "/stock", icon: faWarehouse, roles: ["admin"] },

    { name: "Sales", href: "/sales", icon: faReceipt, roles: ["admin", "sales"] },
    { name: "Sales History", href: "/sales/history", icon: faList, roles: ["admin", "sales"] },
    {
      name: "Users",
      href: "/users",
      icon: faUser,
      roles: ["admin"]
    }
  ];

  // 🔥 FILTER BASED ON ROLE
  const filteredLinks = links.filter(link =>
    role && link.roles.includes(role)
  );

  if (!mounted) return null;

  const checkActive = (href) => {
    if (href === "/") return path === "/";
    if (href === "/sales") return path === "/sales";
    return path.startsWith(href);


  };

  return (
    <>
      {/* MOBILE TOP BAR */}
      <div className="lg:hidden flex items-center justify-between bg-black text-white p-4 sticky top-0 z-[60] border-b border-gray-800 shadow-md w-full">
        <h1 className="font-black tracking-tighter text-xl italic">
          Bynix <span className="text-blue-500 text-sm">v2</span>
        </h1>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 h-10 w-24 border-2 border-blue-600/30 bg-blue-600/10 rounded-xl text-[10px] font-black flex items-center justify-center gap-2 active:scale-95"
        >
          <FontAwesomeIcon icon={isOpen ? faTimes : faBars} />
          <span>{isOpen ? "CLOSE" : "MENU"}</span>
        </button>
      </div>

      {/* BACKDROP */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/70 z-[50] lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <div
        className={`fixed top-0 left-0 h-screen z-[55] bg-black text-white w-72 transition-transform duration-300 border-r border-gray-800 shadow-2xl flex flex-col
        ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >

        {/* LOGO */}
        <div className="p-8 hidden lg:block">
          <h1 className="text-2xl font-black italic">
            Bynix <span className="text-blue-500">V2</span>
          </h1>
        </div>

        {/* NAV */}
        <nav className="flex-1 px-4 space-y-2 mt-20 lg:mt-2 overflow-y-auto">
          {filteredLinks.map((link) => {
            const isActive = checkActive(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-4 px-5 py-4 rounded-2xl font-bold text-sm transition
                ${isActive
                    ? "bg-blue-600 text-white shadow-lg"
                    : "text-gray-400 hover:bg-gray-900 hover:text-white"
                  }`}
              >
                <FontAwesomeIcon icon={link.icon} />
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* FOOTER */}
        <div className="p-6 mb-2 lg:mb-2">
          <button
            onClick={() => {
              localStorage.clear();
              window.location.href = "/login";
            }}
            className="bg-red-500 px-4 py-2 w-full rounded"
          >
            Logout
          </button>
        </div>

      </div>
    </>
  );
}