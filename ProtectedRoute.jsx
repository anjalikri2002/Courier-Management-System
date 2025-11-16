import React from "react";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({children, admin=false}) {
  const user = JSON.parse(localStorage.getItem("cms_user") || "null");
  if(!user) return <Navigate to="/login" replace />;
  if(admin && !user.isAdmin) return <Navigate to="/" replace />;
  return children;
}
