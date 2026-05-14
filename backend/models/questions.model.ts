import {Question} from "./types/types";
import db from "../src/db/database";

export const getQuestionsByQuizId = (quizId: string): Promise<Question[]> => {
    return new Promise((resolve, reject) => {
        db.all(
            `SELECT * FROM questions WHERE quiz_id = ?`,
            [quizId],
            (err, rows: Question[]) => {
                if (err) return reject(err);
                resolve(rows);
            }
        );
    });
};

export const createQuestion = (quizId: { id: number; title: string }, text: string) => {
    return new Promise<number>((resolve, reject) => {
        db.run(
            `INSERT INTO questions(text, quiz_id) VALUES(?, ?)`,
            [text, quizId],
            function (err) {
                if (err) return reject(err);
                resolve((this as any).lastID);
            }
        );
    });
};
