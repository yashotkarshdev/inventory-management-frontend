"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { getAuth } from "@/lib/auth";

export default function useAuth(allowedRoles = []) {
  const router = useRouter();

  useEffect(() => {
    const auth = getAuth();

    if (!auth?.token) {
      router.push("/login");
      return;
    }

    if (allowedRoles.length && !allowedRoles.includes(auth.role)) {
      router.push("/sales");
    }

  }, []);
}