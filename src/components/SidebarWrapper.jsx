"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Sidebar from "./Sidebar";

export default function SidebarWrapper({ children }) {
  const router = useRouter();
  const path = usePathname();

  const [loading, setLoading] = useState(true);
  const [isAuth, setIsAuth] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (path === "/login") {
      setLoading(false);
      return;
    }

    if (!token) {
      router.push("/login");
    } else {
      setIsAuth(true);
    }

    setLoading(false);
  }, [path]);

  if (loading) return null;

  // login page
  if (path === "/login") return children;

  return (
    <div className="flex flex-col lg:flex-row min-h-screen">

      {isAuth && <Sidebar />}

      <div className="flex-1 lg:pl-72 w-full min-h-screen">
        <main className="p-4 md:p-8 lg:p-10 max-w-[1600px] mx-auto">
          {children}
        </main>
      </div>

    </div>
  );
}