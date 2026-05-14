export type Quiz = {
    id: number;
    title: string;
    questions_count?: number;
};

export type Question = {
    id: number;
    text: string;
    quiz_id: number;
};

export type Answer = {
    id: number;
    text: string;
    is_correct: number;
    question_id: number;
};
