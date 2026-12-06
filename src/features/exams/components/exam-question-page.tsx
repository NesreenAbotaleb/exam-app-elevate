"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { ChevronLeft, ChevronRight, CircleHelp } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/shared/components/ui/button";
import { Label } from "@/shared/components/ui/label";
import { Progress } from "@/shared/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/shared/components/ui/radio-group";

import PageTemplate from "@/shared/components/page-template/page-template";
import ExamTimer from "./exam-timer";
import { useExamTimer } from "../hooks/use-exam-timer";
import { Exam } from "@/shared/types/diplomas/exam";
import type { SafeQuestion } from "@/shared/types/diplomas/exam";
import { submitExam } from "../api/submit-exam-action.api";
import { useRouter, useParams } from "next/navigation";

type Props = { exam: Exam; questions: SafeQuestion[] };



const ExamQuestionsPage = ({ exam, questions }: Props) => {
  const router = useRouter();
  const examId = exam.id;
  const total = questions.length;
  const { slug } = useParams<{ slug: string }>();

  const progressKey = `exam-progress:${examId}`;
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [startedAt, setStartedAt] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const [isSubmitting, startTransition] = useTransition();
  const submittedRef = useRef(false);

  useEffect(() => {
    let savedStart: string | undefined;
    const saved = localStorage.getItem(progressKey);
    if (saved) {
      try {
        const p = JSON.parse(saved);
        setIndex(Math.min(p.index ?? 0, Math.max(total - 1, 0)));
        setAnswers(p.answers ?? {});
        savedStart = p.startedAt;
      } catch {
        localStorage.removeItem(progressKey);
      }
    }
    setStartedAt(savedStart ?? new Date().toISOString());
    setHydrated(true);
  }, [progressKey, total]);

  useEffect(() => {
    if (hydrated) {
      localStorage.setItem(
        progressKey,
        JSON.stringify({ index, answers, startedAt }),
      );
    }
  }, [hydrated, progressKey, index, answers, startedAt]);

  const handleSubmit = () => {
    if (submittedRef.current || !startedAt) return;
    submittedRef.current = true;

    startTransition(async () => {
      const res = await submitExam({
        examId,
        startedAt,
        answers: Object.entries(answers).map(([questionId, answerId]) => ({
          questionId,
          answerId,
        })),
      });

      if (!res.status) {
        submittedRef.current = false; // allow retry
        toast.error(res.message || "Failed to submit the exam");
        return;
      }

      timer.clear();
      localStorage.removeItem(progressKey);
      sessionStorage.setItem(
        "exam-result",
        JSON.stringify({ ...res.payload, slug }),
      );
      router.replace(`/diplomas/${slug}/exam/result`);
    });
  };

  // always call the latest handleSubmit, so an expiring timer never submits stale answers
  const submitRef = useRef(handleSubmit);
  submitRef.current = handleSubmit;

  const timer = useExamTimer({
    examId,
    durationMinutes: exam.duration,
    onExpire: () => submitRef.current(),
  });

  const q = questions[index];
  if (!q) return null; 
  const isLast = index === total - 1;

  return (
    <PageTemplate
      Header={{ icon: <CircleHelp />, title: exam.title, backButton: true }}
    >
      <div className="bg-white p-6 space-y-6 ">
        {/* top row: title + counter + progress + timer */}
        <div className="flex items-center gap-4">
          <div className="flex-1 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="font-mono text-gray-800 font-normal text-[16px]">
                {slug} - {exam.title}
              </span>
              <span className="font-mono text-[16px] font-normal text-gray-500">
                Question{" "}
                <span className="text-blue-600 text-[14px] font-bold">
                  {index + 1}
                </span>{" "}
                of {total}
              </span>
            </div>
            <Progress
              value={((index + 1) / total) * 100}
              className="h-3 rounded-none bg-muted **:data-[slot=progress-indicator]:bg-blue-600"
            />
          </div>
          <div className="border-s ps-4">
            <ExamTimer remaining={timer.remaining} total={timer.total} />
          </div>
        </div>

        {/* question */}
        <h2 className="text-2xl font-semibold text-blue-600 pt-10 pb-4">
          {q.text}
        </h2>

        <RadioGroup
          value={answers[q.id] ?? ""}
          onValueChange={(v) => setAnswers((a) => ({ ...a, [q.id]: v }))}
          className="gap-2"
        >
          {q.answers.map((a) => (
            <Label
              key={a.id}
              htmlFor={a.id}
              className="flex items-center gap-3 text-gray-800 hover hover:bg-gray-100 px-4 py-3 cursor-pointer font-mono text-sm font-normal h-12.5"
            >
              <RadioGroupItem
                id={a.id}
                value={a.id}
                className="h-4 w-4 focus focus:text-blue-600"
              />
              {a.text}
            </Label>
          ))}
        </RadioGroup>

        {/* nav */}
        <div className="flex gap-4 pt-10">
          <Button
            variant="secondary"
            className="h-11.5 flex-1 bg-gray-100 text-sm font-normal text-gray-800 hover:bg-gray-200 disabled:bg-gray-100 disabled:text-gray-400 disabled:opacity-100"
            disabled={index === 0}
            onClick={() => setIndex((i) => i - 1)}
          >
            <ChevronLeft className="rtl:rotate-180" /> Previous
          </Button>
          <Button
            className="h-11.5 flex-1 bg-blue-600 text-sm font-normal text-white hover:bg-blue-700"
            onClick={isLast ? handleSubmit : () => setIndex((i) => i + 1)}
          >
            {isLast ? "Submit" : "Next"}
            {!isLast && <ChevronRight className="rtl:rotate-180" />}
          </Button>
        </div>
      </div>
    </PageTemplate>
  );
};

export default ExamQuestionsPage;
