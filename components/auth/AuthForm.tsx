"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight, Eye, EyeOff, GraduationCap, Loader2 } from "lucide-react";

export default function AuthForm({
  mode,
  next,
}: {
  mode: "login" | "register";
  next?: string;
}) {
  const router = useRouter();
  const isLogin = mode === "login";
  const [identifier, setIdentifier] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function useDemo(username: string, demoPassword: string) {
    setIdentifier(username);
    setPassword(demoPassword);
    setError("");
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch(`/api/auth/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          isLogin
            ? { identifier, password }
            : { username, email, password },
        ),
      });
      const payload = await response.json();
      if (!response.ok) {
        setError(payload.error ?? "Something went wrong. Please try again.");
        return;
      }
      router.push(next || "/dashboard");
      router.refresh();
    } catch {
      setError("Could not reach the server. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12">
      <div className="w-full max-w-md">
        <Link href="/" className="mb-8 flex items-center justify-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white">
            <GraduationCap className="h-5 w-5" />
          </span>
          <span className="text-xl font-bold tracking-tight text-slate-900">DevElevate</span>
        </Link>

        <div className="card p-7 sm:p-8">
          <h1 className="text-2xl font-bold text-slate-900">
            {isLogin ? "Welcome back" : "Create your account"}
          </h1>
          <p className="muted mt-2">
            {isLogin
              ? "Sign in to continue your learning journey."
              : "Join the workspace in less than a minute."}
          </p>

          <form onSubmit={submit} className="mt-7 space-y-5">
            {isLogin ? (
              <div>
                <label className="label" htmlFor="identifier">Username or email</label>
                <input
                  id="identifier"
                  className="input"
                  autoComplete="username"
                  placeholder="yourname"
                  value={identifier}
                  onChange={(event) => setIdentifier(event.target.value)}
                  required
                />
              </div>
            ) : (
              <>
                <div>
                  <label className="label" htmlFor="username">Username</label>
                  <input
                    id="username"
                    className="input"
                    autoComplete="username"
                    placeholder="yourname"
                    value={username}
                    onChange={(event) => setUsername(event.target.value)}
                    required
                    minLength={3}
                  />
                </div>
                <div>
                  <label className="label" htmlFor="email">Email</label>
                  <input
                    id="email"
                    type="email"
                    className="input"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                  />
                </div>
              </>
            )}

            <div>
              <div className="flex items-center justify-between gap-3">
                <label className="label" htmlFor="password">Password</label>
                {isLogin && (
                  <button
                    type="button"
                    className="mb-1.5 inline-flex items-center gap-1 text-xs font-medium text-brand-600 hover:text-brand-700"
                    onClick={() => setShowPassword((visible) => !visible)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                    {showPassword ? "Hide" : "Show"}
                  </button>
                )}
              </div>
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                className="input"
                autoComplete={isLogin ? "current-password" : "new-password"}
                placeholder="At least 8 characters"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
                minLength={8}
              />
            </div>

            {error && (
              <p className="rounded-xl bg-rose-50 px-3 py-2.5 text-sm text-rose-700">{error}</p>
            )}

            <button type="submit" className="btn-primary w-full" disabled={loading}>
              {loading ? (
                <><Loader2 className="h-4 w-4 animate-spin" /> Please wait…</>
              ) : (
                <>{isLogin ? "Sign in" : "Create account"} <ArrowRight className="h-4 w-4" /></>
              )}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-500">
            {isLogin ? "New here?" : "Already have an account?"}{" "}
            <Link
              href={isLogin ? "/register" : "/login"}
              className="font-semibold text-brand-600 hover:text-brand-700"
            >
              {isLogin ? "Create an account" : "Sign in"}
            </Link>
          </p>
        </div>

        {isLogin && (
          <div className="mt-5 rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-4 text-xs leading-6 text-slate-500">
            <p className="font-semibold text-slate-700">Demo accounts</p>
            <p className="mb-1">Click <strong>Use</strong> to fill the exact credentials.</p>
            <div className="flex items-center justify-between gap-3">
              <p>Admin — <code className="text-brand-700">AungPyaeSoneUCS</code> / <code>Admin@12345</code></p>
              <button
                type="button"
                className="btn-secondary px-2.5 py-1 text-xs"
                onClick={() => useDemo("AungPyaeSoneUCS", "Admin@12345")}
              >
                Use
              </button>
            </div>
            <div className="flex items-center justify-between gap-3">
              <p>Member — <code className="text-brand-700">demo</code> / <code>Demo@12345</code></p>
              <button
                type="button"
                className="btn-secondary px-2.5 py-1 text-xs"
                onClick={() => useDemo("demo", "Demo@12345")}
              >
                Use
              </button>
            </div>
          </div>
        )}

        <p className="mt-6 text-center">
          <Link href="/" className="text-sm text-slate-500 hover:text-brand-600">← Back to home</Link>
        </p>
      </div>
    </div>
  );
}
