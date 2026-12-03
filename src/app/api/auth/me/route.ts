import { NextResponse } from "next/server";
import { getSession } from "@/features/auth/session";
export async function GET() { return NextResponse.json({ user: await getSession() }); }
