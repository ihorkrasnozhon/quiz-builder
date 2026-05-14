import React from 'react';
import { AnswerView } from './AnswerView';
import type { AnswerDB, QuestionDB } from '../types/quiz.ts';

interface QuestionViewProps {
  question: QuestionDB;
  index: number;
}

export const QuestionView = ({ question, index }: QuestionViewProps) => {
  return (
    <div
      style={{
        marginBottom: '30px',
        padding: '20px',
        backgroundColor: '#f9f9f9',
        borderRadius: '8px',
        borderLeft: '5px solid #007bff',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '15px',
        }}
      >
        <h3 style={{ margin: 0 }}>
          {index + 1}. {question.text}
        </h3>
        <span
          style={{
            fontSize: '12px',
            padding: '4px 8px',
            backgroundColor: '#e2e2e2',
            borderRadius: '4px',
            textTransform: 'uppercase',
          }}
        >
          {question.type || 'Question'}
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {question.answers.map((a: AnswerDB) => (
          <AnswerView key={a.id} answer={a} type={question.type} />
        ))}
      </div>
    </div>
  );
};
