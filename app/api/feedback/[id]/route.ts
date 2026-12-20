import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { apiError, parseBody } from "@/lib/api";
import { getUserFromRequest } from "@/lib/auth";
import { db } from "@/lib/db";

const schema = z.object({ status: z.enum(["open", "resolved"]) });
type Context = { params: Promise<{ id: string }> };

export async function PATCH(request: NextRequest, { params }: Context) {
  const user = getUserFromRequest(request);
  if (!user || user.role !== "admin") return apiError("Admin access required", 403);

  const parsed = await parseBody(request, schema);
  if (parsed.error) return parsed.error;

  const { id } = await params;
  db.prepare("UPDATE feedback SET status = ? WHERE id = ?").run(parsed.data.status, Number(id));
  return NextResponse.json({ ok: true });
}

export async function DELETE(request: NextRequest, { params }: Context) {
  const user = getUserFromRequest(request);
  if (!user || user.role !== "admin") return apiError("Admin access required", 403);

  const { id } = await params;
  db.prepare("DELETE FROM feedback WHERE id = ?").run(Number(id));
  return NextResponse.json({ ok: true });
}
