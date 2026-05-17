"use client";

import { useState } from "react";

import Link from "next/link";

import { useRouter } from "next/navigation";

import AuthLayout from "../../../components/auth/AuthLayout";

import { signup } from "@/lib/auth";

import { useAuth } from "@/context/AuthContext";

export default function SignupPage() {
  const router = useRouter();

  const { refreshAuth } = useAuth();

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const [passwordStrength, setPasswordStrength] = useState("");

  const checkPasswordStrength = (password: string) => {
    let strength = 0;

    if (password.length >= 8) strength++;

    if (/[A-Z]/.test(password)) strength++;

    if (/[a-z]/.test(password)) strength++;

    if (/[0-9]/.test(password)) strength++;

    if (/[^A-Za-z0-9]/.test(password)) strength++;

    if (strength <= 2) {
      setPasswordStrength("Weak");
    } else if (strength <= 4) {
      setPasswordStrength("Medium");
    } else {
      setPasswordStrength("Strong");
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please fill all fields");

      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match");

      return;
    }

    try {
      setLoading(true);

      await signup(email, password);

      // IMPORTANT
      refreshAuth();

      alert("Account created successfully");

      router.replace("/dashboard");
    } catch (error: unknown) {
      console.error(error);

      if (error instanceof Error) {
        alert(error.message);
      } else {
        alert("Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Create Account"
      subtitle="Join the HarborIQ intelligence platform."
    >
      <form onSubmit={handleSignup} className="space-y-5">
        {/* EMAIL */}
        <div>
          <label className="block mb-2 text-sm text-gray-300">Email</label>

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-cyan-400 transition"
          />
        </div>

        {/* PASSWORD */}
        <div>
          <label className="block mb-2 text-sm text-gray-300">Password</label>

          <input
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);

              checkPasswordStrength(e.target.value);
            }}
            placeholder="••••••••"
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-cyan-400 transition"
          />

          {password && (
            <p
              className={`mt-2 text-sm ${
                passwordStrength === "Weak"
                  ? "text-red-400"
                  : passwordStrength === "Medium"
                    ? "text-yellow-400"
                    : "text-emerald-400"
              }`}
            >
              Password Strength: {passwordStrength}
            </p>
          )}
        </div>

        {/* CONFIRM PASSWORD */}
        <div>
          <label className="block mb-2 text-sm text-gray-300">
            Confirm Password
          </label>

          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-cyan-400 transition"
          />
        </div>

        {/* REQUIREMENTS */}
        <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-4 text-sm text-gray-400 space-y-1">
          <p>Password must contain:</p>

          <p>• Minimum 8 characters</p>

          <p>• One uppercase letter</p>

          <p>• One lowercase letter</p>

          <p>• One number</p>

          <p>• One special character</p>
        </div>

        {/* SUBMIT */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-cyan-500 hover:bg-cyan-400 disabled:opacity-50 text-black font-semibold py-3 rounded-xl transition"
        >
          {loading ? "Creating Account..." : "Create Account"}
        </button>
      </form>

      <p className="text-gray-400 text-sm mt-6 text-center">
        Already have an account?{" "}
        <Link
          href="/login"
          className="text-cyan-400 hover:text-cyan-300 transition"
        >
          Sign In
        </Link>
      </p>
    </AuthLayout>
  );
}
