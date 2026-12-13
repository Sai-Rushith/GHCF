import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";

function ProtectedAdminRoute() {
  const { userData } = useSelector((state) => state.user || {});

  // Check user authentication
  if (!userData) {
    return <Navigate to="/login?redirect=/admin" replace />;
  }

  // Check admin role
  const role = String(userData.role || "").toLowerCase();

  if (role !== "admin") {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}

export default ProtectedAdminRoute;
