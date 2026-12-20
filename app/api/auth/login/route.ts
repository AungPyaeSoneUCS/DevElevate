import { NextResponse } from "next/server";
import { z } from "zod";
import { apiError, parseBody } from "@/lib/api";
import { applySessionCookie, createSession, verifyPassword } from "@/lib/auth";
import { db } from "@/lib/db";

const schema = z.object({
  identifier: z.string().trim().min(1, "Enter your username or email"),
  password: z.string().min(1, "Enter your password"),
});

type LoginRow = {
  id: number;
  username: string;
  email: string;
  role: "admin" | "member";
  password_hash: string;
};

export async function POST(request: Request) {
  const parsed = await parseBody(request, schema);
  if (parsed.error) return parsed.error;

  const identifier = parsed.data.identifier.toLowerCase();
  const user = db
    .prepare("SELECT id, username, email, role, password_hash FROM users WHERE lower(username) = ? OR lower(email) = ?")
    .get(identifier, identifier) as LoginRow | undefined;

  if (!user || !verifyPassword(parsed.data.password, user.password_hash)) {
    return apiError("Invalid username/email or password", 401);
  }

  const session = createSession(user.id);
  return applySessionCookie(
    NextResponse.json({
      user: { id: user.id, username: user.username, email: user.email, role: user.role },
    }),
    session.token,
    session.expiresAt,
  );
}
