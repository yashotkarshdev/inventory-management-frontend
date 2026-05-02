// import "./globals.css";
// import Sidebar from "@/components/Sidebar";

// export default function RootLayout({ children }) {
//   return (
//     <html lang="en">
//       <body>
//         <div className="flex">
          
//           {/* Sidebar */}
//           <Sidebar />

//           {/* Main Content */}
//           <div className="flex-1 p-6 bg-gray-100 min-h-screen text-black">
//             {children}
//           </div>

//         </div>
//       </body>
//     </html>
//   );
// }

// import "./globals.css";
// import Sidebar from "@/components/Sidebar";

// export default function RootLayout({ children }) {
//   return (
//     <html lang="en">
//       <body className="antialiased">
//         {/* - lg:flex-row: Desktop par side-by-side (Sidebar | Content)
//             - flex-col: Mobile par upar niche (MobileHeader / Content)
//         */}
//         <div className="flex flex-col lg:flex-row min-h-screen bg-gray-50">
          
//           {/* Sidebar */}
//           <Sidebar />

//           {/* Main Content Area */}
//           <div className="flex-1 w-full overflow-x-hidden">
//             <main className="p-4 md:p-8 lg:p-10 text-black">
//               {children}
//             </main>
//           </div>

//         </div>
//       </body>
//     </html>
//   );
// }

// import "./globals.css";
// import Sidebar from "@/components/Sidebar";

// export default function RootLayout({ children }) {
//   return (
//     <html lang="en">
//       <body className="antialiased bg-gray-50">
//         <div className="flex flex-col lg:flex-row min-h-screen">
          
//           {/* SIDEBAR - Fixed width on Desktop */}
//           <Sidebar />

//           {/* MAIN CONTENT AREA */}
//           {/* lg:pl-72 ensures content starts AFTER the fixed sidebar */}
//           <div className="flex-1 lg:pl-72 w-full min-h-screen transition-all duration-300">
//             <main className="p-4 md:p-8 lg:p-10 max-w-[1600px] mx-auto">
//               {children}
//             </main>
//           </div>

//         </div>
//       </body>
//     </html>
//   );
// }

import "./globals.css";
import { Poppins } from "next/font/google";
import SidebarWrapper from "@/components/SidebarWrapper";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins", // optional (for Tailwind)
});

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className=" bg-gray-50 {poppins.className}">
        <SidebarWrapper>
          {children}
        </SidebarWrapper>
      </body>
    </html>
  );
}