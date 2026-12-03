"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

type Mode = "login" | "register";

export function AuthForm({ mode, redirectTo = "/account" }: { mode: Mode; redirectTo?: string }) {
  const router = useRouter();
  const next = redirectTo.startsWith("/") && !redirectTo.startsWith("//") ? redirectTo : "/account";
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);
    const form = new FormData(event.currentTarget);
    const payload: Record<string, string> = {
      email: String(form.get("email") || ""),
      password: String(form.get("password") || ""),
    };
    if (mode === "register") payload.name = String(form.get("name") || "");
    try {
      const response = await fetch(`/api/auth/${mode === "login" ? "login" : "register"}`, {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Authentication failed.");
      router.push(next);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return <form className="auth-form" onSubmit={handleSubmit}>
    {mode === "register" && <label className="field">Full name<input name="name" required minLength={2} maxLength={80} placeholder="Your name" /></label>}
    <label className="field">Email address<input name="email" type="email" required placeholder="you@example.com" autoComplete="email" /></label>
    <label className="field">Password<input name="password" type="password" required minLength={mode === "register" ? 8 : 1} maxLength={72} placeholder={mode === "register" ? "At least 8 characters" : "Your password"} autoComplete={mode === "register" ? "new-password" : "current-password"} /></label>
    {error && <p className="form-error" role="alert">{error}</p>}
    <button className="button button-dark button-wide" disabled={loading}>{loading ? "Please wait…" : mode === "login" ? "Sign in" : "Create account"}</button>
    <p className="auth-switch">{mode === "login" ? "New to Nexa?" : "Already have an account?"} <Link href={mode === "login" ? "/register" : "/login"}>{mode === "login" ? "Create an account" : "Sign in"}</Link></p>
  </form>;
}
