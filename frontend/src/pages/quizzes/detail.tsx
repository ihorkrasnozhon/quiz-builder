import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getQuizById } from '../../services/quizService';
import { QuestionView } from '../../components/questionView.tsx';
import type { QuestionDB, QuizDB } from '../../types/quiz.ts';

export default function QuizDetail() {
  const { id } = useParams<{ id: string }>();
  const [quiz, setQuiz] = useState<QuizDB>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      getQuizById(id)
        .then(setQuiz)
        .catch(() => {
          alert('Error loading quiz');
          navigate('/quizzes');
        });
    }
  }, [id, navigate]);

  if (!quiz) return <div style={{ textAlign: 'center', marginTop: '50px' }}>Loading...</div>;

  return (
    <div
      style={{ maxWidth: '800px', margin: '40px auto', padding: '20px', fontFamily: 'sans-serif' }}
    >
      <button
        onClick={() => navigate('/quizzes')}
        style={{
          marginBottom: '20px',
          cursor: 'pointer',
          padding: '8px 16px',
          borderRadius: '4px',
          border: '1px solid #ccc',
          backgroundColor: '#027cff',
          color: '#fff',
          fontWeight: 'bold',
        }}
      >
        ← Back to List
      </button>

      <div style={{ borderBottom: '2px solid #eee', marginBottom: '30px', paddingBottom: '10px' }}>
        <h1 style={{ color: '#333', margin: 0 }}>{quiz.title}</h1>
      </div>

      {quiz.questions.length > 0 ? (
        quiz.questions.map((q: QuestionDB, index: number) => (
          <QuestionView key={q.id} question={q} index={index} />
        ))
      ) : (
        <div style={{ textAlign: 'center', color: '#999', padding: '40px' }}>
          This quiz has no questions yet.
        </div>
      )}
    </div>
  );
}
