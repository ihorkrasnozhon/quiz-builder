import React from 'react';
import { AnswerItem } from './anserItem.tsx';
import type { Answer, Question } from '../types/quiz.ts';

interface QuestionItemProps {
  question: Question;
  index: number;
  onUpdate: (updatedQuestion: Question) => void;
  onRemove: () => void;
  onTypeChange: (newType: string) => void;
}

export const QuestionItem = ({
  question,
  index,
  onUpdate,
  onRemove,
  onTypeChange,
}: QuestionItemProps) => {
  const updateAnswer = (aIndex: number, field: string, value: string | boolean) => {
    const newAnswers = question.answers.map((ans: Answer, idx: number) => {
      if (field === 'isCorrect' && question.type !== 'checkbox') {
        return { ...ans, isCorrect: idx === aIndex };
      }
      if (idx === aIndex) {
        return { ...ans, [field]: value };
      }
      return ans;
    });
    onUpdate({ ...question, answers: newAnswers });
  };

  const addOption = () => {
    onUpdate({
      ...question,
      answers: [...question.answers, { text: '', isCorrect: false }],
    });
  };

  const removeOption = (aIndex: number) => {
    onUpdate({
      ...question,
      answers: question.answers.filter((_: Answer, i: number) => i !== aIndex),
    });
  };

  return (
    <div
      style={{
        backgroundColor: '#fff',
        border: '1px solid #eaeaea',
        padding: '25px',
        marginBottom: '25px',
        borderRadius: '10px',
        position: 'relative',
      }}
    >
      <button
        onClick={onRemove}
        style={{
          position: 'absolute',
          top: '15px',
          right: '15px',
          backgroundColor: 'transparent',
          border: 'none',
          color: '#ff4d4d',
          cursor: 'pointer',
          fontSize: '18px',
        }}
      >
        &times;
      </button>

      <div style={{ marginBottom: '15px' }}>
        <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', color: '#888' }}>
          Question {index + 1}
        </label>
        <input
          style={{
            width: '100%',
            padding: '10px',
            borderRadius: '6px',
            border: '1px solid #eee',
            boxSizing: 'border-box',
          }}
          placeholder="Type your question here"
          value={question.text}
          onChange={(e) => onUpdate({ ...question, text: e.target.value })}
        />
      </div>

      <div style={{ marginBottom: '20px' }}>
        <label style={{ marginRight: '10px', fontSize: '14px' }}>Type:</label>
        <select
          value={question.type}
          onChange={(e) => onTypeChange(e.target.value)}
          style={{ padding: '5px 10px', borderRadius: '4px', border: '1px solid #ddd' }}
        >
          <option value="input">Short Text Answer</option>
          <option value="boolean">Boolean (True/False)</option>
          <option value="checkbox">Multiple Correct Answers</option>
        </select>
      </div>

      <div style={{ padding: '15px', backgroundColor: '#fafafa', borderRadius: '8px' }}>
        <span
          style={{
            fontSize: '14px',
            fontWeight: '600',
            color: '#666',
            display: 'block',
            marginBottom: '10px',
          }}
        >
          Answers
        </span>
        {question.answers.map((a: Answer, aIndex: number) => (
          <AnswerItem
            key={aIndex}
            answer={a}
            type={question.type}
            qIndex={index}
            aIndex={aIndex}
            onUpdate={(field, val) => updateAnswer(aIndex, field, val)}
            onRemove={() => removeOption(aIndex)}
          />
        ))}

        {question.type === 'checkbox' && (
          <button
            onClick={addOption}
            style={{
              marginTop: '5px',
              fontSize: '13px',
              color: '#007bff',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '0',
            }}
          >
            + Add Option
          </button>
        )}
      </div>
    </div>
  );
};
