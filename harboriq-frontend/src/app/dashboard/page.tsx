"use client";

import Link from "next/link";

import { ArrowRight, Clock3, MapPinned, Radar, User } from "lucide-react";

import { useState, useEffect } from "react";

import { getRecentActivity, ActivityItem } from "@/lib/recentActivity";

import { authFetch } from "@/lib/auth";

type ProfileType = {
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  organization: string;
  country: string;
};

const defaultProfile: ProfileType = {
  firstName: "",
  lastName: "",
  email: "",
  role: "",
  organization: "",
  country: "",
};

export default function DashboardPage() {
  const [activities] = useState<ActivityItem[]>(getRecentActivity());

  const [profile, setProfile] = useState<ProfileType>(defaultProfile);

  const [showProfileForm, setShowProfileForm] = useState(false);

  const [loading, setLoading] = useState(true);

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

          setShowProfileForm(false);
        } else {
          setShowProfileForm(true);
        }
      } catch (error) {
        console.error("Failed to load profile:", error);
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

  // =========================
  // SAVE PROFILE
  // =========================

  const saveProfile = async () => {
    try {
      const response = await authFetch("/profile/save", {
        method: "POST",

        body: JSON.stringify(profile),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Failed to save profile");
      }

      setShowProfileForm(false);

      alert("Profile saved successfully");
    } catch (error) {
      console.error(error);

      alert("Failed to save profile");
    }
  };

  // =========================
  // LOADING
  // =========================

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-cyan-400">
        Loading dashboard...
      </div>
    );
  }

  return (
    <div className="space-y-10">
      {/* PROFILE MODAL */}
      {showProfileForm && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-6">
          <div className="w-full max-w-2xl rounded-3xl border border-cyan-500/20 bg-[#07111f] p-8">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 flex items-center justify-center">
                <User className="text-cyan-400" />
              </div>

              <div>
                <h2 className="text-3xl font-bold">
                  Complete Your HarborIQ Profile
                </h2>

                <p className="text-gray-400 mt-2">
                  Configure your maritime intelligence profile.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {[
                ["firstName", "First Name"],
                ["lastName", "Last Name"],
                ["email", "Email Address"],
                ["role", "Role"],
                ["organization", "Organization"],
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
                  className="bg-white/[0.03] border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-cyan-500"
                />
              ))}
            </div>

            <button
              onClick={saveProfile}
              className="mt-8 w-full bg-cyan-500 hover:bg-cyan-400 transition rounded-2xl py-4 font-semibold text-black"
            >
              Save Maritime Profile
            </button>
          </div>
        </div>
      )}

      {/* HEADER */}
      <div>
        <p className="text-cyan-400 uppercase tracking-[0.3em] text-sm mb-4">
          HarborIQ Command Center
        </p>

        <h1 className="text-5xl font-bold">
          Welcome back,{" "}
          {profile.firstName ? profile.firstName : "Research Analyst"}
        </h1>

        <p className="text-gray-400 mt-4 text-lg max-w-3xl">
          Monitor maritime intelligence, explore Indian ports, and analyze
          vessel activity using geospatial intelligence systems.
        </p>
      </div>

      {/* QUICK ACTIONS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link href="/dashboard/ports">
          <div className="group bg-white/[0.03] border border-white/10 hover:border-cyan-500/30 rounded-3xl p-6 transition cursor-pointer hover:bg-cyan-500/[0.04]">
            <div className="flex items-center justify-between">
              <MapPinned className="text-cyan-400" size={30} />
              <ArrowRight className="text-gray-500 group-hover:text-cyan-400 transition" />
            </div>

            <h2 className="text-2xl font-semibold mt-8">Explore Ports</h2>

            <p className="text-gray-400 mt-3 leading-relaxed">
              Navigate through Indian maritime infrastructure and port
              intelligence systems.
            </p>
          </div>
        </Link>

        <Link href="/dashboard/detections">
          <div className="group bg-white/[0.03] border border-white/10 hover:border-purple-500/30 rounded-3xl p-6 transition cursor-pointer hover:bg-purple-500/[0.04]">
            <div className="flex items-center justify-between">
              <Radar className="text-purple-400" size={30} />
              <ArrowRight className="text-gray-500 group-hover:text-purple-400 transition" />
            </div>

            <h2 className="text-2xl font-semibold mt-8">Detection Activity</h2>

            <p className="text-gray-400 mt-3 leading-relaxed">
              Analyze AI-generated vessel detections and satellite intelligence
              outputs.
            </p>
          </div>
        </Link>

        <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-6">
          <div className="flex items-center justify-between">
            <Clock3 className="text-white" size={30} />
          </div>

          <h2 className="text-2xl font-semibold mt-8">Recent Sessions</h2>

          <p className="text-gray-400 mt-3 leading-relaxed">
            Activity updates are tracked dynamically based on explored ports and
            intelligence interactions.
          </p>
        </div>
      </div>

      {/* RECENT ACTIVITY */}
      <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-8">
        <div className="mb-8">
          <p className="text-cyan-400 uppercase tracking-[0.3em] text-sm">
            Live Activity Feed
          </p>

          <h2 className="text-3xl font-bold mt-3">
            Recent Intelligence Activity
          </h2>
        </div>

        <div className="space-y-5">
          {activities.length === 0 ? (
            <div className="border border-dashed border-white/10 rounded-2xl p-8 text-center">
              <p className="text-gray-400">No recent activity yet.</p>

              <p className="text-gray-500 text-sm mt-2">
                Explore ports to generate live activity.
              </p>
            </div>
          ) : (
            activities.slice(0, 1).map((activity, index) => (
              <div
                key={index}
                className="border border-white/10 rounded-2xl p-5 bg-white/[0.02]"
              >
                <p className="text-sm text-cyan-400">{activity.type}</p>

                <h3 className="text-xl font-semibold mt-2">{activity.title}</h3>

                <p className="text-gray-500 mt-2 text-sm">
                  {activity.timestamp}
                </p>
              </div>
            ))
          )}
        </div>

        <div className="mt-6 flex justify-end">
          <Link
            href="/dashboard/history"
            className="
px-5 py-3
rounded-2xl
bg-cyan-500/10
border
border-cyan-500/20
text-cyan-300
hover:bg-cyan-500/20
transition"
          >
            View Full History
          </Link>
        </div>
      </div>
    </div>
  );
}
