"use client";

import { useState } from "react";

import Link from "next/link";

import { useRouter } from "next/navigation";

import AuthLayout from "../../../components/auth/AuthLayout";

import { login, authFetch } from "@/lib/auth";

import { useAuth } from "@/context/AuthContext";

export default function LoginPage() {
  const router = useRouter();

  const { refreshAuth } = useAuth();

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setLoading(true);

      // LOGIN

      await login(email, password);

      // CREATE SESSION

      try {
        await authFetch(
          "/session/start",

          {
            method: "POST",
          },
        );
      } catch (error) {
        console.error(
          "Session start failed:",

          error,
        );
      }

      // REFRESH AUTH

      refreshAuth();

      router.replace("/dashboard");
    } catch (error: unknown) {
      console.error(error);

      if (error instanceof Error) {
        if (error.message.toLowerCase().includes("not found")) {
          alert("Account not found. Please create an account.");

          router.push("/signup");

          return;
        }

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
      title="Welcome Back"
      subtitle="Access your maritime intelligence dashboard."
    >
      <form
        onSubmit={handleLogin}
        className="
space-y-5"
      >
        <div>
          <label
            className="
block
mb-2
text-sm
text-gray-300"
          >
            Email
          </label>

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="
you@example.com"
            className="
w-full
bg-white/5
border
border-white/10
rounded-xl
px-4
py-3
outline-none
focus:border-cyan-400
transition"
          />
        </div>

        <div>
          <label
            className="
block
mb-2
text-sm
text-gray-300"
          >
            Password
          </label>

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="
••••••••"
            className="
w-full
bg-white/5
border
border-white/10
rounded-xl
px-4
py-3
outline-none
focus:border-cyan-400
transition"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="
w-full
bg-cyan-500
hover:bg-cyan-400
disabled:opacity-50
text-black
font-semibold
py-3
rounded-xl
transition"
        >
          {loading ? "Signing In..." : "Sign In"}
        </button>
      </form>

      <p
        className="
text-gray-400
text-sm
mt-6
text-center"
      >
        Don&apos;t have an account?{" "}
        <Link
          href="/signup"
          className="
text-cyan-400
hover:text-cyan-300"
        >
          Create account
        </Link>
      </p>
    </AuthLayout>
  );
}
