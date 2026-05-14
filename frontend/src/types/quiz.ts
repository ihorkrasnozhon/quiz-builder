export type Answer = {
  id?: number;
  text: string;
  isCorrect: boolean;
};

export type Question = {
  id?: number;
  text: string;
  type: 'boolean' | 'input' | 'checkbox';
  answers: Answer[];
};

export type Quiz = {
  id?: number;
  title: string;
  questions?: Question[];
  questions_count?: number;
};

export type AnswerDB = {
  id: number;
  text: string;
  is_correct: number;
  question_id: number;
};

export type QuestionDB = {
  id: number;
  text: string;
  quiz_id: number;
  type: 'boolean' | 'input' | 'checkbox';
  answers: AnswerDB[];
};

export type QuizDB = {
  id: number;
  title: string;
  questions: QuestionDB[];
  questions_count?: number;
};
