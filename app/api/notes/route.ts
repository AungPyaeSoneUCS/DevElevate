import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { apiError, parseBody } from "@/lib/api";
import { getUserFromRequest } from "@/lib/auth";
import { db } from "@/lib/db";
import { getNotes } from "@/lib/queries";
import { slugify } from "@/lib/utils";

const schema = z.object({
  title: z.string().trim().min(3).max(120),
  category: z.string().trim().min(2).max(50),
  summary: z.string().trim().min(10).max(240),
  content: z.string().trim().min(20),
  read_minutes: z.coerce.number().int().min(1).max(120).optional(),
});

export async function GET() {
  return NextResponse.json({ notes: getNotes() });
}

export async function POST(request: NextRequest) {
  const user = getUserFromRequest(request);
  if (!user || user.role !== "admin") return apiError("Admin access required", 403);

  const parsed = await parseBody(request, schema);
  if (parsed.error) return parsed.error;
  const data = parsed.data;
  const slug = slugify(data.title);

  if (db.prepare("SELECT id FROM notes WHERE slug = ?").get(slug)) {
    return apiError("A note with a similar title already exists", 409);
  }

  const result = db
    .prepare(
      "INSERT INTO notes (slug, title, category, summary, content, read_minutes) VALUES (?, ?, ?, ?, ?, ?)",
    )
    .run(slug, data.title, data.category, data.summary, data.content, data.read_minutes ?? 5);

  return NextResponse.json(
    { note: db.prepare("SELECT * FROM notes WHERE id = ?").get(result.lastInsertRowid) },
    { status: 201 },
  );
}
