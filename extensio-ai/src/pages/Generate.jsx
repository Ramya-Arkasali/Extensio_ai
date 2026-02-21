
import React, { useState } from "react";
import JSZip from "jszip";
import { saveAs } from "file-saver";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Generate = () => {
  const navigate = useNavigate();
  const { refreshUser } = useAuth();

  const [prompt, setPrompt] = useState("");
  const [generatedExtension, setGeneratedExtension] = useState(null);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const [autoDownload, setAutoDownload] = useState(false);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      showToast("Please enter a prompt", "error");
      return;
    }

    try {
      setLoading(true);
      setGeneratedExtension(null);

      const response = await fetch("http://localhost:5000/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include", // ✅ IMPORTANT for auth cookie
        body: JSON.stringify({ prompt }),
      });

      // ✅ FREE LIMIT HANDLING
      if (response.status === 403) {
        const errData = await response.json();

        if (errData.error === "FREE_LIMIT_REACHED") {
          showToast("Free limit reached. Upgrade required 💎", "error");
          navigate("/subscription");
          return;
        }
      }

      if (!response.ok) {
        throw new Error("Server error");
      }

      const result = await response.json();
      console.log("🌍 RAW SERVER RESPONSE:", result);

      if (!result.data) {
        throw new Error("Empty response from server");
      }

      const clean = result.data
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();

      let parsed;
      try {
        parsed = JSON.parse(clean);
      } catch (err) {
        console.error("❌ Invalid JSON:", clean);
        throw new Error("AI returned invalid JSON");
      }

      setGeneratedExtension(parsed);
      showToast("Extension generated successfully 🚀");

      await refreshUser(); // ✅ Update usage/subscription state

      if (autoDownload) {
        await handleDownload(parsed);
      }

    } catch (error) {
      console.error("❌ Generation failed:", error);
      showToast(error.message, "error");
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async (extensionData = generatedExtension) => {
    if (!extensionData) return;

    const zip = new JSZip();

    Object.entries(extensionData).forEach(([fileName, code]) => {
      zip.file(
        fileName,
        typeof code === "string"
          ? code
          : JSON.stringify(code, null, 2)
      );
    });

    const content = await zip.generateAsync({ type: "blob" });
    saveAs(content, "extension.zip");

    showToast("ZIP downloaded 📦");
  };

  const handleCopy = async (code) => {
    try {
      await navigator.clipboard.writeText(
        typeof code === "string"
          ? code
          : JSON.stringify(code, null, 2)
      );
      showToast("Copied to clipboard ✅");
    } catch {
      showToast("Copy failed", "error");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0f172a] to-[#020617] text-white px-6 py-10">

      {toast && (
        <div
          className={`fixed top-6 right-6 px-4 py-3 rounded-xl shadow-lg text-sm font-medium transition ${
            toast.type === "error"
              ? "bg-red-500"
              : "bg-cyan-500 text-black"
          }`}
        >
          {toast.message}
        </div>
      )}

      <div className="text-center mb-10">
        <h1 className="text-5xl font-bold">
          Generate Your <span className="text-cyan-400">Extension</span>
        </h1>
        <p className="text-gray-400 mt-3">
          Describe what you want your Chrome Extension to do
        </p>
      </div>

      <div className="max-w-6xl mx-auto bg-[#0b1220] border border-cyan-500/20 rounded-2xl p-6 shadow-xl">

        <textarea
          rows="6"
          disabled={loading}
          placeholder="Example: Create a Chrome extension that hides all images..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          className="w-full bg-[#020617] border border-cyan-500/30 rounded-xl p-4 text-gray-300 outline-none focus:border-cyan-400 resize-none disabled:opacity-50"
        />

        <div className="flex justify-between items-center mt-4">

          <p className="text-sm text-gray-500">
            {prompt.length} characters
          </p>

          <button
            onClick={handleGenerate}
            disabled={loading}
            className="px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-black font-semibold rounded-xl transition disabled:opacity-50"
          >
            {loading ? "Generating..." : "✨ Generate Extension"}
          </button>
        </div>

        <label className="flex items-center gap-2 mt-4 text-sm text-gray-400">
          <input
            type="checkbox"
            checked={autoDownload}
            onChange={() => setAutoDownload(!autoDownload)}
          />
          Auto-download ZIP after generation
        </label>
      </div>

      {generatedExtension && (
        <div className="max-w-6xl mx-auto mt-10 bg-[#0b1220] border border-cyan-500/20 rounded-2xl p-6">

          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-cyan-400">
              🧠 Generated Files
            </h2>

            <button
              onClick={() => handleDownload()}
              className="px-4 py-2 bg-cyan-500 hover:bg-cyan-400 text-black font-semibold rounded-lg transition"
            >
              ⬇ Download ZIP
            </button>
          </div>

          {Object.entries(generatedExtension).map(([fileName, code]) => (
            <div key={fileName} className="mb-6">

              <div className="flex justify-between items-center mb-2">
                <h3 className="text-cyan-300 font-semibold">
                  {fileName}
                </h3>

                <button
                  onClick={() => handleCopy(code)}
                  className="text-xs px-3 py-1 bg-gray-800 hover:bg-gray-700 rounded-lg"
                >
                  📋 Copy
                </button>
              </div>

              <pre className="bg-[#020617] p-4 rounded-xl overflow-x-auto text-sm text-gray-300 border border-gray-800 whitespace-pre-wrap">
                {code == null
                  ? "No content"
                  : typeof code === "string"
                    ? code
                    : JSON.stringify(code, null, 2)}
              </pre>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Generate;