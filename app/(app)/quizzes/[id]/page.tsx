import { notFound } from "next/navigation";
import QuizRunner from "@/components/quizzes/QuizRunner";
import { getQuizById, getQuestions } from "@/lib/queries";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const quiz = getQuizById(Number(id));
  return { title: quiz?.title ?? "Quiz" };
}

export default async function QuizPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const quiz = getQuizById(Number(id));
  if (!quiz || !Number.isInteger(Number(id))) notFound();

  const questions = getQuestions(quiz.id).map(({ answer_index: _answerIndex, ...question }) => question);
  return <QuizRunner quiz={quiz} questions={questions} />;
}
