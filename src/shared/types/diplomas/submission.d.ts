export type SubmitExamInput = {
  examId: string;
  startedAt: string; // ISO string
  answers: { questionId: string; answerId: string }[];
};

export type Submission = {
  id: string;
  userId: string;
  examId: string;
  examTitle: string;
  exam: { id: string; title: string; duration: number };
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  wrongAnswers: number;
  startedAt: string;
  submittedAt: string;
  createdAt: string;
  updatedAt: string;
};

export type QuestionAnalytics = {
  questionId: string;
  questionText: string;
  selectedAnswer: { id: string; text: string } | null; // adjust to the real shape
  isCorrect: boolean;
  correctAnswer: { id: string; text: string } | null; // adjust to the real shape
};

export type SubmitExamPayload = {
  submission: Submission;
  analytics: QuestionAnalytics[];
};

export type StoredExamResult = SubmitExamPayload & { slug: string };