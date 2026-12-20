import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { apiError, parseBody } from "@/lib/api";
import { getUserFromRequest } from "@/lib/auth";
import { db } from "@/lib/db";
import { getUserById } from "@/lib/queries";

const schema = z.object({
  role: z.enum(["admin", "member"]).optional(),
  bio: z.string().trim().max(300).optional(),
});

type Context = { params: Promise<{ id: string }> };

export async function PATCH(request: NextRequest, { params }: Context) {
  const user = getUserFromRequest(request);
  if (!user || user.role !== "admin") return apiError("Admin access required", 403);

  const { id } = await params;
  const target = getUserById(Number(id));
  if (!target) return apiError("User not found", 404);
  if (target.username === user.username) return apiError("You cannot change your own role");

  const parsed = await parseBody(request, schema);
  if (parsed.error) return parsed.error;

  const fields = Object.entries(parsed.data).filter(([, value]) => value !== undefined);
  if (fields.length > 0) {
    const setClause = fields.map(([key]) => `${key} = ?`).join(", ");
    db.prepare(`UPDATE users SET ${setClause} WHERE id = ?`).run(
      ...fields.map(([, value]) => value),
      target.id,
    );
  }

  return NextResponse.json({ user: getUserById(target.id) });
}

export async function DELETE(request: NextRequest, { params }: Context) {
  const user = getUserFromRequest(request);
  if (!user || user.role !== "admin") return apiError("Admin access required", 403);

  const { id } = await params;
  const target = getUserById(Number(id));
  if (!target) return apiError("User not found", 404);
  if (target.username === user.username) return apiError("You cannot delete your own account");

  db.prepare("DELETE FROM users WHERE id = ?").run(target.id);
  return NextResponse.json({ ok: true });
}
