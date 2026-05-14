import { getQuizById, createQuiz } from "../../models/quiz.model";
import { getQuestionsByQuizId, createQuestion } from "../../models/questions.model";
import { getAnswersByQuestionId, createAnswer } from "../../models/answers.model";

export const fetchFullQuiz = async (id: string) => {
    const quiz = await getQuizById(id);
    if (!quiz) return null;

    const questions = await getQuestionsByQuizId(id);
    const questionsWithAnswers = await Promise.all(
        questions.map(async (q: any) => {
            const answers = await getAnswersByQuestionId(q.id);
            return { ...q, answers };
        })
    );

    return { ...quiz, questions: questionsWithAnswers };
};

export const createFullQuizService = async (title: string, questions: any[]) => {
    const newQuiz: any = await createQuiz(title);
    const quizId = newQuiz.id;

    for (const q of questions) {
        const questionId = await createQuestion(quizId, q.text);
        for (const a of q.answers) {
            await createAnswer(questionId, a.text, a.isCorrect);
        }
    }
    return quizId;
};
