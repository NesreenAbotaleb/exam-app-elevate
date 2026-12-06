
export type Exam = {
    id: string;
    title: string;
    description: string;
    image: string;
    duration: number;
    questionsCount: number;
    diplomaId: string;
    diploma: { id: string; title: string };
    immutable: boolean;
    createdAt: string;
    updatedAt: string;
};

export type Answer = {
  id: string;
  text: string;
  isCorrect: boolean;
};

export type Question = {
  id: string;
  text: string;
  examId: string;
  immutable: boolean;
  createdAt: string;
  updatedAt: string;
  answers: Answer[];
  exam: {
    id: string;
    title: string;
  };
};

export type SafeAnswer = Omit<Answer, "isCorrect">;

export type SafeQuestion = Omit<Question, "answers"> & {
  answers: SafeAnswer[];
};