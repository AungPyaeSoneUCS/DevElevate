import { NextRequest, NextResponse } from "next/server";
import { getUserFromRequest } from "@/lib/auth";
import { db } from "@/lib/db";
import { getQuizById, getQuestions, getQuizLevels } from "@/lib/queries";
import { apiError } from "@/lib/api";

type Context = { params: Promise<{ id: string }> };

export async function GET(request: NextRequest, { params }: Context) {
  const { id } = await params;
  const quiz = getQuizById(Number(id));
  if (!quiz) return apiError("Quiz not found", 404);

  const levels = getQuizLevels(quiz.id);
  const requested = Number(request.nextUrl.searchParams.get("level") || "0");
  const level = levels.some((l) => l.level === requested) ? requested : (levels[0]?.level ?? 1);
  const questions = getQuestions(quiz.id, level).map(({ answer_index: _answer, ...question }) => question);
  return NextResponse.json({ quiz, questions, levels, level });
}

export async function DELETE(request: NextRequest, { params }: Context) {
  const user = getUserFromRequest(request);
  if (!user || user.role !== "admin") return apiError("Admin access required", 403);

  const { id } = await params;
  db.prepare("DELETE FROM quizzes WHERE id = ?").run(Number(id));
  return NextResponse.json({ ok: true });
}
