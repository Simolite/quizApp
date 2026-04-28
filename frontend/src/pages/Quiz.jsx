import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

function Quiz() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quiz, setQuiz] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchQuiz = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          navigate('/login');
          return;
        }
        const res = await axios.get(`/api/quizzes/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setQuiz(res.data);
      } catch (err) {
        setError(err?.response?.data?.message || 'Failed to load quiz');
        if (err?.response?.status === 401) {
          navigate('/login');
        }
      }
    };
    fetchQuiz();
  }, [id, navigate]);

  if (error) {
    return <p style={{ color: 'red' }}>{error}</p>;
  }
  if (!quiz) {
    return <p>Loading quiz...</p>;
  }

  return (
    <div className="quiz-page">
      <h2>{quiz.title}</h2>
      {quiz.description && <p>{quiz.description}</p>}
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {quiz.questions.map((q, index) => (
          <li key={index} style={{ marginBottom: '1rem' }}>
            <p>{index + 1}. {q.questionText}</p>
            {q.questionType !== 'fill-blank' && q.options && (
              <ul>
                {q.options.map((opt, i) => (
                  <li key={i}>{opt.text}</li>
                ))}
              </ul>
            )}
            {q.questionType === 'fill-blank' && <p>Answer: {q.correctAnswer}</p>}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Quiz;
