import { NextResponse } from "next/server";
import { z } from "zod";
import { apiError, parseBody } from "@/lib/api";
import { applySessionCookie, createSession, hashPassword } from "@/lib/auth";
import { db } from "@/lib/db";
import { getSetting } from "@/lib/settings";

const schema = z.object({
  username: z
    .string()
    .trim()
    .min(3, "Username must be at least 3 characters")
    .max(30)
    .regex(/^[a-zA-Z0-9_]+$/, "Use letters, numbers and underscores only"),
  email: z.string().trim().toLowerCase().email("Enter a valid email address"),
  password: z.string().min(8, "Password must be at least 8 characters").max(72),
});

export async function POST(request: Request) {
  if (getSetting("allow_registration", "true") !== "true") {
    return apiError("Registration is currently disabled", 403);
  }

  const parsed = await parseBody(request, schema);
  if (parsed.error) return parsed.error;
  const { username, email, password } = parsed.data;

  const existing = db
    .prepare("SELECT id FROM users WHERE username = ? OR email = ?")
    .get(username, email);
  if (existing) return apiError("That username or email is already in use", 409);

  try {
    const result = db
      .prepare("INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?)")
      .run(username, email, hashPassword(password));

    const session = createSession(Number(result.lastInsertRowid));
    return applySessionCookie(
      NextResponse.json({
        user: { id: Number(result.lastInsertRowid), username, email, role: "member" },
      }),
      session.token,
      session.expiresAt,
    );
  } catch {
    return apiError("Could not create your account. Please try again.", 500);
  }
}
