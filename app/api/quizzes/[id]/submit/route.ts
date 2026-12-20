import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { apiError, parseBody } from "@/lib/api";
import { getUserFromRequest } from "@/lib/auth";
import { db } from "@/lib/db";
import { getQuizById, getQuestions } from "@/lib/queries";

const schema = z.object({
  answers: z.array(z.coerce.number().int().min(0)),
  level: z.coerce.number().int().min(1).max(10).optional(),
});

type Context = { params: Promise<{ id: string }> };

export async function POST(request: NextRequest, { params }: Context) {
  const user = getUserFromRequest(request);
  if (!user) return apiError("Please sign in to submit a quiz", 401);

  const { id } = await params;
  const quiz = getQuizById(Number(id));
  if (!quiz) return apiError("Quiz not found", 404);

  const parsed = await parseBody(request, schema);
  if (parsed.error) return parsed.error;

  const questions = getQuestions(quiz.id, parsed.data.level);
  if (questions.length === 0) return apiError("Quiz level not found", 404);
  if (parsed.data.answers.length !== questions.length) {
    return apiError("Answer every question before submitting");
  }

  const results = questions.map((question, index) => ({
    question: question.question,
    correct: question.answer_index === parsed.data.answers[index],
    answer_index: question.answer_index,
    explanation: question.explanation,
    options: question.options,
    level: question.level,
  }));
  const score = results.filter((result) => result.correct).length;

  const attempt = db
    .prepare("INSERT INTO quiz_attempts (user_id, quiz_id, score, total) VALUES (?, ?, ?, ?)")
    .run(user.id, quiz.id, score, questions.length);

  return NextResponse.json({
    attemptId: Number(attempt.lastInsertRowid),
    score,
    total: questions.length,
    level: parsed.data.level ?? null,
    results,
  });
}
