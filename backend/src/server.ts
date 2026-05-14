import express from 'express';
import cors from 'cors';

import './db/init';

import quizRoutes from './routes/quizzes';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/quizzes', quizRoutes);

app.get('/', (req, res) => {
    res.json({ message: 'API works' });
});

app.listen(5000, () => {
    console.log('Server started');
});
