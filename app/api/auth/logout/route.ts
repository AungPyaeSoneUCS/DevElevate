import { NextRequest, NextResponse } from "next/server";
import { clearSessionResponse, deleteSession, SESSION_COOKIE } from "@/lib/auth";

export async function POST(request: NextRequest) {
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  if (token) deleteSession(token);
  return clearSessionResponse(NextResponse.json({ ok: true }));
}
