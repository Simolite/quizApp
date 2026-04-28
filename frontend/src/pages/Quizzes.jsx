import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Quizzes() {
  const [quizzes, setQuizzes] = useState([]);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchQuizzes = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          navigate('/login');
          return;
        }
        const res = await axios.get('/api/quizzes', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setQuizzes(res.data);
      } catch (err) {
        setError(err?.response?.data?.message || 'Failed to load quizzes');
        if (err?.response?.status === 401) {
          navigate('/login');
        }
      }
    };
    fetchQuizzes();
  }, [navigate]);

  const handleStartQuiz = (quizId) => {
    navigate(`/quiz/${quizId}`);
  };

  if (error) {
    return <p style={{ color: 'red' }}>{error}</p>;
  }

  return (
    <div className="quizzes-page">
      <h2>Available Quizzes</h2>
      {quizzes.length === 0 ? (
        <p>No quizzes available.</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {quizzes.map((quiz) => (
            <li key={quiz._id} style={{ border: '1px solid #ccc', padding: '1rem', margin: '1rem 0', borderRadius: '8px' }}>
              <h3>{quiz.title}</h3>
              {quiz.description && <p>{quiz.description}</p>}
              <p>Questions: {quiz.questions?.length || 0} | Time: {quiz.timeLimit} min</p>
              <button onClick={() => handleStartQuiz(quiz._id)}>Start Quiz</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Quizzes;