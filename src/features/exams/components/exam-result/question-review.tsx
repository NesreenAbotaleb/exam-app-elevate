import type { QuestionAnalytics } from "@/shared/types/diplomas/submission";
import AnswerRow from "./answer-row";

type Props = { item: QuestionAnalytics };

const QuestionReview = ({ item }: Props) => (
    <div className="space-y-2">
        <h3 className="font-mono text-sm font-semibold text-blue-600">{item.questionText}</h3>

        {/* the wrong pick, only when the student got it wrong */}
        {!item.isCorrect && item.selectedAnswer && (
            <AnswerRow text={item.selectedAnswer.text} variant="wrong" />
        )}
        <AnswerRow
            text={item.correctAnswer?.text ?? ""}
            variant="correct"
            selected={item.isCorrect}
        />
    </div>
);

export default QuestionReview;