import type { Metadata } from "next";
import { AuthForm } from "@/components/auth/AuthForm";
export const metadata: Metadata = { title: "Sign in" };
export default async function LoginPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  const redirectTo = typeof params.next === "string" ? params.next : "/account";
  return <div className="auth-wrap"><div className="auth-visual"><span className="eyebrow">WELCOME BACK</span><h2>Your next good find is just around the corner.</h2><p>Sign in to see your orders, save your details and make checkout easier.</p></div><div className="auth-panel"><span className="eyebrow">YOUR NEXA ACCOUNT</span><h1>Welcome back.</h1><p>Sign in with your email and password to continue.</p><AuthForm mode="login" redirectTo={redirectTo}/></div></div>;
}
