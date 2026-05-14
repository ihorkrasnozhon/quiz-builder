import db from '../src/db/database';
import { Quiz} from './types/types';


export const getQuizById = (id: string): Promise<Quiz> => {
    return new Promise((resolve, reject) => {
        db.get(
            `SELECT * FROM quizzes WHERE id = ?`,
            [id],
            (err, quiz: Quiz | undefined) => {
                if (err) return reject(err);
                if (!quiz) return resolve(null as any);
                resolve(quiz);
            }
        );
    });
};

export const getAllQuizzes = () => {
    return new Promise((resolve, reject) => {
        const sql = `
            SELECT q.id, q.title, COUNT(qs.id) AS questions_count
            FROM quizzes q
            LEFT JOIN questions qs ON q.id = qs.quiz_id
            GROUP BY q.id
        `;
        db.all(sql, [], (err, rows) => {
            if (err) reject(err);
            else resolve(rows);
        });
    });
};

export const createQuiz = (title: string): Promise<{ id: number; title: string }> => {
    return new Promise((resolve, reject) => {
        db.run(
            'INSERT INTO quizzes(title) VALUES(?)',
            [title],
            function (err) {
                if (err) reject(err);
                else resolve({ id: this.lastID, title });
            }
        );
    });
};
