


import React from "react";
import { useAuth } from "../context/AuthContext";

const Profile = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        Loading profile...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        Please login first.
      </div>
    );
  }

  const formatDate = (date) =>
    date
      ? new Date(date).toLocaleDateString("en-IN", {
          day: "numeric",
          month: "long",
          year: "numeric",
        })
      : "—";

  const formatDateTime = (date) =>
    date
      ? new Date(date).toLocaleString("en-IN", {
          dateStyle: "long",
          timeStyle: "short",
        })
      : "—";

  return (
    <div className="min-h-screen bg-[#0b0f1a] text-white px-6 py-16">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-5xl font-bold text-center mb-12">
          Your <span className="text-cyan-400">Profile</span>
        </h1>

        <div className="grid md:grid-cols-3 gap-8">

          {/* Left Card */}
          <div className="bg-[#11162a] border border-cyan-900 rounded-xl p-8 text-center">
            <img
              src={user.photo}
              alt="Profile"
              className="w-28 h-28 mx-auto rounded-full mb-4"
            />

            <h2 className="text-xl font-semibold">{user.name}</h2>

            <span className="inline-block mt-3 bg-cyan-500/20 text-cyan-400 px-4 py-1 rounded-full text-sm">
              {user.plan ?? "Free Plan"}
            </span>
          </div>

          {/* Right Section */}
          <div className="md:col-span-2 bg-[#11162a] border border-cyan-900 rounded-xl p-8">
            <h3 className="text-2xl font-semibold mb-6">
              Account Information
            </h3>

            <Info label="Email Address" value={user.email} />

            <Info
              label="Verification"
              value={user.verified ? "Verified ✅" : "Not Verified ❌"}
            />

            <Info
              label="Member Since"
              value={formatDate(user.memberSince)}
            />

            <Info
              label="Last Login"
              value={formatDateTime(user.lastLogin)}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

const Info = ({ label, value }) => (
  <div className="border border-cyan-900 rounded-lg p-4 mb-4">
    <p className="text-gray-400 text-sm">{label}</p>
    <p className="mt-1">{value}</p>
  </div>
);

export default Profile;