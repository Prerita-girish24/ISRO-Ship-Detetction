"use client";

import { useEffect, useState } from "react";

import { Star } from "lucide-react";

import { ports } from "@/data/portsData";

export default function ProfilePage() {
  const [profile, setProfile] = useState({
    firstName: "",
    lastName: "",
    email: "",
    role: "",
    organization: "",
    country: "",
    avatar: "cyan",
    username: "",
    bio: "",
    specialization: "",
    experience: "",
  });

  const [favoritePorts, setFavoritePorts] = useState<string[]>([]);

  const [stats, setStats] = useState({
    portsExplored: 0,
    detectionsAnalyzed: 0,
    activeSessions: 1,
  });
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    const savedProfile = localStorage.getItem("harboriq-profile");

    if (savedProfile) {
      const parsedProfile = JSON.parse(savedProfile);

      requestAnimationFrame(() => {
        setProfile(parsedProfile);
      });
    }

    const exploredPorts = JSON.parse(
      localStorage.getItem("harboriq-explored-ports") || "[]",
    );

    const detections = JSON.parse(
      localStorage.getItem("harboriq-detections") || "[]",
    );

    const favorites = JSON.parse(
      localStorage.getItem("harboriq-favorite-ports") || "[]",
    );

    requestAnimationFrame(() => {
      setStats({
        portsExplored: exploredPorts.length,
        detectionsAnalyzed: detections.length,
        activeSessions: 1,
      });

      setFavoritePorts(favorites);
    });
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
    <div className="max-w-6xl mx-auto space-y-8">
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

      {/* Main Card */}
      <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-8">
        {/* Top Section */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 mb-12">
          <div className="flex items-center gap-6">
            {/* Avatar */}
            <div
              className={`
                w-28 h-28 rounded-full
                bg-gradient-to-r
                ${avatarStyles[profile.avatar as keyof typeof avatarStyles]}
                flex items-center justify-center
                text-black text-5xl font-bold
                shadow-lg shadow-cyan-500/20
              `}
            >
              {(profile.firstName?.[0] || "H").toUpperCase()}
            </div>

            {/* User Info */}
            <div>
              <h2 className="text-4xl font-bold">
                {profile.firstName || "HarborIQ"} {profile.lastName}
              </h2>

              <p className="text-gray-400 mt-2 text-lg">
                {profile.role || "Research Analyst"}
              </p>

              <p className="text-cyan-400 mt-2">
                {profile.organization || "HarborIQ Platform"}
              </p>
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="mt-5 px-5 py-3 rounded-2xl bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/30 transition"
              >
                {isEditing ? "Close Editor" : "Edit Profile"}
              </button>
            </div>
          </div>
        </div>

        {/* Avatar Selection */}
        <div className="mb-14">
          <h3 className="text-2xl font-semibold mb-6">Choose Avatar</h3>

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

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          <div className="bg-[#07111f] border border-white/10 rounded-3xl p-6">
            <p className="text-gray-400 text-sm">Ports Explored</p>

            <h3 className="text-4xl font-bold mt-3 text-cyan-400">
              {stats.portsExplored}
            </h3>
          </div>

          <div className="bg-[#07111f] border border-white/10 rounded-3xl p-6">
            <p className="text-gray-400 text-sm">Detections Analyzed</p>

            <h3 className="text-4xl font-bold mt-3 text-purple-400">
              {stats.detectionsAnalyzed}
            </h3>
          </div>

          <div className="bg-[#07111f] border border-white/10 rounded-3xl p-6">
            <p className="text-gray-400 text-sm">Active Sessions</p>

            <h3 className="text-4xl font-bold mt-3 text-emerald-400">
              {stats.activeSessions}
            </h3>
          </div>
        </div>

        {isEditing && (
          <div className="mt-14">
            <h3 className="text-2xl font-semibold mb-8">Edit Profile</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* First Name */}
              <input
                type="text"
                placeholder="First Name"
                value={profile.firstName}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    firstName: e.target.value,
                  })
                }
                className="w-full bg-[#07111f] border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-cyan-500"
              />

              {/* Last Name */}
              <input
                type="text"
                placeholder="Last Name"
                value={profile.lastName}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    lastName: e.target.value,
                  })
                }
                className="w-full bg-[#07111f] border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-cyan-500"
              />

              {/* Username */}
              <input
                type="text"
                placeholder="Username"
                value={profile.username}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    username: e.target.value,
                  })
                }
                className="w-full bg-[#07111f] border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-cyan-500"
              />

              {/* Email */}
              <input
                type="email"
                placeholder="Email"
                value={profile.email}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    email: e.target.value,
                  })
                }
                className="w-full bg-[#07111f] border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-cyan-500"
              />

              {/* Organization */}
              <input
                type="text"
                placeholder="Organization"
                value={profile.organization}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    organization: e.target.value,
                  })
                }
                className="w-full bg-[#07111f] border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-cyan-500"
              />

              {/* Role */}
              <input
                type="text"
                placeholder="Role"
                value={profile.role}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    role: e.target.value,
                  })
                }
                className="w-full bg-[#07111f] border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-cyan-500"
              />

              {/* Country */}
              <input
                type="text"
                placeholder="Country"
                value={profile.country}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    country: e.target.value,
                  })
                }
                className="w-full bg-[#07111f] border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-cyan-500"
              />

              {/* Specialization */}
              <input
                type="text"
                placeholder="Specialization"
                value={profile.specialization}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    specialization: e.target.value,
                  })
                }
                className="w-full bg-[#07111f] border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-cyan-500"
              />
            </div>

            {/* Bio */}
            <textarea
              placeholder="Professional Bio"
              value={profile.bio}
              onChange={(e) =>
                setProfile({
                  ...profile,
                  bio: e.target.value,
                })
              }
              className="w-full mt-6 bg-[#07111f] border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-cyan-500 min-h-[140px]"
            />

            {/* Experience */}
            <select
              value={profile.experience}
              onChange={(e) =>
                setProfile({
                  ...profile,
                  experience: e.target.value,
                })
              }
              className="w-full mt-6 bg-[#07111f] border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-cyan-500"
            >
              <option value="">Select Experience Level</option>

              <option>Student Researcher</option>

              <option>AI Engineer</option>

              <option>Maritime Analyst</option>

              <option>Data Scientist</option>

              <option>Research Specialist</option>
            </select>
          </div>
        )}

        {/* Favorite Ports */}
        <div className="mt-14">
          <div className="flex items-center gap-3 mb-5">
            <Star className="text-cyan-400" />

            <h3 className="text-2xl font-semibold">Favorite Maritime Zones</h3>
          </div>

          {favoritePorts.length === 0 ? (
            <div className="bg-[#07111f] border border-dashed border-white/10 rounded-3xl p-6 text-gray-500">
              No favorite ports added yet.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {ports
                .filter((port) => favoritePorts.includes(port.id))
                .map((port) => (
                  <div
                    key={port.id}
                    className="bg-[#07111f] border border-cyan-500/20 rounded-3xl p-5"
                  >
                    <h4 className="text-xl font-semibold text-white">
                      {port.name}
                    </h4>

                    <p className="text-cyan-400 mt-2">{port.state}</p>

                    <p className="text-gray-400 text-sm mt-3">
                      {port.description}
                    </p>
                  </div>
                ))}
            </div>
          )}
        </div>

        {/* Save Button */}
        <button
          onClick={saveProfile}
          className="mt-14 px-8 py-4 rounded-2xl bg-cyan-500 hover:bg-cyan-400 transition text-black font-semibold shadow-lg shadow-cyan-500/20"
        >
          Save Profile
        </button>
      </div>
    </div>
  );
}
