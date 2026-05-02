"use client";

import useAuth from "@/hooks/useAuth";

export default function ProtectedRoute({ children, roles }) {
  useAuth(roles);
  return children;
}