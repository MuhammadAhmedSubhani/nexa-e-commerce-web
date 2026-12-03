import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import type { SessionUser } from "@/types";

const COOKIE_NAME = "nexa_session";
const secretValue = process.env.AUTH_SECRET;
if (process.env.NODE_ENV === "production" && (!secretValue || secretValue.length < 32)) {
  throw new Error("AUTH_SECRET must be set to a random value of at least 32 characters in production.");
}
const secret = new TextEncoder().encode(secretValue || "local-development-secret-change-this-before-deploying-123456");
const maxAge = 60 * 60 * 24 * 7;

export async function createSession(user: SessionUser) {
  const token = await new SignJWT({ name: user.name, email: user.email, role: user.role })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(user.id)
    .setIssuedAt()
    .setExpirationTime(`${maxAge}s`)
    .sign(secret);

  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge,
  });
}

export async function destroySession() {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}

export async function getSession(): Promise<SessionUser | null> {
  const token = (await cookies()).get(COOKIE_NAME)?.value;
  if (!token) return null;

  try {
    const { payload } = await jwtVerify(token, secret);
    if (!payload.sub || typeof payload.name !== "string" || typeof payload.email !== "string") return null;
    return {
      id: payload.sub,
      name: payload.name,
      email: payload.email,
      role: payload.role === "ADMIN" ? "ADMIN" : "CUSTOMER",
    };
  } catch {
    return null;
  }
}
