

import React from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Header = () => {
  const navigate = useNavigate();
  const { user, loading } = useAuth();

  const handleLogin = () => {
    window.location.href = "http://localhost:5000/auth/google";
  };

  const handleLogout = () => {
    window.location.href = "http://localhost:5000/logout";
  };

  if (loading) return null;

  return (
    <header className="flex justify-between items-center px-8 py-4 shadow-md bg-[#0b0f1a] border-cyan-900">
      
      <h1
        className="text-xl font-bold text-white cursor-pointer"
        onClick={() => navigate("/")}
      >
        ⚡ Extensio.ai
      </h1>

      <nav className="flex items-center gap-6">
        <Link to="/" className="text-gray-300 hover:text-blue-600">Home</Link>
        <Link to="/about" className="text-gray-300 hover:text-blue-600">About</Link>

        {user && (
          <>
            <Link to="/generate" className="text-gray-300 hover:text-blue-600">
              Generate
            </Link>
            <Link to="/profile" className="text-gray-300 hover:text-blue-600">
              Profile
            </Link>
          </>
        )}
      </nav>

      <div className="flex items-center gap-4">
        {user ? (
          <>
            <img
              src={user.photo}
              alt="profile"
              className="w-10 h-10 rounded-full border"
            />
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
            >
              Logout
            </button>
          </>
        ) : (
          <button
            onClick={handleLogin}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Sign In
          </button>
        )}
      </div>
    </header>
  );
};

export default Header;