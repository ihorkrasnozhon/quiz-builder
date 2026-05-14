import {Answer} from "./types/types";
import db from "../src/db/database";

export const getAnswersByQuestionId = (questionId: number): Promise<Answer[]> => {
    return new Promise((resolve, reject) => {
        db.all(
            `SELECT * FROM answers WHERE question_id = ?`,
            [questionId],
            (err, rows: Answer[]) => {
                if (err) return reject(err);
                resolve(rows);
            }
        );
    });
};

export const createAnswer = (
    questionId: number,
    text: string,
    isCorrect: boolean
) => {
    return new Promise((resolve, reject) => {
        db.run(
            `INSERT INTO answers(text, is_correct, question_id) VALUES(?, ?, ?)`,
            [text, isCorrect ? 1 : 0, questionId],
            function (err) {
                if (err) return reject(err);
                resolve(this.lastID);
            }
        );
    });
};
