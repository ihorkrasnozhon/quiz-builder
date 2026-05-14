import React from 'react';
import type { Answer } from '../types/quiz.ts';

interface AnswerItemProps {
  answer: Answer;
  type: string;
  qIndex: number;
  aIndex: number;
  onUpdate: (field: keyof Answer, value: string | boolean) => void;
  onRemove?: () => void;
}

export const AnswerItem = ({ answer, type, qIndex, onUpdate, onRemove }: AnswerItemProps) => {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '10px' }}>
      {type !== 'boolean' ? (
        <input
          style={{ flex: '1', padding: '8px', borderRadius: '4px', border: '1px solid #eee' }}
          placeholder="Option text"
          value={answer.text}
          onChange={(e) => onUpdate('text', e.target.value)}
        />
      ) : (
        <span style={{ flex: '1', fontSize: '15px' }}>{answer.text}</span>
      )}

      <label
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '5px',
          fontSize: '13px',
          cursor: 'pointer',
        }}
      >
        <input
          type={type === 'checkbox' ? 'checkbox' : 'radio'}
          name={`correct-${qIndex}`}
          checked={answer.isCorrect}
          onChange={() => onUpdate('isCorrect', type === 'checkbox' ? !answer.isCorrect : true)}
        />
        Correct
      </label>

      {type === 'checkbox' && onRemove && (
        <button
          onClick={onRemove}
          style={{ border: 'none', background: 'none', color: '#ccc', cursor: 'pointer' }}
        >
          &#10005;
        </button>
      )}
    </div>
  );
};
