import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { apiError, parseBody } from "@/lib/api";
import { getUserFromRequest } from "@/lib/auth";
import { db } from "@/lib/db";

const schema = z.object({
  username: z
    .string()
    .trim()
    .min(3)
    .max(30)
    .regex(/^[a-zA-Z0-9_]+$/, "Use letters, numbers and underscores only")
    .optional(),
  email: z.string().trim().toLowerCase().email().optional(),
  bio: z.string().trim().max(300).optional(),
});

export async function PATCH(request: NextRequest) {
  const user = getUserFromRequest(request);
  if (!user) return apiError("Please sign in", 401);

  const parsed = await parseBody(request, schema);
  if (parsed.error) return parsed.error;
  const data = parsed.data;

  if (data.username && data.username !== user.username) {
    const taken = db.prepare("SELECT id FROM users WHERE username = ?").get(data.username);
    if (taken) return apiError("That username is taken", 409);
  }
  if (data.email && data.email !== user.email) {
    const taken = db.prepare("SELECT id FROM users WHERE email = ?").get(data.email);
    if (taken) return apiError("That email is already in use", 409);
  }

  const fields = Object.entries(data).filter(([, value]) => value !== undefined);
  if (fields.length > 0) {
    const setClause = fields.map(([key]) => `${key} = ?`).join(", ");
    db.prepare(`UPDATE users SET ${setClause} WHERE id = ?`).run(
      ...fields.map(([, value]) => value),
      user.id,
    );
  }

  return NextResponse.json({
    user: db
      .prepare("SELECT id, username, email, role, bio, created_at FROM users WHERE id = ?")
      .get(user.id),
  });
}
