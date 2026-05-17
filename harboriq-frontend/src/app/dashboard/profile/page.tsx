"use client";

import { useEffect, useState } from "react";

import { Star, Edit3, Save } from "lucide-react";

import { ports } from "@/data/portsData";

import { authFetch } from "@/lib/auth";

type ProfileType = {
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  organization: string;
  country: string;
  avatar: string;
  username: string;
  bio: string;
  specialization: string;
};

const defaultProfile: ProfileType = {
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
};

export default function ProfilePage() {
  const [profile, setProfile] = useState<ProfileType>(defaultProfile);

  const [favoritePorts, setFavoritePorts] = useState<string[]>([]);

  const [stats, setStats] = useState({
    portsExplored: 0,
    detectionsAnalyzed: 0,
    activeSessions: 1,
  });

  const [isEditing, setIsEditing] = useState(false);

  const [loading, setLoading] = useState(true);

  const [saving, setSaving] = useState(false);

  // =========================
  // LOAD PROFILE
  // =========================

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const response = await authFetch("/profile/me", {
          method: "GET",
        });

        const data = await response.json();

        if (response.ok && !data.message) {
          setProfile({
            ...defaultProfile,

            ...data,
          });
        }
      } catch (error) {
        console.error("Failed profile load:", error);
      }
    };

    const loadStats = async () => {
      try {
        const favorites = JSON.parse(
          localStorage.getItem("harboriq-favorite-ports") || "[]",
        );

        const response = await authFetch(
          "/analytics/profile-stats",

          {
            method: "GET",
          },
        );

        const data = await response.json();

        setFavoritePorts(favorites);

        setStats({
          portsExplored: data.portsExplored || 0,

          detectionsAnalyzed: data.detectionsAnalyzed || 0,

          activeSessions: data.activeSessions || 1,
        });
      } catch (error) {
        console.error("Stats load failed:", error);
      } finally {
        setLoading(false);
      }
    };

    Promise.all([loadProfile(), loadStats()]);
  }, []);

  // =========================
  // AVATAR STYLES
  // =========================

  const avatarStyles = {
    cyan: "from-cyan-400 to-purple-500",
    emerald: "from-emerald-400 to-cyan-500",
    orange: "from-orange-400 to-red-500",
    pink: "from-pink-400 to-violet-500",
    blue: "from-blue-400 to-indigo-500",
    gold: "from-yellow-400 to-orange-500",
  };

  // =========================
  // SAVE PROFILE
  // =========================

  const saveProfile = async () => {
    try {
      setSaving(true);

      const response = await authFetch("/profile/save", {
        method: "POST",
        body: JSON.stringify(profile),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Failed to save profile");
      }

      setIsEditing(false);
    } catch (error) {
      console.error(error);

      alert("Failed to save profile");
    } finally {
      setSaving(false);
    }
  };

  // =========================
  // LOADING
  // =========================

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-cyan-400">
        Loading operational profile...
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-20">
      {/* PAGE HEADER */}
      <div>
        <p className="text-cyan-400 uppercase tracking-[0.3em] text-sm mb-4">
          HarborIQ Operator Console
        </p>

        <h1 className="text-5xl font-bold">Operational Profile</h1>

        <p className="text-gray-400 mt-4 text-lg max-w-3xl">
          Manage your HarborIQ operational identity, maritime specialization,
          and platform preferences.
        </p>
      </div>

      {/* PROFILE HEADER CARD */}
      <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-8">
        <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-10">
          {/* LEFT */}
          <div className="flex items-center gap-6">
            {/* AVATAR */}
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

            {/* IDENTITY */}
            <div>
              <h2 className="text-4xl font-bold">
                {profile.firstName || "HarborIQ"} {profile.lastName}
              </h2>

              <p className="text-gray-400 mt-2 text-lg">
                {profile.role || "Maritime Intelligence Operator"}
              </p>

              <p className="text-cyan-400 mt-2">
                {profile.organization || "HarborIQ Platform"}
              </p>

              <button
                onClick={() => setIsEditing(!isEditing)}
                className="mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/30 transition"
              >
                <Edit3 size={18} />

                {isEditing ? "Close Editor" : "Edit Profile"}
              </button>
            </div>
          </div>

          {/* STATS */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full xl:w-auto">
            <div className="bg-[#07111f] border border-white/10 rounded-2xl p-5 min-w-[180px]">
              <p className="text-gray-400 text-sm">Ports Explored</p>

              <h3 className="text-4xl font-bold mt-3 text-cyan-400">
                {stats.portsExplored}
              </h3>
            </div>

            <div className="bg-[#07111f] border border-white/10 rounded-2xl p-5 min-w-[180px]">
              <p className="text-gray-400 text-sm">Detections Analyzed</p>

              <h3 className="text-4xl font-bold mt-3 text-purple-400">
                {stats.detectionsAnalyzed}
              </h3>
            </div>

            <div className="bg-[#07111f] border border-white/10 rounded-2xl p-5 min-w-[180px]">
              <p className="text-gray-400 text-sm">Active Sessions</p>

              <h3 className="text-4xl font-bold mt-3 text-emerald-400">
                {stats.activeSessions}
              </h3>
            </div>
          </div>
        </div>
      </div>

      {/* EDITOR */}
      {isEditing && (
        <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-8">
          <h3 className="text-3xl font-bold mb-10">Edit Operational Profile</h3>

          {/* PERSONAL INFO */}
          <div className="mb-10">
            <div className="mb-6">
              <h4 className="text-xl font-semibold">Personal Information</h4>

              <p className="text-gray-400 text-sm mt-1">
                Manage your identity and account details.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                ["firstName", "First Name"],
                ["lastName", "Last Name"],
                ["username", "Username"],
                ["email", "Email"],
              ].map(([field, placeholder]) => (
                <input
                  key={field}
                  type="text"
                  placeholder={placeholder}
                  value={profile[field as keyof ProfileType]}
                  onChange={(e) =>
                    setProfile({
                      ...profile,
                      [field]: e.target.value,
                    })
                  }
                  className="w-full bg-[#07111f] border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-cyan-500 transition"
                />
              ))}
            </div>
          </div>

          {/* PROFESSIONAL INFO */}
          <div className="mb-10">
            <div className="mb-6">
              <h4 className="text-xl font-semibold">
                Professional Information
              </h4>

              <p className="text-gray-400 text-sm mt-1">
                Configure your operational and research profile.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                ["organization", "Organization"],
                ["role", "Role"],
                ["specialization", "Specialization"],
                ["country", "Country"],
              ].map(([field, placeholder]) => (
                <input
                  key={field}
                  type="text"
                  placeholder={placeholder}
                  value={profile[field as keyof ProfileType]}
                  onChange={(e) =>
                    setProfile({
                      ...profile,
                      [field]: e.target.value,
                    })
                  }
                  className="w-full bg-[#07111f] border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-cyan-500 transition"
                />
              ))}
            </div>
          </div>

          {/* AVATAR SECTION */}
          <div className="mb-10">
            <div className="mb-6">
              <h4 className="text-xl font-semibold">Operator Avatar</h4>

              <p className="text-gray-400 text-sm mt-1">
                Select your HarborIQ operator identity color.
              </p>
            </div>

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
                    border-4 transition-all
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

          {/* BIO */}
          <div className="mb-10">
            <div className="mb-6">
              <h4 className="text-xl font-semibold">Professional Summary</h4>

              <p className="text-gray-400 text-sm mt-1">
                Briefly describe your operational background and specialization.
              </p>
            </div>

            <textarea
              placeholder="Enter professional summary..."
              value={profile.bio}
              onChange={(e) =>
                setProfile({
                  ...profile,
                  bio: e.target.value,
                })
              }
              className="w-full bg-[#07111f] border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-cyan-500 min-h-[120px] transition"
            />
          </div>

          {/* SAVE */}
          <button
            onClick={saveProfile}
            disabled={saving}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-cyan-500 hover:bg-cyan-400 transition text-black font-semibold shadow-lg shadow-cyan-500/20 disabled:opacity-50"
          >
            <Save size={18} />

            {saving ? "Saving..." : "Save Operational Profile"}
          </button>
        </div>
      )}

      {/* FAVORITES */}
      <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-8">
        <div className="flex items-center gap-3 mb-8">
          <Star className="text-cyan-400" />

          <h3 className="text-3xl font-bold">Favorite Maritime Zones</h3>
        </div>

        {favoritePorts.length === 0 ? (
          <div className="bg-[#07111f] border border-dashed border-white/10 rounded-3xl p-8 text-gray-500">
            No favorite ports added yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {ports
              .filter((port) => favoritePorts.includes(port.id))
              .map((port) => (
                <div
                  key={port.id}
                  className="bg-[#07111f] border border-cyan-500/20 rounded-3xl p-6"
                >
                  <h4 className="text-2xl font-semibold text-white">
                    {port.name}
                  </h4>

                  <p className="text-cyan-400 mt-2">{port.state}</p>

                  <p className="text-gray-400 text-sm mt-4 leading-relaxed">
                    {port.description}
                  </p>
                </div>
              ))}
          </div>
        )}
      </div>
    </div>
  );
}
