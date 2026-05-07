"use client";

import { useState } from "react";

import Link from "next/link";

import { useRouter } from "next/navigation";

import { FirebaseError } from "firebase/app";

import { signup, loginWithGoogle } from "@/lib/auth";

import { FcGoogle } from "react-icons/fc";

export default function SignupPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }

    if (password.length < 6) {
      alert("Password must be at least 6 characters");

      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      setLoading(true);

      await signup(email, password);

      router.push("/dashboard");
    } catch (error: unknown) {
      console.error(error);

      if (error instanceof FirebaseError) {
        switch (error.code) {
          case "auth/email-already-in-use":
            alert("Account already exists");
            break;

          case "auth/invalid-email":
            alert("Invalid email");
            break;

          case "auth/weak-password":
            alert("Weak password");
            break;

          default:
            alert(error.message);
        }
      } else {
        alert("Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    try {
      setLoading(true);

      await loginWithGoogle();

      router.push("/dashboard");
    } catch (error) {
      console.error(error);

      alert("Google sign-in failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-6">
      <div className="w-full max-w-md bg-white/5 border border-white/10 backdrop-blur-2xl rounded-3xl p-8 shadow-2xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            HarborIQ
          </h1>

          <p className="text-gray-400 mt-3">Create your intelligence account</p>
        </div>

        <form onSubmit={handleSignup} className="space-y-5">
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

          <div>
            <label className="block mb-2 text-sm text-gray-300">Password</label>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-cyan-400 transition"
            />
          </div>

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

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-cyan-500 hover:bg-cyan-400 disabled:opacity-50 text-black font-semibold py-3 rounded-xl transition"
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        <div className="my-6 flex items-center gap-3">
          <div className="h-px bg-white/10 flex-1" />

          <span className="text-sm text-gray-500">OR</span>

          <div className="h-px bg-white/10 flex-1" />
        </div>

        <button
          onClick={handleGoogleSignup}
          disabled={loading}
          className="w-full border border-white/10 bg-white/5 hover:bg-white/10 py-3 rounded-xl transition flex items-center justify-center gap-3 disabled:opacity-50"
        >
          <FcGoogle size={24} />
          Continue with Google
        </button>

        <p className="text-gray-400 text-sm mt-6 text-center">
          Already have an account?{" "}
          <Link
            href="/login"
            className="text-cyan-400 hover:text-cyan-300 transition"
          >
            Sign In
          </Link>
        </p>
      </div>
    </main>
  );
}
