import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { apiError, parseBody } from "@/lib/api";
import { getUserFromRequest } from "@/lib/auth";
import { db } from "@/lib/db";
import { getPostById } from "@/lib/queries";

const schema = z.object({
  body: z.string().trim().min(5, "Write at least a few words").max(4000),
});

type Context = { params: Promise<{ id: string }> };

export async function POST(request: NextRequest, { params }: Context) {
  const user = getUserFromRequest(request);
  if (!user) return apiError("Please sign in to answer", 401);

  const { id } = await params;
  const post = getPostById(Number(id));
  if (!post) return apiError("Discussion not found", 404);

  const parsed = await parseBody(request, schema);
  if (parsed.error) return parsed.error;

  const result = db
    .prepare("INSERT INTO community_answers (post_id, user_id, body) VALUES (?, ?, ?)")
    .run(post.id, user.id, parsed.data.body);

  return NextResponse.json({ id: Number(result.lastInsertRowid) }, { status: 201 });
}
