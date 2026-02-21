
import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  // ⏳ Still checking login status
  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-white">
        <p className="text-lg animate-pulse">
          Checking authentication...
        </p>
      </div>
    );
  }

  // 🔒 Not logged in → redirect
  if (!user) {
    return <Navigate to="/" replace />;
  }

  // ✅ Logged in → show page
  return children;
};

export default ProtectedRoute;


