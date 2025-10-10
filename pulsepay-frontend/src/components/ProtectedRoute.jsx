import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthProvider";

export default function ProtectedRoute({ children, role }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <div className="p-6">Loading...</div>;

  if (!user) return <Navigate to="/login" state={{ from: location }} replace />;

  if (role && !user.roles?.some(r => r.role === role) && !user.roles?.some(r => r.role === "admin")) {
    return <div className="p-6">Forbidden</div>;
  }

  return children;
}
