 

import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { useAuth } from "./context/AuthContext";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Generate from "./pages/Generate";
import Profile from "./pages/Profile";
import About from "./components/About";
import Home from "./pages/Home";
import ProtectedRoute from "./components/ProtectedRoute";
import LoginModal from "./components/LoginModal";


const App = () => {
  const { showLogin, setShowLogin } = useAuth();

  return (
    <>
      <BrowserRouter>
        <Header />

        <Routes>
          {/* Public Pages */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />

          {/* Protected Pages */}
          <Route
            path="/generate"
            element={
              <ProtectedRoute>
                <Generate />
              </ProtectedRoute>
            }
          />

          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />

          

        </Routes>

        <Footer />
      </BrowserRouter>

      {/* Login Popup */}
      {showLogin && (
        <LoginModal onClose={() => setShowLogin(false)} />
      )}
    </>
  );
};

export default App;

