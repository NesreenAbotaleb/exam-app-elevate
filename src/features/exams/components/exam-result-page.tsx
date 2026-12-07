"use client";

import { CircleHelp } from "lucide-react";

import PageTemplate from "@/shared/components/page-template/page-template";
import { useExamResult } from "./../hooks/use-exam-result";
import ResultProgress from "./exam-result/result-progress";
import ResultChart from "./exam-result/result-chart";
import ResultReview from "./exam-result/result-review";
import ResultActions from "./exam-result/result-action";


const ExamResultPage = () => {
    const result = useExamResult();

    if (!result) return null; // swap for a skeleton

    const { submission, analytics, slug } = result;
    const { examTitle, totalQuestions, correctAnswers, wrongAnswers } = submission;

    return (
        <PageTemplate Header={{ icon: <CircleHelp />, title: `${examTitle} Questions` }}>
            <div className="space-y-6 bg-white p-6">
                <ResultProgress title={examTitle} total={totalQuestions} slug={slug} />

                <h2 className="font-mono text-xl font-semibold text-blue-600">Results:</h2>

                <div className="grid gap-4 md:grid-cols-[260px_1fr]">
                    <ResultChart
                        correct={correctAnswers}
                        wrong={wrongAnswers}
                        total={totalQuestions}
                    />
                    <ResultReview analytics={analytics} />
                </div>

                <ResultActions slug={slug} id={result.submission.examId} />
            </div>
        </PageTemplate>
    );
};

export default ExamResultPage;