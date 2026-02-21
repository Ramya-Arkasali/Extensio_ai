

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Home = () => {
  const navigate = useNavigate();
  const { user, setShowLogin } = useAuth();
  const [status, setStatus] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/api/home")
      .then(res => res.json())
      .then(data => setStatus(data.status))
      .catch(() => setStatus("offline"));
  }, []);

  const handleStart = () => {
    if (!user) {
      setShowLogin(true);
    } else {
      navigate("/generate");
    }
  };

  const examplePrompts = [
    "Create a Chrome extension that hides all images on a webpage",
    "Build an extension that converts selected text into speech",
    "Make an extension that shows motivational quotes on new tab",
    "Create a dark mode toggle for any website",
    "Build an extension that blocks distracting websites",
    "Generate an extension that highlights keywords on a page",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0f172a] to-[#020617] text-white">
      
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-20 text-center">
        <p className="text-cyan-400 tracking-widest text-sm mb-4">
          SYSTEM READY V3.0
        </p>

        <p
          className={`text-xs mt-2 ${
            status === "online"
              ? "text-green-400"
              : status === "offline"
              ? "text-red-400"
              : "text-yellow-400"
          }`}
        >
          API Status: {status ?? "checking..."}
        </p>

        <h1 className="text-6xl font-bold mt-6">
          IGNITE THE <span className="text-cyan-400">FORGE</span>
        </h1>

        <p className="text-gray-400 mt-6 text-lg max-w-2xl mx-auto">
          Join the new era of development. Create your first Chrome Extension
          in under 60 seconds.
        </p>

        <div className="flex justify-center gap-6 mt-10">
          <button
            onClick={handleStart}
            className="px-8 py-4 bg-cyan-500 hover:bg-cyan-400 text-black font-semibold rounded-xl"
          >
            ⚡ START GENERATING NOW
          </button>

          <button
            onClick={() => navigate("/about")}
            className="px-8 py-4 border border-cyan-500/30 hover:border-cyan-400 rounded-xl"
          >
            SYSTEM SPECS
          </button>
        </div>
      </section>

      {/* Example Prompts Section */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <h2 className="text-3xl font-bold text-center mb-10">
          ⚡ Example <span className="text-cyan-400">Prompts</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {examplePrompts.map((prompt, index) => (
            <div
              key={index}
              className="bg-[#0b1220] border border-cyan-500/20 rounded-xl p-5 hover:border-cyan-400 transition cursor-pointer"
              onClick={() => {
                if (!user) {
                  setShowLogin(true);
                } else {
                  navigate("/generate", { state: { prompt } });
                }
              }}
            >
              <p className="text-gray-300 text-sm">{prompt}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
