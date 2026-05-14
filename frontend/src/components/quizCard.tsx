import React from 'react';
import type { Quiz } from '../types/quiz.ts';

interface QuizCardProps {
  quiz: Quiz;
  onNavigate: (id: number) => void;
  onDelete: (e: React.MouseEvent, id: number) => void;
}

export const QuizCard = ({ quiz, onNavigate, onDelete }: QuizCardProps) => {
  return (
    <div
      onClick={() => onNavigate(quiz.id)}
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '20px',
        backgroundColor: 'white',
        border: '1px solid #eee',
        borderRadius: '10px',
        cursor: 'pointer',
        transition: 'transform 0.2s, box-shadow 0.2s',
        boxShadow: '0 2px 5px rgba(0,0,0,0.05)',
      }}
      onMouseOver={(e) => {
        e.currentTarget.style.transform = 'translateY(-2px)';
        e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
      }}
      onMouseOut={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 2px 5px rgba(0,0,0,0.05)';
      }}
    >
      <div>
        <h3 style={{ margin: '0 0 5px 0', color: '#007bff' }}>{quiz.title}</h3>
        <span style={{ fontSize: '14px', color: '#666' }}>
          {quiz.questions_count || 0} Questions
        </span>
      </div>

      <button
        onClick={(e) => onDelete(e, quiz.id)}
        style={{
          backgroundColor: 'transparent',
          border: 'none',
          fontSize: '16px',
          cursor: 'pointer',
          padding: '8px 12px',
          borderRadius: '6px',
          transition: 'background 0.2s',
          color: '#ff4d4d',
          fontWeight: 'bold',
        }}
        onMouseOver={(e) => (e.currentTarget.style.backgroundColor = '#fff0f0')}
        onMouseOut={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
      >
        Delete
      </button>
    </div>
  );
};
