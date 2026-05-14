import express from 'express';
import db from "../db/database";
import { getAllQuizzes } from "../../models/quiz.model";
import { fetchFullQuiz, createFullQuizService } from "./service";

const router = express.Router();

router.get('/', async (req, res) => {
    try {
        res.json(await getAllQuizzes());
    } catch (err: any) {
        res.status(500).json({ error: err.message });
    }
});

router.get('/:id', async (req, res) => {
    try {
        const result = await fetchFullQuiz(req.params.id);
        result ? res.json(result) : res.status(404).json({ error: 'Quiz not found' });
    } catch (err: any) {
        res.status(500).json({ error: err.message });
    }
});

router.post('/full', async (req, res) => {
    try {
        const { title, questions } = req.body;
        const quizId = await createFullQuizService(title, questions);
        res.json({ success: true, quizId });
    } catch (err: any) {
        res.status(500).json({ error: err.message });
    }
});

router.delete('/:id', (req, res) => {
    db.run('DELETE FROM quizzes WHERE id = ?', [req.params.id], (err) => {
        err ? res.status(500).json({ error: err.message }) : res.json({ success: true });
    });
});

export default router;
