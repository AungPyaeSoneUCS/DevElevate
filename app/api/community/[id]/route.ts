import { NextRequest, NextResponse } from "next/server";
import { getUserFromRequest } from "@/lib/auth";
import { db } from "@/lib/db";
import { getAnswers, getPostById } from "@/lib/queries";
import { apiError } from "@/lib/api";

type Context = { params: Promise<{ id: string }> };

export async function GET(_request: NextRequest, { params }: Context) {
  const { id } = await params;
  const post = getPostById(Number(id));
  if (!post) return apiError("Discussion not found", 404);

  return NextResponse.json({ post, answers: getAnswers(post.id) });
}

export async function DELETE(request: NextRequest, { params }: Context) {
  const user = getUserFromRequest(request);
  if (!user) return apiError("Please sign in", 401);

  const { id } = await params;
  const post = getPostById(Number(id));
  if (!post) return apiError("Discussion not found", 404);
  if (user.role !== "admin" && post.user_id !== user.id) {
    return apiError("You cannot delete this discussion", 403);
  }

  db.prepare("DELETE FROM community_posts WHERE id = ?").run(post.id);
  return NextResponse.json({ ok: true });
}
