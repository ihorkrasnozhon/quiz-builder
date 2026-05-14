import axios from 'axios';
import type { Quiz } from '../types/quiz';

const API = 'http://localhost:5000';

export const getQuizzes = async () => {
  const res = await axios.get(`${API}/quizzes`);
  return res.data;
};

export const getQuizById = async (id: string) => {
  const res = await axios.get(`${API}/quizzes/${id}`);
  return res.data;
};

export const createQuiz = async (data: Quiz) => {
  const res = await axios.post(`${API}/quizzes/full`, data);
  return res.data;
};

export const deleteQuiz = async (id: number) => {
  const res = await axios.delete(`${API}/quizzes/${id}`);
  return res.data;
};
