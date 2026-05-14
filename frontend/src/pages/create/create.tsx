import { useState } from 'react';
import { createQuiz } from '../../services/quizService';
import { useNavigate } from 'react-router-dom';
import { QuestionItem } from '../../components/questionItem.tsx';
import type { Question } from '../../types/quiz.ts';

export default function CreateQuiz() {
  const [title, setTitle] = useState('');
  const [questions, setQuestions] = useState<Question[]>([]);
  const navigate = useNavigate();

  const addQuestion = () => {
    setQuestions([
      ...questions,
      { text: '', type: 'input', answers: [{ text: '', isCorrect: true }] },
    ]);
  };

  const updateQuestion = (index: number, updatedQuestion: Question) => {
    const copy = [...questions];
    copy[index] = updatedQuestion;
    setQuestions(copy);
  };

  const handleTypeChange = (index: number, newType: string) => {
    const currentQuestion = questions[index];
    let newAnswers = [...questions[index].answers];
    if (newType === 'boolean') {
      newAnswers = [
        { text: 'True', isCorrect: true },
        { text: 'False', isCorrect: false },
      ];
    } else if (newType === 'input') {
      newAnswers = [{ text: '', isCorrect: true }];
    }
    updateQuestion(index, {
      ...currentQuestion,
      type: newType as Question['type'],
      answers: newAnswers,
    });
  };

  const handleSubmit = async () => {
    if (!title || questions.length === 0)
      return alert('Please provide a title and at least one question.');
    try {
      await createQuiz({ title, questions });
      navigate('/quizzes');
    } catch (e) {
      alert('Failed to save quiz.' + e);
    }
  };

  return (
    <div
      style={{
        maxWidth: '800px',
        margin: '40px auto',
        padding: '20px',
        backgroundColor: '#fdfdfd',
        borderRadius: '12px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
        fontFamily: 'sans-serif',
      }}
    >
      <h1 style={{ textAlign: 'center', marginBottom: '30px' }}>Create New Quiz</h1>

      <div style={{ marginBottom: '30px' }}>
        <label style={{ display: 'block', fontWeight: '600' }}>Quiz Title</label>
        <input
          style={{
            width: '100%',
            padding: '12px',
            marginTop: '8px',
            borderRadius: '8px',
            border: '1px solid #ddd',
          }}
          placeholder="Enter quiz title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '30px' }}>
        <button
          onClick={addQuestion}
          style={{
            padding: '10px 20px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontWeight: 'bold',
          }}
        >
          + Add Question
        </button>
      </div>

      {questions.map((q, i) => (
        <QuestionItem
          key={i}
          question={q}
          index={i}
          onUpdate={(updated) => updateQuestion(i, updated)}
          onRemove={() => setQuestions(questions.filter((_, idx) => idx !== i))}
          onTypeChange={(newType) => handleTypeChange(i, newType)}
        />
      ))}

      <button
        onClick={handleSubmit}
        style={{
          width: '100%',
          padding: '15px',
          backgroundColor: '#28a745',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer',
          fontSize: '18px',
          fontWeight: 'bold',
          marginTop: '20px',
        }}
      >
        Save Quiz
      </button>
    </div>
  );
}
