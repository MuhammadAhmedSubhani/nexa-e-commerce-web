import type { Metadata } from "next";
import { AuthForm } from "@/components/auth/AuthForm";
export const metadata: Metadata = { title: "Create an account" };
export default async function RegisterPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  const redirectTo = typeof params.next === "string" ? params.next : "/account";
  return <div className="auth-wrap"><div className="auth-visual"><span className="eyebrow">A LITTLE MORE NEXA</span><h2>Good choices, made simple.</h2><p>Create an account for a smoother checkout and one place to follow your orders.</p></div><div className="auth-panel"><span className="eyebrow">JOIN THE COMMUNITY</span><h1>Create your account.</h1><p>Just a few details and you’re ready to go.</p><AuthForm mode="register" redirectTo={redirectTo}/></div></div>;
}
