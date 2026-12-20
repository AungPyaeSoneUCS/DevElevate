import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { apiError, parseBody } from "@/lib/api";
import { getUserFromRequest } from "@/lib/auth";
import { db } from "@/lib/db";
import { getFeedback } from "@/lib/queries";

const schema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().toLowerCase().email(),
  subject: z.string().trim().min(3).max(150),
  message: z.string().trim().min(10).max(4000),
});

export async function GET(request: NextRequest) {
  const user = getUserFromRequest(request);
  if (!user || user.role !== "admin") return apiError("Admin access required", 403);
  return NextResponse.json({ messages: getFeedback() });
}

export async function POST(request: NextRequest) {
  const user = getUserFromRequest(request);
  const parsed = await parseBody(request, schema);
  if (parsed.error) return parsed.error;

  const result = db
    .prepare("INSERT INTO feedback (user_id, name, email, subject, message) VALUES (?, ?, ?, ?, ?)")
    .run(
      user?.id ?? null,
      parsed.data.name,
      parsed.data.email,
      parsed.data.subject,
      parsed.data.message,
    );

  return NextResponse.json({ id: Number(result.lastInsertRowid) }, { status: 201 });
}
