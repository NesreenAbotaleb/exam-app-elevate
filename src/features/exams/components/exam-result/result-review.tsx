import type { QuestionAnalytics } from "@/shared/types/diplomas/submission";
import QuestionReview from "./question-review";

type Props = { analytics: QuestionAnalytics[] };

const ResultReview = ({ analytics }: Props) => (
    <div className="max-h-80 space-y-4 overflow-y-auto border border-dashed border-blue-200 p-3">
        {analytics.map((item) => (
            <QuestionReview key={item.questionId} item={item} />
        ))}
    </div>
);

export default ResultReview;