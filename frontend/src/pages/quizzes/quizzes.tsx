import { useEffect, useState } from 'react';
import { getQuizzes, deleteQuiz } from '../../services/quizService';
import { useNavigate } from 'react-router-dom';
import { QuizCard } from '../../components/quizCard.tsx';

interface Quiz {
  id: number;
  title: string;
  questions_count?: number;
}

export default function QuizList() {
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    let isMounted = true;

    const loadData = async () => {
      try {
        const data = await getQuizzes();
        if (isMounted) {
          setQuizzes(data);
        }
      } catch (error) {
        console.error('Failed to load quizzes', error);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadData();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleDelete = async (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    if (!window.confirm('Are you sure you want to delete this quiz?')) return;

    try {
      await deleteQuiz(id);
      setQuizzes((prev) => prev.filter((q) => q.id !== id));
    } catch (error) {
      alert('Failed to delete quiz' + error);
    }
  };

  if (loading) return <div style={{ textAlign: 'center', marginTop: '50px' }}>Loading...</div>;

  return (
    <div
      style={{
        maxWidth: '900px',
        margin: '40px auto',
        padding: '0 20px',
        fontFamily: 'sans-serif',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '30px',
        }}
      >
        <h1 style={{ color: '#333', margin: 0 }}>Available Quizzes</h1>
        <button
          onClick={() => navigate('/create')}
          style={{
            padding: '10px 20px',
            backgroundColor: '#28a745',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontWeight: 'bold',
          }}
        >
          + Create New Quiz
        </button>
      </div>

      {quizzes.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#888', marginTop: '50px' }}>
          No quizzes found. Create one!
        </p>
      ) : (
        <div style={{ display: 'grid', gap: '15px' }}>
          {quizzes.map((q) => (
            <QuizCard
              key={q.id}
              quiz={q}
              onNavigate={(id) => navigate(`/quizzes/${id}`)}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}
