import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { apiError, parseBody } from "@/lib/api";
import { getUserFromRequest } from "@/lib/auth";
import { db } from "@/lib/db";
import { getCommunityPosts } from "@/lib/queries";

const schema = z.object({
  title: z.string().trim().min(8, "Add a more descriptive title").max(150),
  body: z.string().trim().min(15, "Add a little more detail").max(4000),
  tags: z.array(z.string().trim().min(1).max(24)).max(5).default([]),
});

export async function GET() {
  return NextResponse.json({ posts: getCommunityPosts() });
}

export async function POST(request: NextRequest) {
  const user = getUserFromRequest(request);
  if (!user) return apiError("Please sign in to post a question", 401);

  const parsed = await parseBody(request, schema);
  if (parsed.error) return parsed.error;

  const result = db
    .prepare("INSERT INTO community_posts (user_id, title, body, tags_json) VALUES (?, ?, ?, ?)")
    .run(user.id, parsed.data.title, parsed.data.body, JSON.stringify(parsed.data.tags));

  return NextResponse.json({ id: Number(result.lastInsertRowid) }, { status: 201 });
}
