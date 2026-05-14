import { Routes, Route, Navigate } from 'react-router-dom';

import QuizList from './pages/quizzes/quizzes';
import CreateQuiz from './pages/create/create';
import QuizDetail from './pages/quizzes/detail';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/quizzes" />} />
      <Route path="/quizzes" element={<QuizList />} />
      <Route path="/create" element={<CreateQuiz />} />
      <Route path="/quizzes/:id" element={<QuizDetail />} />
    </Routes>
  );
}
