import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { apiError, parseBody } from "@/lib/api";
import { getUserFromRequest, hashPassword, verifyPassword } from "@/lib/auth";
import { db } from "@/lib/db";

const schema = z.object({
  currentPassword: z.string().min(1),
  newPassword: z.string().min(8, "New password must be at least 8 characters").max(72),
});

export async function PATCH(request: NextRequest) {
  const user = getUserFromRequest(request);
  if (!user) return apiError("Please sign in", 401);

  const parsed = await parseBody(request, schema);
  if (parsed.error) return parsed.error;

  const row = db.prepare("SELECT password_hash FROM users WHERE id = ?").get(user.id) as {
    password_hash: string;
  };
  if (!verifyPassword(parsed.data.currentPassword, row.password_hash)) {
    return apiError("Current password is incorrect", 401);
  }

  db.prepare("UPDATE users SET password_hash = ? WHERE id = ?").run(
    hashPassword(parsed.data.newPassword),
    user.id,
  );
  return NextResponse.json({ ok: true });
}
