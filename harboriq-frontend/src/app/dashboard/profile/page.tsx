"use client";

import { useEffect, useState } from "react";

import { User, Mail, Building2, Globe, Briefcase } from "lucide-react";

export default function ProfilePage() {
  const [profile, setProfile] = useState({
    firstName: "",
    lastName: "",
    email: "",
    role: "",
    organization: "",
    country: "",
    avatar: "cyan",
  });

  useEffect(() => {
    const savedProfile = localStorage.getItem("harboriq-profile");

    if (savedProfile) {
      const parsedProfile = JSON.parse(savedProfile);

      requestAnimationFrame(() => {
        setProfile(parsedProfile);
      });
    }
  }, []);

  const avatarStyles = {
    cyan: "from-cyan-400 to-purple-500",

    emerald: "from-emerald-400 to-cyan-500",

    orange: "from-orange-400 to-red-500",

    pink: "from-pink-400 to-violet-500",

    blue: "from-blue-400 to-indigo-500",

    gold: "from-yellow-400 to-orange-500",
  };

  const saveProfile = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/profile", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify(profile),
      });

      const data = await response.json();

      console.log(data);

      localStorage.setItem("harboriq-profile", JSON.stringify(profile));

      alert("Profile updated successfully");
    } catch (error) {
      console.error(error);

      alert("Failed to save profile");
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <p className="text-cyan-400 uppercase tracking-[0.3em] text-sm mb-4">
          Account Management
        </p>

        <h1 className="text-5xl font-bold">My Profile</h1>

        <p className="text-gray-400 mt-4 text-lg">
          Manage your HarborIQ maritime intelligence profile and account
          settings.
        </p>
      </div>

      {/* Profile Card */}
      <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-8">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6 mb-10">
          {/* Avatar */}
          <div
            className={`
    w-24 h-24 rounded-full
    bg-gradient-to-r
    ${avatarStyles[profile.avatar as keyof typeof avatarStyles]}
    flex items-center justify-center
    text-black text-4xl font-bold
    shadow-lg shadow-cyan-500/20
  `}
          >
            {(profile.firstName?.[0] || "H").toUpperCase()}
          </div>

          <div>
            <h2 className="text-3xl font-bold">
              {profile.firstName || "HarborIQ"} {profile.lastName}
            </h2>

            <p className="text-gray-400 mt-2 text-lg">
              {profile.role || "Research Analyst"}
            </p>

            <p className="text-cyan-400 mt-2">
              {profile.organization || "HarborIQ Platform"}
            </p>
          </div>
        </div>

        {/* Avatar Selection */}
        <div className="mb-10">
          <h3 className="text-xl font-semibold mb-5">Choose Avatar</h3>

          <div className="flex flex-wrap gap-5">
            {Object.entries(avatarStyles).map(([key, gradient]) => (
              <button
                key={key}
                onClick={() =>
                  setProfile({
                    ...profile,
                    avatar: key,
                  })
                }
                className={`
            w-16 h-16 rounded-full
            bg-gradient-to-r ${gradient}
            flex items-center justify-center
            text-black font-bold text-xl
            border-4 transition
            ${
              profile.avatar === key
                ? "border-white scale-110"
                : "border-transparent"
            }
          `}
              >
                {(profile.firstName?.[0] || "H").toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Form */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* First Name */}
          <div>
            <label className="text-sm text-gray-400 flex items-center gap-2 mb-3">
              <User size={16} />
              First Name
            </label>

            <input
              type="text"
              value={profile.firstName}
              onChange={(e) =>
                setProfile({
                  ...profile,
                  firstName: e.target.value,
                })
              }
              className="w-full bg-[#07111f] border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-cyan-500"
            />
          </div>

          {/* Last Name */}
          <div>
            <label className="text-sm text-gray-400 flex items-center gap-2 mb-3">
              <User size={16} />
              Last Name
            </label>

            <input
              type="text"
              value={profile.lastName}
              onChange={(e) =>
                setProfile({
                  ...profile,
                  lastName: e.target.value,
                })
              }
              className="w-full bg-[#07111f] border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-cyan-500"
            />
          </div>

          {/* Email */}
          <div>
            <label className="text-sm text-gray-400 flex items-center gap-2 mb-3">
              <Mail size={16} />
              Email Address
            </label>

            <input
              type="email"
              value={profile.email}
              onChange={(e) =>
                setProfile({
                  ...profile,
                  email: e.target.value,
                })
              }
              className="w-full bg-[#07111f] border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-cyan-500"
            />
          </div>

          {/* Role */}
          <div>
            <label className="text-sm text-gray-400 flex items-center gap-2 mb-3">
              <Briefcase size={16} />
              Role
            </label>

            <input
              type="text"
              value={profile.role}
              onChange={(e) =>
                setProfile({
                  ...profile,
                  role: e.target.value,
                })
              }
              className="w-full bg-[#07111f] border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-cyan-500"
            />
          </div>

          {/* Organization */}
          <div>
            <label className="text-sm text-gray-400 flex items-center gap-2 mb-3">
              <Building2 size={16} />
              Organization
            </label>

            <input
              type="text"
              value={profile.organization}
              onChange={(e) =>
                setProfile({
                  ...profile,
                  organization: e.target.value,
                })
              }
              className="w-full bg-[#07111f] border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-cyan-500"
            />
          </div>

          {/* Country */}
          <div>
            <label className="text-sm text-gray-400 flex items-center gap-2 mb-3">
              <Globe size={16} />
              Country
            </label>

            <input
              type="text"
              value={profile.country}
              onChange={(e) =>
                setProfile({
                  ...profile,
                  country: e.target.value,
                })
              }
              className="w-full bg-[#07111f] border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-cyan-500"
            />
          </div>
        </div>

        {/* Save Button */}
        <button
          onClick={saveProfile}
          className="mt-10 px-8 py-4 rounded-2xl bg-cyan-500 hover:bg-cyan-400 transition text-black font-semibold shadow-lg shadow-cyan-500/20"
        >
          Save Profile
        </button>
      </div>
    </div>
  );
}
