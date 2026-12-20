import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { apiError, parseBody } from "@/lib/api";
import { getUserFromRequest } from "@/lib/auth";
import { db } from "@/lib/db";
import { getQuizzes } from "@/lib/queries";

const questionSchema = z.object({
  question: z.string().trim().min(5),
  options: z.array(z.string().trim().min(1)).min(2).max(6),
  answer_index: z.coerce.number().int().min(0),
  explanation: z.string().trim().default(""),
});

const schema = z.object({
  title: z.string().trim().min(3).max(120),
  description: z.string().trim().min(5).max(300),
  category: z.string().trim().min(2).max(50),
  difficulty: z.enum(["Beginner", "Intermediate", "Advanced"]),
  questions: z.array(questionSchema).min(1).max(30),
});

export async function GET() {
  return NextResponse.json({ quizzes: getQuizzes() });
}

export async function POST(request: NextRequest) {
  const user = getUserFromRequest(request);
  if (!user || user.role !== "admin") return apiError("Admin access required", 403);

  const parsed = await parseBody(request, schema);
  if (parsed.error) return parsed.error;
  const data = parsed.data;

  if (data.questions.some((q) => q.answer_index >= q.options.length)) {
    return apiError("A question has an invalid correct answer");
  }

  const create = db.transaction(() => {
    const result = db
      .prepare("INSERT INTO quizzes (title, description, category, difficulty) VALUES (?, ?, ?, ?)")
      .run(data.title, data.description, data.category, data.difficulty);
    const insertQuestion = db.prepare(
      "INSERT INTO questions (quiz_id, question, options_json, answer_index, explanation) VALUES (?, ?, ?, ?, ?)",
    );
    for (const question of data.questions) {
      insertQuestion.run(
        result.lastInsertRowid,
        question.question,
        JSON.stringify(question.options),
        question.answer_index,
        question.explanation,
      );
    }
    return Number(result.lastInsertRowid);
  });

  const id = create();
  return NextResponse.json({ id }, { status: 201 });
}
