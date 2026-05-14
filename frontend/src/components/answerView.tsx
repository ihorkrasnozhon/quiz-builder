import React from 'react';
import type { AnswerDB } from '../types/quiz.ts';

interface AnswerViewProps {
  answer: AnswerDB;
  type: string;
}

export const AnswerView = ({ answer, type }: AnswerViewProps) => {
  const isCorrect = !!answer.is_correct;

  return (
    <div
      style={{
        padding: '12px',
        backgroundColor: isCorrect ? '#eaffea' : '#fff',
        border: isCorrect ? '1px solid #28a745' : '1px solid #ddd',
        borderRadius: '6px',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
      }}
    >
      <input
        type={type === 'checkbox' ? 'checkbox' : 'radio'}
        disabled
        checked={isCorrect}
        style={{ cursor: 'default' }}
      />
      <span
        style={{
          color: isCorrect ? '#1e7e34' : '#333',
          fontWeight: isCorrect ? 'bold' : 'normal',
        }}
      >
        {answer.text}
      </span>
      {isCorrect && (
        <span style={{ marginLeft: 'auto', fontSize: '12px', color: '#28a745' }}>
          Correct Answer
        </span>
      )}
    </div>
  );
};
