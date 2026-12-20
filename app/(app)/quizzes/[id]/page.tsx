import { notFound } from "next/navigation";
import QuizRunner from "@/components/quizzes/QuizRunner";
import { getQuizById, getQuestions, getQuizLevels } from "@/lib/queries";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const quiz = getQuizById(Number(id));
  return { title: quiz?.title ?? "Quiz" };
}

export default async function QuizPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ level?: string }>;
}) {
  const { id } = await params;
  const { level: levelParam } = await searchParams;
  const quiz = getQuizById(Number(id));
  if (!quiz || !Number.isInteger(Number(id))) notFound();

  const levels = getQuizLevels(quiz.id);
  const requested = Number(levelParam || "0");
  const level = levels.some((l) => l.level === requested) ? requested : (levels[0]?.level ?? 1);
  const questions = getQuestions(quiz.id, level).map(({ answer_index: _answerIndex, ...question }) => question);

  return <QuizRunner quiz={quiz} questions={questions} levels={levels} level={level} />;
}
