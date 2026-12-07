import { getExam } from "@/features/exams/api/get-exam.api"; // adjust to where getExam lives
import { getQuestions } from "@/features/exams/api/get-exam-questions.api";
import ExamQuestionsPage from "@/features/exams/components/exam-question-page";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { SafeQuestion } from "@/shared/types/diplomas/exam";

type Props = { params: Promise<{ slug: string }> };

async function getExamIdOrRedirect(slug: string) {
  const examId = (await cookies()).get("exam-id")?.value;
  if (!examId) redirect(`/diplomas/${slug}`);
  return examId;
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const examId = await getExamIdOrRedirect(slug);

  const [exam, questions] = await Promise.all([
    getExam(examId),
    getQuestions(examId),
  ]);
//   console.log("Page exam", exam);

  const safeQuestions: SafeQuestion[] = questions.map((q) => ({
    ...q,
    answers: q.answers.map((a) => ({ id: a.id, text: a.text })),
  }));

  return <ExamQuestionsPage exam={exam} questions={safeQuestions} />;
}
