import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { apiError, parseBody } from "@/lib/api";
import { getUserFromRequest } from "@/lib/auth";
import { db } from "@/lib/db";
import { getNoteBySlug } from "@/lib/queries";

const schema = z.object({
  title: z.string().trim().min(3).max(120).optional(),
  category: z.string().trim().min(2).max(50).optional(),
  summary: z.string().trim().min(10).max(240).optional(),
  content: z.string().trim().min(20).optional(),
  read_minutes: z.coerce.number().int().min(1).max(120).optional(),
});

type Context = { params: Promise<{ slug: string }> };

export async function GET(_request: NextRequest, { params }: Context) {
  const { slug } = await params;
  const note = getNoteBySlug(slug);
  if (!note) return apiError("Note not found", 404);
  return NextResponse.json({ note });
}

export async function PATCH(request: NextRequest, { params }: Context) {
  const user = getUserFromRequest(request);
  if (!user || user.role !== "admin") return apiError("Admin access required", 403);

  const { slug } = await params;
  if (!getNoteBySlug(slug)) return apiError("Note not found", 404);

  const parsed = await parseBody(request, schema);
  if (parsed.error) return parsed.error;
  const data = parsed.data;

  const fields = Object.entries(data).filter(([, value]) => value !== undefined);
  if (fields.length === 0) return apiError("Nothing to update");

  const setClause = fields.map(([key]) => `${key} = ?`).join(", ");
  db.prepare(`UPDATE notes SET ${setClause}, updated_at = datetime('now') WHERE slug = ?`).run(
    ...fields.map(([, value]) => value),
    slug,
  );

  return NextResponse.json({ note: getNoteBySlug(slug) });
}

export async function DELETE(request: NextRequest, { params }: Context) {
  const user = getUserFromRequest(request);
  if (!user || user.role !== "admin") return apiError("Admin access required", 403);

  const { slug } = await params;
  db.prepare("DELETE FROM notes WHERE slug = ?").run(slug);
  return NextResponse.json({ ok: true });
}
